// শেয়ার প্রিভিউ: /v/<id> লিংকে WhatsApp/Facebook-এ থাম্বনেইল ও টাইটেল দেখায়, ব্যবহারকারীকে সাইটে পাঠায়।
// Cloudflare Pages → Settings → Variables → API_URL = আপনার Apps Script Web App লিংক
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export async function onRequest({ params, env, request }) {
  const id = String(params.id || "").replace(/[^\w-]/g, "");
  const origin = new URL(request.url).origin;
  let title = "Cinetorium", img = origin + "/icons/icon-512.png", found = null, listed = false;
  try {
    if (env.API_URL) {
      const r = await fetch(env.API_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
      const j = r.ok ? await r.json() : null;
      listed = !!(j && Array.isArray(j.items));
      const v = (listed ? j.items : []).find((x) => x.id === id && !x.hd && (!x.pa || x.pa <= Date.now()));
      if (v) { found = v; title = v.t; img = "https://drive.google.com/thumbnail?id=" + String(v.th || id).replace(/[^\w-]/g, "") + "&sz=w1280"; }
    }
  } catch (e) {}
  const t = String(new URL(request.url).searchParams.get("t") || "").replace(/\D/g, "").slice(0, 6);
  const to = origin + "/#v=" + id + (t ? "&t=" + t : "");
  const canon = origin + "/v/" + id;
  const ld = found ? {
    "@context": "https://schema.org", "@type": "VideoObject", name: title,
    description: title + " — Cinetorium", thumbnailUrl: [img],
    uploadDate: new Date(found.d || Date.now()).toISOString(), url: canon,
    ...(found.du ? { duration: "PT" + Math.floor(found.du / 3600) + "H" + Math.floor((found.du % 3600) / 60) + "M" + (found.du % 60) + "S" } : {}),
    ...(found.c ? { genre: found.c } : {}),
  } : null;
  const ldTag = ld ? '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>" : "";
  const html = `<!doctype html><html lang="bn"><head><meta charset="utf-8"><title>${esc(title)} · Cinetorium</title>${found ? "" : '<meta name="robots" content="noindex">'}<link rel="canonical" href="${esc(canon)}"><meta name="description" content="${esc(title)} — Cinetorium-এ দেখুন">${ldTag}
<meta property="og:type" content="video.other"><meta property="og:site_name" content="Cinetorium">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="Cinetorium-এ দেখুন">
<meta property="og:image" content="${esc(img)}"><meta property="og:url" content="${esc(origin + "/v/" + id)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:image" content="${esc(img)}">
<meta http-equiv="refresh" content="0;url=${esc(to)}"></head><body><a href="${esc(to)}">Cinetorium</a></body></html>`;
  // তালিকা সফলভাবে এসেছে অথচ আইডি নেই/হাইড করা → সত্যিকারের 404 (soft-404 নয়); API বন্ধ থাকলে 200 ও noindex
  return new Response(html, { status: listed && !found ? 404 : 200, headers: { "content-type": "text/html;charset=utf-8", "cache-control": found ? "public,max-age=300" : "public,max-age=60", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "content-security-policy": "default-src 'none'; base-uri 'none'; frame-ancestors 'none'" } });
}
