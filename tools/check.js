// দ্রুত যাচাই: node tools/check.js  (ব্যর্থ হলে exit 1)
const fs=require("fs"),path=require("path"),cp=require("child_process"),root=path.join(__dirname,"..");
let bad=0;const fail=m=>{console.log("✗ "+m);bad++},ok=m=>console.log("✓ "+m);
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.name==="tools"||e.name==="node_modules"?[]:e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=walk(root);
files.filter(f=>/\.js$/.test(f)&&!/apps-script/.test(f)&&!/[\\/]src[\\/]js[\\/]/.test(f)).forEach(f=>{
  const r=cp.spawnSync(process.execPath,["--check",f]);
  r.status?fail("JS সিনট্যাক্স: "+path.relative(root,f)):0});
ok("JS সিনট্যাক্স যাচাই শেষ");
const sw=fs.readFileSync(path.join(root,"dist/sw.js"),"utf8");
((sw.match(/var SHELL = \[([\s\S]*?)\];/)||["",""])[1].match(/"\.\/[^"]+"/g)||[]).map(x=>x.slice(3,-1)).filter(x=>x&&!fs.existsSync(path.join(root,"dist",x))).forEach(x=>fail("SHELL-এ নেই: "+x));
ok("sw.js SHELL ফাইল");
{const CL=[path.join(root,"CHANGELOG.txt"),path.join(root,"..","CHANGELOG.txt"),path.join(root,"..","..","1_README","CHANGELOG.txt")].find(x=>fs.existsSync(x)),L=fs.readFileSync(CL,"utf8"),vs=[...L.matchAll(/^(?:=====\s*)?v(\d+)/gm)].map(x=>+x[1]),top=Math.max(...vs),cv=+(sw.match(/cinetorium-v(\d+)/)||[0,0])[1];
 cv===top?ok("sw.js ক্যাশ ভার্সন = সর্বশেষ রিলিজ (v"+top+")"):fail("sw.js ক্যাশ v"+cv+", কিন্তু CHANGELOG-এ v"+top+": node tools/bump-sw.js চালান")}
files.filter(f=>/\.html$/.test(f)).forEach(f=>{if(/<style[\s>]/i.test(fs.readFileSync(f,"utf8")))fail("inline <style>: "+path.relative(root,f))});
ok("HTML-এ inline <style> নেই");
const h=fs.readFileSync(path.join(root,"dist/_headers"),"utf8"),m=h.match(/style-src [^;]*;/);
if(!m||/unsafe-inline/.test(m[0]))fail("CSP style-src-এ unsafe-inline আছে");else ok("CSP style-src কড়া");
if(/createElement\(["']style["']\)/.test(fs.readFileSync(path.join(root,"dist/assets/app.js"),"utf8")))fail("app.js এখনো <style> ঢোকায়");else ok("app.js-এ <style> ইনজেকশন নেই");
try{let es;for(const m of ["esbuild","/opt/npm-tools/node_modules/esbuild"]){try{es=require(m);break}catch(e){}}
 if(es){const o=(f,x)=>es.buildSync({entryPoints:[path.join(root,f)],write:false,minify:true,charset:"utf8",...x}).outputFiles[0].text;
  const j=es.transformSync(require("./bundle-src.js")(),{minify:true,charset:"utf8",target:"es2019",legalComments:"none"}).code,c=o("src/app.src.css",{});
  fs.readFileSync(path.join(root,"dist/assets/app.js"),"utf8")===j?ok("assets/app.js = src থেকে বিল্ড"):fail("assets/app.js পুরনো/হাতে বদলানো: node tools/build.js চালান");
  fs.readFileSync(path.join(root,"dist/assets/app.css"),"utf8")===c?ok("assets/app.css = src থেকে বিল্ড"):fail("assets/app.css পুরনো: node tools/build.js চালান")}}catch(e){}
{const im=(h.match(/img-src [^;]*;/)||[""])[0];
 /(^|\s)https:(\s|;)/.test(im)?fail("CSP img-src-এ খোলা https: আছে"):ok("CSP img-src সীমিত হোস্টে");
 /Strict-Transport-Security/.test(h)?ok("HSTS আছে"):fail("HSTS নেই");
 /Cross-Origin-Opener-Policy/.test(h)?ok("COOP আছে"):fail("COOP নেই");
 /frame-ancestors 'self'/.test(h)&&/object-src 'none'/.test(h)?ok("CSP frame-ancestors/object-src ঠিক"):fail("CSP frame-ancestors/object-src নেই")}
{const rd=f=>fs.readFileSync(path.join(root,/^(functions|src)\//.test(f)?f:f.startsWith("apps-script/")?"../"+f:"dist/"+f),"utf8");
 const t=(c,m)=>c?ok(m):fail(m);
 const pj=rd("functions/push/[[path]].js"),vj=rd("functions/v/[id].js");
 t(pj.includes("fcm\\.googleapis\\.com")&&!pj.includes("(googleapis\\.com|"),"পুশ HOST_OK শুধু fcm.googleapis.com");
 t(!/unsafe-inline/.test(vj)&&!/location\.replace/.test(vj),"/v/ পেজে inline script/unsafe-inline নেই");
 t(/sec-fetch-site/.test(rd("functions/_middleware.js")),"মিডলওয়্যারে Sec-Fetch-Site চেক আছে");
 const g=rd("apps-script/Code.gs");
 t(g.includes("\\u202A-\\u202E"),"Code.gs scrub_ bidi-override বাদ দেয়");
 t(g.includes("safeTx_(String(v.ch")&&g.includes("safeTx_(String(v.sr"),"Code.gs add-অ্যাকশনে ch/sr ধোয়া হয়");
 t(!/script-src[^;]*unsafe-(inline|eval)/.test(h),"CSP script-src-এ unsafe-inline/eval নেই")}
{const rd=f=>fs.readFileSync(path.join(root,/^(functions|src)\//.test(f)?f:f.startsWith("apps-script/")?"../"+f:"dist/"+f),"utf8"),t=(c,m)=>c?ok(m):fail(m);
 const bt=rd("assets/boot.js"),css=rd("src/app.src.css"),src=require("./bundle-src.js")();
 t(/maximum-scale="\+s/.test(bt)&&/user-scalable=no/.test(bt)&&!/user-scalable=yes/.test(bt),"জুম বন্ধ: ভিউপোর্ট min=initial=max scale, user-scalable=no");
 t(/gesturestart/.test(bt)&&/touch-action:pan-x pan-y/.test(css),"জুম বন্ধ: gesture ব্লক ও touch-action");
 t(["404.html","contact.html","privacy.html","terms.html","copyright.html"].every(f=>/user-scalable=no/.test(rd(f))),"স্ট্যাটিক পেজেও জুম বন্ধ");
 t(/navigator\.wakeLock\.request/.test(src)&&!/S\.aw\b/.test(src),"স্ক্রিন সবসময় চালু (wake lock শর্তহীন)")}
console.log(bad?"\nব্যর্থ: "+bad:"\nসব ঠিক");process.exit(bad?1:0);
