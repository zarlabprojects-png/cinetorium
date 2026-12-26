// সব পেজের og:image / og:url / canonical পূর্ণ লিংকে বসায় (WhatsApp/Facebook আপেক্ষিক লিংক পড়ে না) — v120: শুধু হোম নয়, সব স্ট্যাটিক HTML পেজে।
// v109: সব রিকোয়েস্টে নিরাপত্তা-গেট: শুধু GET/HEAD/POST/OPTIONS, ২০০০ অক্ষরের বেশি URL বাতিল,
// POST-এ ভিন্ন Origin বাতিল (CSRF), আর সব রেসপন্সে nosniff + referrer-policy।
// v120: HSTS সব রেসপন্সে; sitemap/robots/push (Functions রেসপন্সে _headers প্রযোজ্য নয়) -এ কড়া CSP।
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "strict-transport-security": "max-age=31536000; includeSubDomains" };
const NOCSP = /^\/(sitemap\.xml|robots\.txt|push\/)/;
function withSec(res, u) {
  try {
    const r = new Response(res.body, res);
    for (const k in SEC) if (!r.headers.has(k)) r.headers.set(k, SEC[k]);
    if (u && NOCSP.test(u.pathname) && !r.headers.has("content-security-policy")) r.headers.set("content-security-policy", "default-src 'none'; frame-ancestors 'none'");
    return r;
  } catch (e) { return res; }
}
export async function onRequest(ctx) {
  const req = ctx.request;
  const u = new URL(req.url);
  if (!/^(GET|HEAD|POST|OPTIONS)$/.test(req.method)) return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET, HEAD, POST, OPTIONS", ...SEC } });
  if (/\/\.(?!well-known\/)|\/(package\.json|wrangler\.toml|changelog\.txt|readme\.txt)$/i.test(u.pathname)) return new Response("Not Found", { status: 404, headers: SEC });
  if (req.url.length > 2000) return new Response("URI Too Long", { status: 414, headers: SEC });
  if (req.method === "POST") {
    if (req.headers.get("sec-fetch-site") === "cross-site") return new Response('{"ok":false}', { status: 403, headers: { "content-type": "application/json", ...SEC } });
    const o = req.headers.get("origin");
    if (o && o !== u.origin) return new Response('{"ok":false}', { status: 403, headers: { "content-type": "application/json", ...SEC } });
  }
  const res = await ctx.next();
  const ct = res.headers.get("content-type") || "";
  if (res.status !== 200 || !ct.includes("text/html") || u.pathname.startsWith("/v/")) return withSec(res, u);
  const img = u.origin + "/icons/og-banner.png";
  const path = u.pathname.replace(/\/index\.html$/, "/");
  const canon = u.origin + path;
  let hasCanon = false;
  return withSec(new HTMLRewriter()
    .on('meta[property="og:image"]', { element(e) { e.setAttribute("content", img); } })
    .on('meta[name="twitter:image"]', { element(e) { e.setAttribute("content", img); } })
    .on('link[rel="canonical"]', { element() { hasCanon = true; } })
    .on("head", { element(e) { e.onEndTag((t) => { if (!hasCanon) t.before('<link rel="canonical" href="' + canon.replace(/"/g, "%22") + '">', { html: true }); }); } })
    .on('meta[property="og:title"]', { element(e) { e.after('<meta property="og:url" content="' + canon.replace(/"/g, "%22") + '">', { html: true }); } })
    .transform(res), u);
}
