/* ===== আইকন ===== */
var IC={search:"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",yt:"M21.6 7.2a2.5 2.5 0 00-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 002.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 001.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 001.76-1.77C22 15.24 22 12 22 12s0-3.24-.4-4.8zM10 15V9l5.2 3L10 15z",srch:"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",home:"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",trend:"M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z",
 subs:"M20 8H4V6h16v2zm-2-6H6v2h12V2zm4 10v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2zm-6 4l-6-3.27v6.53L16 16z",
 like:"M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z",
 later:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
 hist:"M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
 plAdd:"M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z",queue:"M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z",
 share:"M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z",
 link:"M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
 dl:"M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",theater:"M19 7H5c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm0 8H5V9h14v6z",
 popout:"M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
 pip:"M19 11h-8v6h8v-6zm4 8V4.98C23 3.88 22.1 3 21 3H3c-1.1 0-2 .88-2 1.98V19c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 .02H3V4.97h18v14.05z",
 next:"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",prev:"M6 6h2v12H6zm3.5 6l8.5 6V6z",play:"M8 5v14l11-7z",add:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
 more:"M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
 chk:"M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",flag:"M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z",trash:"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
 edit:"M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
 reply:"M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z",chart:"M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z",
 kbd:"M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z",
 user:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
 shuf:"M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
 x:"M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
 up:"M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z",left:"M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",right:"M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
 info:"M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
 img:"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",eye:"M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"};
function ic(n,c){return'<svg class="i'+(n==="yt"?" yti":"")+(c?" "+c:"")+'" viewBox="0 0 24 24"><path'+(n==="yt"?' fill-rule="evenodd"':'')+' d="'+IC[n]+'"/></svg>'}

/* ===== ছোট সহায়ক ===== */
function hue(id){var h=0;for(var i=0;i<id.length;i++)h=(h*37+id.charCodeAt(i))%360;return h}
var _ac=0,_AV={};
function art(v){var g=hue(v.id);_AV[v.id]=v;return'<span class="art lz" data-id="'+esc(v.id)+'" style="background:linear-gradient(135deg,hsl('+g+',68%,40%),hsl('+((g+22)%360)+',62%,23%) 50%,hsl('+((g+52)%360)+',68%,9%))"></span>'}
function artHy(a){try{var v=a&&a.classList&&a.classList.contains("lz")&&_AV[a.dataset.id];if(!v)return;var t=document.createElement("div");t.innerHTML=artSvg(v);if(t.firstChild)a.replaceWith(t.firstChild)}catch(e){}}
window.artHy=artHy;
function artSvg(v){
  /* ছবি না থাকলে সিনেমা-পোস্টারের মতো আর্ট: প্রতিটি ভিডিওর আইডি থেকে আলাদা রঙ ও ডিজাইন */
  var h=hue(v.id),h2=(h+52)%360,h3=(h+170)%360,id=++_ac,k=(h*7+String(v.t||"").length)%4,m="",i,hs=(h+28)%360,
      gx=40+(h*3)%60,gy=24+(h*5)%48,ch=esc(String(v.t||"?").charAt(0).toUpperCase());
  if(k===0)m='<circle cx="236" cy="86" r="96" fill="url(#s'+id+')"/><circle cx="236" cy="86" r="30" fill="hsl('+hs+',95%,86%)"/><path d="M0 180V138l46-30 40 24 56-44 58 48 48-28 72 40v32z" fill="hsl('+h+',60%,10%)" fill-opacity=".5"/><path d="M0 180v-22l64-26 58 22 66-32 132 38v20z" fill="hsl('+h+',60%,6%)" fill-opacity=".72"/>';
  else if(k===1){for(i=1;i<8;i++)m+='<circle cx="244" cy="62" r="'+(i*19)+'" fill="none" stroke="hsl('+hs+',90%,85%)" stroke-opacity="'+Math.max(.05,.34-i*.04).toFixed(2)+'" stroke-width="1.4"/>';m+='<circle cx="244" cy="62" r="34" fill="url(#s'+id+')"/><circle cx="244" cy="62" r="8" fill="#fff" fill-opacity=".85"/>'}
  else if(k===2){for(i=0;i<9;i++)m+='<path d="M'+(112+i*26)+' -6L'+(i*54-60)+' 190" stroke="url(#b'+id+')" stroke-width="'+(i%3?7:15)+'"/>';m+='<circle cx="150" cy="-6" r="58" fill="url(#s'+id+')"/>'}
  else m='<path d="M236 -4L330 186H142z" fill="url(#b'+id+')" fill-opacity=".9"/><ellipse cx="236" cy="172" rx="104" ry="13" fill="hsl('+hs+',90%,80%)" fill-opacity=".3"/><circle cx="236" cy="-4" r="46" fill="url(#s'+id+')"/>';
  return'<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
   +'<linearGradient id="g'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+h+',68%,40%)"/><stop offset=".5" stop-color="hsl('+((h+22)%360)+',62%,23%)"/><stop offset="1" stop-color="hsl('+h2+',68%,9%)"/></linearGradient>'
   +'<radialGradient id="a'+id+'" cx="'+gx+'%" cy="'+gy+'%" r=".62"><stop offset="0" stop-color="hsl('+h3+',90%,62%)" stop-opacity=".5"/><stop offset="1" stop-color="hsl('+h3+',90%,50%)" stop-opacity="0"/></radialGradient>'
   +'<radialGradient id="s'+id+'"><stop offset="0" stop-color="hsl('+hs+',100%,88%)" stop-opacity=".95"/><stop offset=".35" stop-color="hsl('+hs+',95%,70%)" stop-opacity=".4"/><stop offset="1" stop-color="hsl('+hs+',95%,60%)" stop-opacity="0"/></radialGradient>'
   +'<linearGradient id="b'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
   +'<linearGradient id="t'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="hsl('+hs+',90%,84%)"/></linearGradient>'
   +'<radialGradient id="r'+id+'" cx=".5" cy=".5" r=".78"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs>'
   +'<rect width="320" height="180" fill="url(#g'+id+')"/><rect width="320" height="180" fill="url(#a'+id+')"/>'+m
   +'<rect y="'+(gy*1.2).toFixed(0)+'" width="320" height="1.4" fill="#fff" fill-opacity=".13"/>'
   +'<text x="162" y="124" text-anchor="middle" style="font-family:Outfit,\'Hind Siliguri\',sans-serif" font-size="86" font-weight="800" fill="#000" fill-opacity=".32">'+ch+'</text>'
   +'<text x="160" y="120" text-anchor="middle" style="font-family:Outfit,\'Hind Siliguri\',sans-serif" font-size="86" font-weight="800" fill="url(#t'+id+')">'+ch+'</text>'
   +'<text x="14" y="168" style="font-family:Outfit,sans-serif" font-size="7" font-weight="700" letter-spacing="2.4" fill="#fff" fill-opacity=".42">CINETORIUM</text>'
   +'<rect width="320" height="10" fill="#000" fill-opacity=".34"/><rect y="170" width="320" height="10" fill="#000" fill-opacity=".34"/><rect width="320" height="180" fill="url(#r'+id+')"/></svg>';
}
/* থাম্বনেইল: নিজের আপলোড করা ছবি (v.th) আগে; না পেলে Drive-এর অটো ফ্রেম; তাও না হলে নিচের আর্ট দেখায় */
var LT={},TB="https://drive.google.com/thumbnail?id=";
function thumb(v,sz){
  sz=sz||480;if(DS())sz=Math.min(sz,360);else sz=Math.min(1280,Math.round(sz*Math.min(window.devicePixelRatio||1,2)));var auto=TB+encodeURIComponent(v.id)+"&sz=w"+sz,first=LT[v.id]||(v.th?TB+encodeURIComponent(v.th)+"&sz=w"+sz:auto),fb=first!==auto?auto:"";
  return'<img loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" src="'+esc(first)+'"'+(fb?' data-f="'+esc(fb)+'"':'')+' data-art="1">'}
function avt(v,c){var n=v.c||"Cinetorium";return'<div class="av '+(c||"lg")+'" style="--h:'+hue(n)+'">'+esc(n.charAt(0).toUpperCase())+'</div>'}
function ago(d){if(!d)return"";var s=(Date.now()-d)/1000;if(s<60)return tx("now");if(s<3600)return tx("min",Math.floor(s/60));if(s<86400)return tx("hr",Math.floor(s/3600));if(s<2592000)return tx("day",Math.floor(s/86400));if(s<31536000)return tx("mon",Math.min(12,Math.floor(s/2592000)));return tx("yr",Math.floor(s/31536000))}
var G={};function vw(id){var g=G[id];return Math.max(g?g[0]:0,S.views[id]||0)}
function meta(v){var n=vw(v.id),so=serOf(v);return(v.c||"Cinetorium")+(so?" • "+tx("ep")+" "+so.e:"")+(n?" • "+tx("views",n):"")+(v.d?" • "+ago(v.d):"")}
function isNew(v){return v.d&&Date.now()-v.d<6048e5}
function hl(s,q){var ws=words(q||"");if(!ws.length)return esc(s);var re=new RegExp("("+ws.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|")+")","giu");return String(s).split(re).map(function(p,i){return i%2?"<mark>"+esc(p)+"</mark>":esc(p)}).join("")}
function score(v){var d=v.d?Math.max(0,30-(Date.now()-v.d)/864e5)/6:0;return vw(v.id)*3+(S.likes.indexOf(v.id)>=0?4:0)+(S.later.indexOf(v.id)>=0?1:0)+d}
function sorted(l,m){l=l.slice();var f={new:function(a,b){return(b.d||0)-(a.d||0)||b.n-a.n},old:function(a,b){return(a.d||0)-(b.d||0)||a.n-b.n},az:function(a,b){return String(a.t).localeCompare(String(b.t),LANG==="bn"?"bn":"en")},views:function(a,b){return vw(b.id)-vw(a.id)||b.n-a.n},trend:function(a,b){return score(b)-score(a)}}[m]||null;return f?l.sort(f):l}
function niF(l){return(S.ni&&S.ni.length)?l.filter(function(x){return S.ni.indexOf(x.id)<0}):l}
function colls(l){var m={};l.forEach(function(v){String(v.co||"").split(",").forEach(function(n){n=n.trim();if(n)(m[n]=m[n]||[]).push(v)})});return Object.keys(m).filter(function(n){return m[n].length>=2}).map(function(n){return[n,m[n]]})}
function topCard(v,i){return'<div class="tp"><i class="rn" aria-hidden="true">'+(i+1)+'</i>'+card(v,i)+'</div>'}
function top10(l){return l.slice().sort(function(a,b){return vw(b.id)-vw(a.id)||score(b)-score(a)||b.n-a.n}).slice(0,10)}
function forYou(l){var cw={};
  ids(S.hist.slice(0,40)).forEach(function(v,i){if(v.c)cw[v.c]=(cw[v.c]||0)+3-Math.min(i,20)*.1});
  ids(S.likes).forEach(function(v){if(v.c)cw[v.c]=(cw[v.c]||0)+4});
  ids(S.later).forEach(function(v){if(v.c)cw[v.c]=(cw[v.c]||0)+1.5});
  return l.filter(function(v){return S.hist.indexOf(v.id)<0&&S.likes.indexOf(v.id)<0}).map(function(v){
    return{v:v,s:(cw[v.c]||0)+(isNew(v)?1:0)+Math.log(1+(+S.views[v.id]||0))*.3}}).filter(function(o){return o.s>0})
    .sort(function(a,b){return b.s-a.s||b.v.n-a.v.n}).slice(0,12).map(function(o){return o.v})}
function related(v){return niF(all()).filter(function(x){return x.id!==v.id}).map(function(x){var w=words(v.t),o=words(x.t).filter(function(k){return w.indexOf(k)>=0}).length;return{x:x,s:(x.c&&x.c===v.c?5:0)+o+(S.views[x.id]?0:1)}}).sort(function(a,b){return b.s-a.s||b.x.n-a.x.n}).map(function(o){return o.x})}
function getPl(id){return S.pl.filter(function(p){return p.id===id})[0]}
function tog(arr,id){var i=arr.indexOf(id);if(i>=0)arr.splice(i,1);else arr.push(id);return i<0}
function dkey(t){var d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
var tt;function toast(m){var t=$("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},2600)}
function pn(h){var p=$("pn");if(p)p.innerHTML=h}
function me(){return S.name||tx("you1")}
