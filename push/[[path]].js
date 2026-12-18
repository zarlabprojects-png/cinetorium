// v54: পুশ নোটিফিকেশন (পেলোড ছাড়া "টিকল" পুশ + VAPID)। রুট: /push/key, /push/sub, /push/send, /push/latest
// Cloudflare Pages → Settings → Functions → KV namespace bindings: PUSH (একটি KV namespace)
// Settings → Variables (Secret): VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT (mailto:আপনার@ইমেইল), এবং API_URL (আগের মতোই)
const enc = new TextEncoder();
const b64u = (buf) => { const a = new Uint8Array(buf); let s = ""; for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { "content-type": "application/json;charset=utf-8", "cache-control": "no-store" } });
const HOST_OK = /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com|push\.microsoft\.com)$/;
const BATCH = 20; // ফ্রি প্ল্যানে প্রতি রিকোয়েস্টে ৫০টি সাবরিকোয়েস্ট সীমা, তাই ২০টি করে পাঠাই

// v108: আইপি-ভিত্তিক রেট-লিমিট (Cache API; কাজ না করলে ব্লক করে না)
async function limited(request, name, max, secs) {
  try {
    const ip = request.headers.get("cf-connecting-ip") || "x";
    const key = new Request("https://rl.invalid/" + name + "/" + encodeURIComponent(ip) + "/" + Math.floor(Date.now() / 1000 / secs));
    const hit = await caches.default.match(key);
    const n = hit ? (+(await hit.text()) || 0) : 0;
    if (n >= max) return true;
    await caches.default.put(key, new Response(String(n + 1), { headers: { "cache-control": "max-age=" + secs } }));
  } catch (e) {}
  return false;
}
const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001F\u007F]/g, " ").slice(0, n);
async function sha(s) { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))].map((x) => x.toString(16).padStart(2, "0")).join(""); }
async function readJson(request, max = 4000) { const t = await request.text(); if (t.length > max) throw 0; return JSON.parse(t || "{}"); }

async function signKey(env) {
  const pub = unb64u(env.VAPID_PUBLIC);
  const jwk = { kty: "EC", crv: "P-256", x: b64u(pub.slice(1, 33)), y: b64u(pub.slice(33, 65)), d: env.VAPID_PRIVATE, ext: true };
  return crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
}
async function makeJwt(key, aud, sub) {
  const h = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const c = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(h + "." + c));
  return h + "." + c + "." + b64u(sig);
}
async function adminOk(env, pw) {
  if (!env.API_URL || !pw) return "auth";
  try {
    const r = await fetch(env.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "verify", pw: String(pw) }) });
    const j = await r.json();
    return j && j.ok ? "" : (j && j.error === "locked" ? "locked" : "auth");
  } catch (e) { return "api"; }
}

export async function onRequest({ request, env, params }) {
  const path = (Array.isArray(params.path) ? params.path.join("/") : String(params.path || "")).toLowerCase();

  if (path === "key") {
    if (!env.VAPID_PUBLIC || !env.VAPID_PRIVATE || !env.PUSH) return J({ ok: false, error: "setup" }, 503);
    return J({ ok: true, key: env.VAPID_PUBLIC });
  }

  if (path === "latest") {
    let d = null;
    try { if (env.PUSH) d = JSON.parse((await env.PUSH.get("latest")) || "null"); } catch (e) {}
    return J(d || {});
  }

  if (request.method !== "POST") return J({ ok: false }, 405);
  if (!env.PUSH) return J({ ok: false, error: "nokv" }, 503);

  if (path === "sub") {
    if (await limited(request, "sub", 20, 60)) return J({ ok: false, error: "rate" }, 429);
    let b; try { b = await readJson(request); } catch (e) { return J({ ok: false }, 400); }
    let u; try { u = new URL(String(b.endpoint || "")); } catch (e) { return J({ ok: false }, 400); }
    if (u.protocol !== "https:" || !HOST_OK.test(u.hostname) || u.href.length > 900) return J({ ok: false }, 400);
    const k = "s:" + (await sha(u.href));
    if (b.off) { await env.PUSH.delete(k); return J({ ok: true }); }
    if (await env.PUSH.get(k)) return J({ ok: true }); // আগেই আছে: KV লেখার কোটা বাঁচে
    await env.PUSH.put(k, "1", { metadata: { e: u.href } });
    return J({ ok: true });
  }

  if (path === "send") {
    if (!env.VAPID_PUBLIC || !env.VAPID_PRIVATE) return J({ ok: false, error: "setup" }, 503);
    let b; try { b = await readJson(request); } catch (e) { return J({ ok: false }, 400); }
    // নতুন পাঠানো (cursor ছাড়া) মিনিটে ১২ বার; একই পাঠানোর পরের ব্যাচগুলো আলাদা ও বড় সীমায়, যাতে ২৪০+ সাবস্ক্রাইবার আটকে না যায়
    if (await limited(request, b && b.cursor ? "sendp" : "send", b && b.cursor ? 600 : 12, 60)) return J({ ok: false, error: "rate" }, 429);
    const bad = await adminOk(env, b.pw);
    if (bad) return J({ ok: false, error: bad }, bad === "api" ? 502 : 403);
    const cursor = String(b.cursor || "");
    if (!cursor) {
      const id = String(b.id || "").replace(/[^\w-]/g, "").slice(0, 80);
      const latest = { t: clean(b.t || "Cinetorium", 120), b: clean(b.b, 120), id, im: id ? "https://drive.google.com/thumbnail?id=" + String(b.th || id).replace(/[^\w-]/g, "") + "&sz=w640" : "", ts: Date.now() };
      await env.PUSH.put("latest", JSON.stringify(latest));
    }
    const key = await signKey(env);
    const sub = /^(mailto:|https:\/\/)/.test(env.VAPID_SUBJECT || "") ? env.VAPID_SUBJECT : "https://" + new URL(request.url).hostname; // example.com নয়: নিজের ডোমেইন
    const l = await env.PUSH.list({ prefix: "s:", limit: BATCH, cursor: cursor || undefined });
    const jwts = {};
    let sent = 0, failed = 0, removed = 0;
    await Promise.all(l.keys.map(async (k) => {
      const ep = k.metadata && k.metadata.e;
      try {
        const aud = new URL(ep).origin;
        if (!jwts[aud]) jwts[aud] = makeJwt(key, aud, sub);
        const r = await fetch(ep, { method: "POST", headers: { Authorization: "vapid t=" + (await jwts[aud]) + ", k=" + env.VAPID_PUBLIC, TTL: "86400", Urgency: "normal" } });
        if (r.status >= 200 && r.status < 300) sent++;
        else if (r.status === 404 || r.status === 410) { await env.PUSH.delete(k.name); removed++; }
        else failed++;
      } catch (e) { failed++; }
    }));
    return J({ ok: true, sent, failed, removed, next: l.list_complete ? "" : l.cursor });
  }

  return J({ ok: false }, 404);
}
