// robots.txt: সবাইকে অনুমতি, সাইটম্যাপের লিংকসহ (ডোমেইন নিজে থেকে বসে)
export async function onRequest({ request }) {
  const o = new URL(request.url).origin;
  return new Response("User-agent: *\nAllow: /\n\nSitemap: " + o + "/sitemap.xml\n", {
    headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "public,max-age=3600" },
  });
}
