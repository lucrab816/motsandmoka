"""Bundle a separate, local Learning Engine test page with its own progress."""
import argparse
import base64
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def data_url(path, media_type):
    data = base64.b64encode((ROOT / path).read_bytes()).decode("ascii")
    return f"data:{media_type};base64,{data}"


def build():
    html = (ROOT / "index.html").read_text()

    css = (ROOT / "style.css").read_text()
    html = re.sub(r'<link rel="stylesheet" href="style\.css[^"]*">', lambda _: f"<style>\n{css}\n</style>", html)
    course = (ROOT / "lessons/italiano-da-zero.json").read_text()
    # Only the playable audio field needs bytes. Keep audioPath as source metadata.
    course = re.sub(r'("audio"\s*:\s*")(assets/italian_lesson[^"]+\.mp3)', lambda m: m[1]+data_url(m[2], "audio/mpeg"), course)
    cover = data_url("assets/italiano-da-zero-ciao.webp", "image/webp")
    course = course.replace("assets/italiano-da-zero-ciao.webp", cover)
    mascot = data_url("assets/moka-mascot.png", "image/png")

    def inline_script(match):
        path = match[1]
        if path == "progress-sync.js":
            return '<script>checkingAccount = false; render();</script>'
        source = (ROOT / path).read_text()
        if path == "lessons/francais-01.js":
            source = re.sub(r'assets/(?:fr-mp3/|french_lesson_)[^"]+?\.mp3',lambda m:data_url(m[0],"audio/mpeg"),source)
        if path == "app.js":
            source = source.replace('"parole-local-v1"', '"moka-learning-engine-21-preview-v1"')
        if path == "classroom.js":
            source = source.replace("fetch(source.file)", 'Promise.resolve({ ok: true, json: () => JSON.parse(document.getElementById("preview-course").textContent) })')
        source = source.replace("assets/moka-mascot.png", mascot)
        return "<script>\n" + re.sub(r"</script", r"<\\/script", source, flags=re.IGNORECASE) + "\n</script>"

    scripts = r'<script defer src="([^"?]+)(?:\?[^"]*)?"></script>'
    # Keep the original defer order while allowing the document to be opened as a local file.
    inline = "\n".join(inline_script(match) for match in re.finditer(scripts, html))
    html = re.sub(scripts + "\n?", "", html)
    html = re.sub(r'<button[^>]+id="sync-(?:open|create)"[\s\S]*?</button>', "", html)
    html = re.sub(r'<p[^>]+id="sync-notice"[\s\S]*?</p>', "", html)
    course_json = json.dumps(json.loads(course), ensure_ascii=False).replace("<", "\\u003c")
    return html.replace("</body>", f'<script type="application/json" id="preview-course">{course_json}</script>\n{inline}\n</body>')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--release", action="store_true")
    args = parser.parse_args()
    html = build()
    if args.release:
        html = html.replace("Learning Engine 2.1 Preview | ", "").replace(" <small>2.1 体验版</small>", "")
        html = html.replace("moka-learning-engine-21-preview-v1", "parole-local-v1")
    args.output.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
