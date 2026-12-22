#!/usr/bin/env python3
"""Fail-closed static deployment for the existing Mots & Moka Pages project.

No dependency installation or workspace-wide copy; only the explicit, reviewed
manifest can enter the publish directory. No secret values are printed.
"""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit, urljoin, unquote
from urllib.request import Request, HTTPRedirectHandler, build_opener
import argparse
import json
import os
import re
import stat
import subprocess
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "scripts/cloudflare-public-files.txt"
SITE = "https://motsandmoka.pages.dev/"
PROJECT = "motsandmoka"
BRANCH = "main"
MAX_BYTES = 25 * 1024 * 1024
FORBIDDEN = {"README.md", "Mots-and-Moka.html", "german-c2.js", "german-c2-sprachgefuehl.js", "_worker.js", "_routes.json", "_headers", "_redirects"}
AUDIO_RE = re.compile(r"\bassets/[A-Za-z0-9._/-]+\.(?:mp3|wav|ogg|m4a|aac)\b", re.I)
ASSET_RE = re.compile(r"\bassets/[A-Za-z0-9._/-]+\.(?:png|webp|jpe?g|gif|svg|mp3|wav|ogg|m4a|aac)\b", re.I)


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args], stderr=subprocess.DEVNULL)


def allowed(name):
    if not re.fullmatch(r"[A-Za-z0-9._/-]+", name):
        return False
    p = PurePosixPath(name)
    if p.is_absolute() or p.as_posix() != name or any(part in (".", "..") or part.startswith(".") for part in p.parts):
        return False
    if name in FORBIDDEN:
        return False
    if len(p.parts) == 1:
        return p.suffix in (".js", ".css", ".html") or name in ("COPYRIGHT.md", "LICENSES.md")
    if p.parts[0] == "assets":
        return p.suffix.lower() in (".mp3", ".wav", ".ogg", ".m4a", ".aac", ".png", ".webp", ".jpg", ".jpeg", ".gif", ".svg")
    return p.parts[0] == "lessons" and p.suffix in (".js", ".json")


def manifest():
    require(MANIFEST.read_bytes() == git("show", "HEAD:scripts/cloudflare-public-files.txt"), "Manifest differs from the checked-out release")
    entries = [line.strip() for line in MANIFEST.read_text().splitlines() if line.strip() and not line.startswith("#")]
    require(entries and len(entries) == len(set(entries)), "Manifest empty or has duplicate paths")
    require(all(allowed(name) for name in entries), "Manifest contains a prohibited or invalid path")
    require({"index.html", "style.css", "app.js", "progress-sync.js", "COPYRIGHT.md", "LICENSES.md"} <= set(entries), "Required app files missing from manifest")
    return entries


def load(entries):
    tracked = {}
    for row in git("ls-files", "--stage", "-z").split(b"\0"):
        if row:
            info, path = row.split(b"\t", 1)
            tracked[path.decode()] = info.decode().split()
    contents = {}
    for name in entries:
        p = ROOT / name
        require(name in tracked and tracked[name][0] in ("100644", "100755") and tracked[name][2] == "0", f"Not a tracked regular file: {name}")
        require(p.is_file() and not p.is_symlink() and all(not parent.is_symlink() for parent in p.parents if parent != ROOT and ROOT in parent.parents), f"Unsafe or missing path: {name}")
        require(stat.S_ISREG(p.stat().st_mode) and 0 < p.stat().st_size <= MAX_BYTES, f"Invalid public file size: {name}")
        body = p.read_bytes()
        require(body == git("show", f"HEAD:{name}"), f"Public file differs from checked-out commit: {name}")
        contents[name] = body
    return contents


class LocalRefs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = set()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ("src", "href", "poster") and value:
                self.refs.add(value)
            if key == "srcset" and value:
                self.refs.update(item.strip().split()[0] for item in value.split(",") if item.strip())


def local_path(ref, origin_file):
    if ref.startswith("#"):
        return None
    u = urlsplit(ref)
    if u.scheme or u.netloc:
        require(u.scheme in ("https", "mailto", "data"), "Unexpected external reference scheme")
        return None
    name = unquote(urlsplit(urljoin("https://audit.invalid/" + origin_file, ref)).path).lstrip("/")
    if not name:
        name = "index.html"
    require(allowed(name), f"Unapproved local reference: {name}")
    return name


def references(contents):
    refs = set()
    for name, body in contents.items():
        suffix = PurePosixPath(name).suffix
        if suffix == ".html":
            parser = LocalRefs()
            parser.feed(body.decode("utf-8"))
            refs.update(path for raw in parser.refs if (path := local_path(raw, name)))
        elif suffix == ".css":
            for raw in re.findall(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)", body.decode("utf-8"), re.I):
                path = local_path(raw.strip(), name)
                if path:
                    refs.add(path)
        elif suffix == ".js":
            data = body.decode("utf-8")
            refs.update(ASSET_RE.findall(data))
            # Current classroom data is fetched from a root-relative path.
            refs.update(re.findall(r"\blessons/[A-Za-z0-9._/-]+\.json\b", data, re.I))
        elif suffix == ".json":
            data = body.decode("utf-8")
            # All audio references are required. The old unused coverPath
            # metadata is not rendered; actual `cover` values are required.
            refs.update(AUDIO_RE.findall(data))
            def walk(item):
                if isinstance(item, dict):
                    for key, value in item.items():
                        if key in ("audio", "audioPath", "cover") and isinstance(value, str) and value:
                            ref = local_path(value, "index.html")
                            if ref:
                                refs.add(ref)
                        else:
                            walk(value)
                elif isinstance(item, list):
                    for value in item:
                        walk(value)
            walk(json.loads(data))
    missing = refs - contents.keys()
    require(not missing, "Required static references missing: " + ", ".join(sorted(missing)))
    return refs


def build(output):
    output = output.resolve()
    require(not output.exists() and output != ROOT and ROOT not in output.parents, "Output directory must be new and outside source checkout")
    entries = manifest()
    contents = load(entries)
    refs = references(contents)
    output.mkdir(parents=False)
    for name, body in contents.items():
        p = output / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(body)
    staged = {p.relative_to(output).as_posix() for p in output.rglob("*") if p.is_file()}
    require(staged == set(entries), "Staged public inventory mismatch")
    digest = sha256("\n".join(f"{sha256(contents[name]).hexdigest()}  {name}" for name in sorted(entries)).encode()).hexdigest()
    print(f"Validated {len(entries)} public files, {len(refs)} local index/audio/asset references, manifest SHA256 {digest}")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Never forward a bearer credential to a redirect destination.
        raise URLError("Unexpected redirect while checking Pages project")


def preflight():
    token = os.environ.get("CLOUDFLARE_API_TOKEN", "")
    account = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "")
    require(bool(token) and bool(re.fullmatch(r"[a-fA-F0-9]{32}", account)), "Missing production deployment credentials")
    url = f"https://api.cloudflare.com/client/v4/accounts/{account}/pages/projects/{PROJECT}"
    try:
        with build_opener(NoRedirect()).open(Request(url, headers={"Authorization": "Bearer " + token, "Accept": "application/json"}), timeout=20) as response:
            data = json.load(response)
    except HTTPError as e:
        raise SystemExit(f"Existing Pages project verification failed (HTTP {e.code}); no deploy attempted") from None
    except (URLError, OSError, ValueError):
        raise SystemExit("Existing Pages project verification failed; no deploy attempted") from None
    result = data.get("result") or {}
    require(data.get("success") is True and result.get("name") == PROJECT and result.get("production_branch") == BRANCH,
            "Wrong or missing Pages project/production branch; no deploy attempted")
    print("Existing motsandmoka Pages project and main production branch verified")


def live_bytes(ref, max_bytes):
    """Use the OS curl trust store; follow only exact Cloudflare-site redirects."""
    url = urljoin(SITE, ref)
    with tempfile.TemporaryDirectory(prefix="moka-verify-") as temp:
        body = Path(temp) / "response"
        for _ in range(4):
            target = urlsplit(url)
            if target.scheme != "https" or target.netloc != "motsandmoka.pages.dev":
                return None
            result = subprocess.run(["curl", "-q", "--silent", "--show-error", "--max-time", "25",
                "--proto", "=https", "--max-filesize", str(max(max_bytes, 65536)),
                "--header", "Cache-Control: no-cache", "--header", "Accept-Encoding: identity",
                "--output", str(body), "--write-out", "%{http_code}\n%{redirect_url}", "--", url],
                stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, check=False)
            if result.returncode:
                return None
            code, _, redirected = result.stdout.decode("utf-8").partition("\n")
            if code == "200":
                return body.read_bytes()
            if code not in {"301", "302", "303", "307", "308"} or not redirected:
                return None
            url = urljoin(url, redirected)
    return None


def verify(output):
    output = output.resolve()
    entries = manifest()
    contents = load(entries)
    for name in entries:
        require((output / name).is_file() and (output / name).read_bytes() == contents[name], f"Staged file changed: {name}")
    require({p.relative_to(output).as_posix() for p in output.rglob("*") if p.is_file()} == set(entries), "Unexpected staged file")
    commit = git("rev-parse", "HEAD").decode().strip()
    # Verify both a cache-busted copy of every published file and the exact
    # URLs ordinary visitors load from the root HTML (including ?v= keys).
    checks = {name + "?release=" + commit: name for name in entries}
    parser = LocalRefs()
    parser.feed(contents["index.html"].decode("utf-8"))
    checks.update({ref: name for ref in parser.refs if (name := local_path(ref, "index.html"))})
    checks[""] = "index.html"
    def check(ref):
        name = checks[ref]
        try:
            return ref, live_bytes(ref, len(contents[name]) + 1) == contents[name]
        except (OSError, ValueError):
            return ref, False
    waiting = list(checks)
    # Cloudflare deployments are atomic; allow a brief read-only propagation
    # delay. Never repeat deployment from the verification step.
    for attempt in range(3):
        with ThreadPoolExecutor(max_workers=8) as pool:
            waiting = [name for name, matched in pool.map(check, waiting) if not matched]
        if not waiting:
            print(f"Verified {len(entries)} live Cloudflare files and {len(checks)} URLs byte-for-byte against {commit}")
            return
        if attempt < 2:
            time.sleep(15)
    raise SystemExit("Live deployment verification failed for: " + ", ".join(waiting))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("build", "preflight", "verify"))
    parser.add_argument("directory", nargs="?", type=Path)
    args = parser.parse_args()
    if args.command == "preflight":
        require(args.directory is None, "preflight takes no directory")
        preflight()
    else:
        require(args.directory is not None, "Build/verify requires a staging directory")
        (build if args.command == "build" else verify)(args.directory)
