// G2 release candidate: allow only the approved production path and isolated rehearsal.
// ?g2=off exercises a no-destructive-migration rollback on the same origin.
const frenchG2Loopback = typeof location !== "undefined" && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
// One-toggle rollback retains the full active index and archive ID-only stubs.
const frenchG2ProductionEnabled = true;
const frenchG2ProductionLocation = typeof location !== "undefined" &&
  ((location.origin === "https://lucrab816.github.io" &&
    ["/motsandmoka/", "/motsandmoka/index.html"].includes(location.pathname)) ||
   (location.origin === "https://motsandmoka.pages.dev" &&
    ["/", "/index.html"].includes(location.pathname)));
const independentFrenchG2Enabled = (frenchG2Loopback || (frenchG2ProductionEnabled && frenchG2ProductionLocation)) &&
  new URLSearchParams(location.search).get("g2") !== "off";
// The isolated rehearsal must never request the real sync SDK or backend.
if (frenchG2Loopback) document.documentElement.setAttribute("data-moka-auth-preview", "");

const frenchG2InactiveIds = new Set(["fr-independent-adv-v01-c1-0705"]);
