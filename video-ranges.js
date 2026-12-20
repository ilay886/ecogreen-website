// A tiny helper in front of the static site (see wrangler.jsonc for which paths it handles):
//  1. /assets/videos/*: sends videos in pieces (HTTP Range), which iPhones and Safari need to play them.
//  2. Pages: adds a fresh random nonce to the security header (CSP) on every page load. Cloudflare's bot check
//     reads that nonce and puts it on the small script it injects, so the browser allows it.
//     (Cloudflare's advice; it discourages 'unsafe-inline'.) The page itself is unchanged.
// Every other file is served by Cloudflare directly and never reaches this helper.
function nonce() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  let s = "";
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s);
}

async function video(request, env) {
  const res = await env.ASSETS.fetch(new Request(request.url, { method: request.method === "HEAD" ? "HEAD" : "GET" }));
  if (res.status !== 200) return res;
  const headers = new Headers(res.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range");
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === "" && m[2] === "") || request.method === "HEAD") return new Response(res.body, { status: 200, headers });
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  let end = m[1] === "" || m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (!(start >= 0) || start > end || start >= size) {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(buf.slice(start, end + 1), { status: 206, headers });
}

async function page(request, env) {
  const res = await env.ASSETS.fetch(request);
  const type = res.headers.get("Content-Type") || "";
  const csp = res.headers.get("Content-Security-Policy");
  if (!type.includes("text/html") || !csp || !csp.includes("script-src ")) return res;
  const headers = new Headers(res.headers);
  headers.set("Content-Security-Policy", csp.replace("script-src ", `script-src 'nonce-${nonce()}' `));
  headers.set("Cache-Control", "private, max-age=0, must-revalidate"); // a nonce must never be shared between visitors
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path.startsWith("/assets/videos/")) return video(request, env);
    return page(request, env);
  },
};
