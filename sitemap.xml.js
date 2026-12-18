// sitemap.xml: হোম + প্রতিটি ভিডিওর /v/<id> লিংক। Cloudflare Pages → Variables-এ API_URL থাকলে ভিডিও তালিকা আসে।
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export async function onRequest({ request, env }) {
  const o = new URL(request.url).origin;
  const urls = [o + "/", o + "/privacy.html", o + "/terms.html", o + "/copyright.html", o + "/contact.html"];
  try {
    if (env.API_URL) {
      const r = await fetch(env.API_URL, { cf: { cacheTtl: 600, cacheEverything: true } });
      const j = await r.json();
      (j.items || []).filter((v) => !v.hd && (!v.pa || v.pa <= Date.now())).slice(0, 5000).forEach((v) => {
        const id = String(v.id || "").replace(/[^\w-]/g, "");
        if (id) urls.push(o + "/v/" + id);
      });
    }
  } catch (e) {}
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "<url><loc>" + esc(u) + "</loc></url>").join("\n") + "\n</urlset>\n";
  return new Response(xml, { headers: { "content-type": "application/xml;charset=utf-8", "cache-control": "public,max-age=600" } });
}
