/* ===== v56: কমেন্টে ইমোজি রিঅ্যাকশন ও স্টোরেজ ম্যানেজার ===== */
D("rxAdd","Add reaction","রিঅ্যাকশন দিন");
D("stT","Storage","স্টোরেজ");
D("stClr","Clear cache","ক্যাশ মুছুন");
D("stDone","Cache cleared","ক্যাশ মুছে ফেলা হয়েছে");
D("stNote","App files only. History, likes and playlists stay.","শুধু অ্যাপের ফাইল। হিস্ট্রি, লাইক ও প্লেলিস্ট থাকবে।");
var RXL=["👍","❤️","😂","😮","😢"],RXO=null;
if(!S.cr)S.cr={};
window.__rx=function(c){
  var x=c.x||{},mine=S.cr[c.id]||[],h="";
  RXL.forEach(function(e){if(x[e]>0)h+='<button type="button" class="rxc'+(mine.indexOf(e)>=0?' on':'')+'" data-rx="'+e+'" data-cid="'+c.id+'">'+e+' '+x[e]+'</button>'});
  h+=RXO===c.id?RXL.map(function(e){return'<button type="button" class="rxc pick" data-rx="'+e+'" data-cid="'+c.id+'">'+e+'</button>'}).join(""):'<button type="button" class="rxc add" data-rxo="'+c.id+'" aria-label="'+esc(tx("rxAdd"))+'" title="'+esc(tx("rxAdd"))+'">☺+</button>';
  return'<div class="rx55">'+h+'</div>'};
ST54.textContent=0;
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-rx],[data-rxo]");if(!t)return;
  if(t.dataset.rxo){RXO=RXO===t.dataset.rxo?null:t.dataset.rxo;paintCm();return}
  var cid=t.dataset.cid,em=t.dataset.rx,f=findCm(cid);if(!f||RXL.indexOf(em)<0)return;
  var mine=S.cr[cid]=S.cr[cid]||[],i=mine.indexOf(em),d=i>=0?-1:1;
  if(d<0)mine.splice(i,1);else mine.push(em);
  var x=f.c.x=f.c.x||{};x[em]=Math.max(0,(x[em]||0)+d);if(!x[em])delete x[em];
  RXO=null;save();if(API_URL)gPost({action:"creact",id:cid,e:em,d:d});paintCm();
});
function fmtB(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"}
function stUpd(){var el=$$("stTxt");if(!el)return;
  if(!(navigator.storage&&navigator.storage.estimate)){el.textContent=tx("stNote");return}
  navigator.storage.estimate().then(function(r){var z=$$("stTxt");if(z)z.textContent=fmtB(r.usage||0)+" · "+tx("stNote")}).catch(function(){})}
window.__storRow=function(){setTimeout(stUpd,80);
  return'<div class="sr"><div class="sl"><b>'+tx("stT")+'</b><small id="stTxt">…</small></div><div class="sk"><button class="pill" data-act="cacheclear">'+ic("trash")+tx("stClr")+'</button></div></div>'};
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-act='cacheclear']");if(!t)return;
  var P=window.caches?caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}):Promise.resolve();
  P.then(function(){return Promise.all(["./","index.html","manifest.webmanifest","assets/config.js","assets/boot.js","assets/splash.js","assets/app.js","assets/app.css","assets/polish.js","assets/pip.js","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"].map(function(u){return fetch(u,{cache:"reload"}).catch(function(){})}))})
   .then(function(){toast(tx("stDone"));stUpd()}).catch(function(){toast(tx("pushFail"))});
});
}catch(err){console.warn("v54",err)}})();
try{(window.requestIdleCallback||function(f){setTimeout(f,1500)})(function(){try{ensurePlayer()}catch(e){}},{timeout:3000})}catch(e){}
})();

/* v85: আইকন-বাটনে নাম (aria-label/title) নিজে বসে; ফুটার স্ক্রিনের বাইরে থাকলে অ্যানিমেশন থামে (ব্যাটারি/স্মুথনেস) */
(function(){
  var io=null,seen=null;
  function lab(root){try{var l=root.querySelectorAll?root.querySelectorAll("button:not([aria-label]):not([title])"):[];for(var i=0;i<l.length;i++){var b=l[i],s=b.querySelector(".hm-d");if(s&&!b.textContent.replace(s.textContent,"").trim()){var t=s.textContent.trim();if(t){b.setAttribute("aria-label",t);b.setAttribute("title",t)}}}}catch(e){}}
  function foot(){try{var f=document.querySelector(".foot");if(!f||f===seen||!window.IntersectionObserver)return;seen=f;if(io)io.disconnect();io=new IntersectionObserver(function(en){en.forEach(function(x){f.classList.toggle("off",!x.isIntersecting)})},{rootMargin:"80px"});io.observe(f)}catch(e){}}
  var q=false;
  new MutationObserver(function(){if(q)return;q=true;(window.requestIdleCallback?requestIdleCallback:function(f){setTimeout(f,200)})(function(){q=false;lab(document);foot()},{timeout:600})}).observe(document.body,{childList:true,subtree:true});
  lab(document);foot();
})();
