/* টাচ ডিভাইসে লেআউট সবসময় ৫০০px; স্ক্রিনের মাপ অনুপাতে ছোট-বড় দেখায়, জুম সম্পূর্ণ বন্ধ (min = initial = max scale)। ডেস্কটপে ব্রাউজারের ডিফল্ট আচরণ। */
(function(){
  var touch=false;
  try{touch=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||/Android|iPhone|iPad|iPod|Mobi|Tablet/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}catch(e){}
  function vpFix(){var sw=screen.width,sh=screen.height,p=true;try{p=matchMedia("(orientation:portrait)").matches}catch(e){}var w=p?Math.min(sw,sh):Math.max(sw,sh),s=(w/500).toFixed(4);return"width=500, initial-scale="+s+", minimum-scale="+s+", maximum-scale="+s+", user-scalable=no, viewport-fit=cover"}
  window.__vpFix=vpFix;
  if(touch){var m=document.getElementById("vp");if(m){m.setAttribute("content",vpFix());m.dataset.fit="1"}}
  /* থিম ফ্ল্যাশ এড়াতে আগেই বসাই: ডিফল্ট ডার্ক (সিনেমাটিক) */
  try{var th=localStorage.getItem("cinetorium_theme");document.documentElement.dataset.theme=(th==="light")?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}
})();

/* v73: inline onerror/onclick-এর বদলে CSP-নিরাপদ delegated লিসেনার */
document.addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="IMG"||!t.hasAttribute("data-art"))return;
  if(t.dataset.f){t.src=t.dataset.f;t.dataset.f=""}else{var a=t.previousElementSibling;t.remove();window.artHy&&window.artHy(a)}},true);
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-tg]");if(t)t.classList.toggle("on")});


/* v95: স্ক্রিন ডানে সরে/চেপে আটকে যাওয়া ঠেকানো।
   আড়াআড়ি স্ক্রল সবসময় ০ এ ফেরে; ঘোরালে/রিসাইজে ভিউপোর্ট নতুন মাপে লক হয়। */
;(function(){
    var de=document.documentElement,tmr=0;
  function settle(){try{if(document.fullscreenElement||document.webkitFullscreenElement)return;if(window.scrollX||de.scrollLeft){window.scrollTo(0,window.scrollY);de.scrollLeft=0}}catch(e){}}
  function relock(){var m=document.getElementById("vp");if(!m||!m.dataset.fit||!window.__vpFix)return;var c=window.__vpFix();if(m.getAttribute("content")!==c)m.setAttribute("content",c)}
  function later(){clearTimeout(tmr);tmr=setTimeout(settle,80)}
  window.addEventListener("scroll",later,{passive:true});
  window.addEventListener("orientationchange",function(){setTimeout(relock,200);setTimeout(relock,600)});
  window.addEventListener("resize",function(){clearTimeout(window.__rl);window.__rl=setTimeout(relock,250)});
})();

/* জুম বন্ধ: iOS pinch/gesture, দুই আঙুলের টাচ, ডাবল-ট্যাপ জুম — সব জায়গায় (ভিডিও প্লেয়ারের নিজস্ব ভিডিও-জুম আলাদা, পেজ জুম নয়)। বোতাম/কার্ডে লং-প্রেস সিলেকশন বন্ধ। */
;(function(){
  var d=document,o={passive:false},lt=0;
  ["gesturestart","gesturechange","gestureend"].forEach(function(n){d.addEventListener(n,function(e){e.preventDefault()},o)});
  d.addEventListener("touchmove",function(e){if(e.touches&&e.touches.length>1&&!(e.target.closest&&e.target.closest("#pl,.crv")))e.preventDefault()},o);
  d.addEventListener("touchend",function(e){var n=Date.now(),t=e.target;if(n-lt<350&&t.closest&&!t.closest("button,a,input,textarea,select,label,[data-act],[data-ia],[role=button],[tabindex],.card,.rec,.rowv,.pill,.ib,#pl,.crv"))e.preventDefault();lt=n},o);
  d.addEventListener("selectstart",function(e){var t=e.target&&(e.target.nodeType===1?e.target:e.target.parentElement);if(t&&t.closest&&t.closest("button,.ib,.card,.nav,nav,header,#bnav,#side,#pl,.crv,.mbar"))e.preventDefault()});
})();
/* v106: ভিডিও তালিকার অনুরোধ app.js পার্স হওয়ার আগেই শুরু (সমান্তরালে) — সার্ভারের উত্তর আসতে ০.২–০.৫ সেকেন্ড কম লাগে */
;(function(){try{var u=window.CT_CONFIG&&window.CT_CONFIG.apiUrl;if(u&&/^https:/.test(u)&&navigator.onLine!==false){var p=fetch(u+(u.indexOf("?")<0?"?":"&")+"action=list").then(function(r){return r.json()});p.catch(function(){});window.__ctPre=p}}catch(e){}})();
