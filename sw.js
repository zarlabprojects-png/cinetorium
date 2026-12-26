/* Cinetorium service worker — অফলাইন অ্যাপ-শেল + দ্রুত লোড */
var V = "cinetorium-v157";
var SHELL = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-32.png",
  "./assets/config.js", "./assets/boot.js", "./assets/splash.js", "./assets/app.js", "./assets/app.css", "./assets/polish.js", "./assets/pip.js"];

self.addEventListener("install", function (e) {
  // একটি ফাইল ফেল করলেও পুরো ইনস্টল যেন না আটকায় (v69)
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V && k !== "ct-meta"; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// v120: রানটাইম ক্যাশ সীমিত (শেল বাদে সর্বোচ্চ ১৫০টি, পুরনো আগে বাদ); /v/, sitemap, robots ক্যাশ হয় না।
var MAXRT = 150;
function skipUrl(req) { try { return typeof req !== "string" && /^\/(v\/|sitemap\.xml|robots\.txt)/.test(new URL(req.url).pathname); } catch (e) { return false; } }
function trim(c) {
  return c.keys().then(function (ks) {
    var extra = ks.length - MAXRT; if (extra <= 0) return;
    var shell = SHELL.map(function (u) { return new URL(u, self.location).href; });
    var del = ks.filter(function (r) { return shell.indexOf(r.url) < 0; }).slice(0, extra);
    return Promise.all(del.map(function (r) { return c.delete(r); }));
  });
}
function put(req, res) {
  if (res && res.status !== 206 && (res.ok || res.type === "opaque") && !skipUrl(req)) {
    var copy = res.clone();
    caches.open(V).then(function (c) { return c.put(req, copy).then(function () { return trim(c); }); }).catch(function () {});
  }
  return res;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.pathname.indexOf("/push/") === 0) return; // পুশ API সবসময় সরাসরি নেটওয়ার্কে

  // পেজ নেভিগেশন: শুধু হোম পেজ ক্যাশ-index দিয়ে দ্রুত খোলে; privacy/terms ইত্যাদি আলাদা পেজ কখনো index ক্যাশ নষ্ট করে না (v69 ফিক্স)
  if (req.mode === "navigate") {
    var home = url.pathname === "/" || /\/index\.html$/.test(url.pathname);
    if (!home) {
      e.respondWith(fetch(req).then(function (res) { return put(req, res); })
        .catch(function () { return caches.match(req).then(function (r) { return r || caches.match("./index.html") || Response.error(); }); }));
      return;
    }
    // v106: হোম পেজ ক্যাশ থেকে সঙ্গে সঙ্গে খোলে (অ্যাপের মতো তাৎক্ষণিক); পেছনে নেটওয়ার্ক থেকে নতুন কপি এনে রাখে। ক্যাশ না থাকলে নেটওয়ার্ক।
    e.respondWith(caches.match("./index.html").then(function (r) { return r || caches.match("./"); }).then(function (hit) {
      var net = fetch(req).then(function (res) { if (res && res.ok) put("./index.html", res.clone()); return res; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net.catch(function () { return Response.error(); });
    }));
    return;
  }

  // নিজের সাইটের ফাইল: ক্যাশ দেখাও, পেছনে আপডেট করো
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { return put(req, res); }).catch(function () { return hit; });
        if (hit) e.waitUntil(net.catch(function () {}));
        return hit || net;
      })
    );
    return;
  }

  // Google Fonts: ক্যাশ-ফার্স্ট
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { return put(req, res); });
      })
    );
  }
  // বাকি সব (Apps Script, Drive থাম্বনেইল, ভিডিও) সরাসরি নেটওয়ার্কে যাবে
});

// v54: পুশ নোটিফিকেশন — পেলোড ছাড়া পুশ আসে, তাই সর্বশেষ বার্তা /push/latest থেকে আনি
self.addEventListener("push", function (e) {
  e.waitUntil(
    (function getLatest(n) {
      return fetch("/push/latest", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (d) {
          // পুরনো (অন্য রিজিয়নের) KV কপি সন্দেহ হলে একটু পরে আবার চেষ্টা; সবচেয়ে নতুন ts নেওয়া হয়
          if (n < 2 && d && d.ts && Date.now() - d.ts > 120000) {
            return new Promise(function (ok) { setTimeout(ok, n ? 5000 : 2000); }).then(function () { return getLatest(n + 1); })
              .then(function (d2) { return d2 && d2.ts > d.ts ? d2 : d; });
          }
          return d;
        });
    })(0)
      .then(function (d) {
        d = d || {};
        // অন্য রিজিয়নের পুরনো KV কপি এলে আগের পাওয়া নতুনটাই দেখাও
        return caches.open("ct-meta").then(function (c) {
          return c.match("/__lastpush").then(function (m) { return m ? m.json() : null; }).then(function (last) {
            if (last && last.ts && (!d.ts || d.ts < last.ts)) d = last;
            else if (d.ts) c.put("/__lastpush", new Response(JSON.stringify(d), { headers: { "content-type": "application/json" } }));
            return d;
          });
        }).catch(function () { return d; });
      })
      .then(function (d) {
        d.id = String(d.id || "").replace(/[^\w-]/g, "").slice(0, 80);
        d.t = String(d.t || "").replace(/[\u0000-\u001F]/g, " ").slice(0, 120);
        d.b = String(d.b || "").replace(/[\u0000-\u001F]/g, " ").slice(0, 120);
        if (!/^https:\/\/drive\.google\.com\/thumbnail\?id=[\w-]+&sz=w\d+$/.test(String(d.im || ""))) d.im = "";
        var o = { body: d.b || "Cinetorium", icon: "/icons/icon-192.png", badge: "/icons/favicon-32.png", tag: "ct-" + (d.id || "new"), data: { id: d.id || "" } };
        if (d.im) o.image = d.im;
        return self.registration.showNotification(d.t || "Cinetorium", o);
      })
  );
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var id = String((e.notification.data && e.notification.data.id) || "").replace(/[^\w-]/g, "");
  var url = new URL(id ? "./#v=" + id : "./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) {
      if (l[i].url.indexOf(self.registration.scope) === 0 && "focus" in l[i]) {
        if (id) l[i].postMessage({ ct: "open", id: id });
        return l[i].focus();
      }
    }
    return clients.openWindow(url);
  }));
});
