/* v144: অটো পপ-আপ সুইচ (সেটিং মেনু) · v93: মিনি প্লেয়ার টেনে সরানো + অ্যাপ/ট্যাব ছাড়লে নিজে নিজে PiP · v98: টেনে/পিঞ্চ করে বড়-ছোট */
(function(){
"use strict";
var d=document,$=function(i){return d.getElementById(i)};
var w=$("watch"),pl=$("pl"),v=$("pv");
if(!w||!pl||!v)return;
var KEY="cinetorium_minipos",M=8;

/* ---------- ১) মিনি প্লেয়ার টেনে সরানো ---------- */
function isMini(){return w.classList.contains("mini")}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&isFinite(o.x)&&isFinite(o.y))return o}catch(e){}return null}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function lim(){
  var r=pl.getBoundingClientRect(),vw=d.documentElement.clientWidth,vh=window.innerHeight;
  return{w:r.width,h:r.height,maxX:Math.max(M,vw-r.width-M),maxY:Math.max(M,vh-r.height-M)};
}
function place(x,y){
  var L=lim();x=Math.min(Math.max(M,x),L.maxX);y=Math.min(Math.max(M,y),L.maxY);
  pl.style.left=x+"px";pl.style.top=y+"px";pl.style.right="auto";pl.style.bottom="auto";
  return{x:x,y:y};
}
function clear(){pl.style.left=pl.style.top=pl.style.right=pl.style.bottom="";pl.classList.remove("dragging")}
function restore(){
  if(!isMini()){pl.style.width="";clear();return}
  applySize();
  var p=load();if(!p){clear();return}
  /* অবস্থান ভিউপোর্টের অনুপাতে সংরক্ষিত, তাই স্ক্রিন বদলালেও ভেতরেই থাকে */
  var L=lim();place(p.x*(L.maxX-M)+M,p.y*(L.maxY-M)+M);
}
new MutationObserver(restore).observe(w,{attributes:true,attributeFilter:["class"]});
window.addEventListener("resize",function(){if(isMini()&&(load()||loadSize()))restore()});

var st=null,moved=false;
pl.addEventListener("pointerdown",function(e){
  if(!isMini()||(e.pointerType==="mouse"&&e.button!==0))return;
  if(e.target.closest("button,a,input,select,textarea"))return;
  var r=pl.getBoundingClientRect();
  st={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:r.left,oy:r.top};moved=false;
});
pl.addEventListener("pointermove",function(e){
  if(!st||e.pointerId!==st.id)return;
  var dx=e.clientX-st.sx,dy=e.clientY-st.sy;
  if(!moved){
    if(Math.abs(dx)+Math.abs(dy)<6)return;
    moved=true;pl.classList.add("dragging");
    try{pl.setPointerCapture(st.id)}catch(x){}
  }
  place(st.ox+dx,st.oy+dy);e.preventDefault();
});
function end(e){
  if(!st||(e&&e.pointerId!==st.id))return;
  if(moved){
    var r=pl.getBoundingClientRect(),L=lim();
    save({x:L.maxX>M?(r.left-M)/(L.maxX-M):0,y:L.maxY>M?(r.top-M)/(L.maxY-M):0});
    pl.classList.remove("dragging");
    /* টানার শেষে হওয়া click (প্লে/পজ) আটকাই */
    var sw=function(c){c.stopPropagation();c.preventDefault()};
    pl.addEventListener("click",sw,{capture:true,once:true});
    setTimeout(function(){pl.removeEventListener("click",sw,true)},0);
  }
  st=null;
}
pl.addEventListener("pointerup",end);pl.addEventListener("pointercancel",end);
/* টেনে সরানোর সময় ডাবল-ক্লিকে অবস্থান আগের জায়গায় (নিচে-ডানে) ফেরে */
pl.addEventListener("dblclick",function(e){
  if(!isMini()||e.target.closest("button,a"))return;
  try{localStorage.removeItem(KEY);localStorage.removeItem(SKEY)}catch(x){}pl.style.width="";clear();
});

/* ---------- v98: মিনি প্লেয়ার টেনে বড়-ছোট (নিচে-বাঁয়ের কোণা ধরে, অথবা দুই আঙুলে পিঞ্চ) ---------- */
var SKEY="cinetorium_minisize",MINW=170;
function vwid(){return d.documentElement.clientWidth}
function loadSize(){try{var o=parseFloat(localStorage.getItem(SKEY));if(isFinite(o)&&o>0.1&&o<=1.5)return o}catch(e){}return null}
function saveSize(w){try{localStorage.setItem(SKEY,String(+(w/vwid()).toFixed(4)))}catch(e){}}
function sizeLim(ar){var vw=vwid(),vh=window.innerHeight;return{min:Math.min(MINW,vw-2*M),max:Math.max(MINW,Math.min(vw-2*M,(vh-2*M)*ar))}}
function applySize(){
  var s=loadSize();if(!s){pl.style.width="";return}
  var L=sizeLim(16/9);pl.style.width=Math.min(Math.max(L.min,s*vwid()),L.max)+"px";
}
function savePos(){
  var r=pl.getBoundingClientRect(),L=lim();
  save({x:L.maxX>M?(r.left-M)/(L.maxX-M):0,y:L.maxY>M?(r.top-M)/(L.maxY-M):0});
}
/* w = नতুন প্রস্থ; অ্যাঙ্কর (ডান/নিচ কোণা) বা কেন্দ্র আগের জায়গায় থাকে; স্ক্রিনের বাইরে যায় না */
function setSize(w,ar,anchor){
  var L=sizeLim(ar);w=Math.min(Math.max(L.min,w),L.max);
  var h=w/ar,left,top;
  if(anchor.kind==="br"){
    w=Math.max(L.min,Math.min(w,anchor.right-M,(anchor.bottom-M)*ar));h=w/ar;
    left=anchor.right-w;top=anchor.bottom-h;
  }else{left=anchor.cx-w/2;top=anchor.cy-h/2}
  pl.style.width=w+"px";place(left,top);return w;
}
var rz=d.createElement("button");rz.type="button";rz.className="mrz";rz.setAttribute("aria-label","Resize");
pl.appendChild(rz);
var rs=null;
rz.addEventListener("pointerdown",function(e){
  if(!isMini()||(e.pointerType==="mouse"&&e.button!==0))return;
  e.stopPropagation();e.preventDefault();
  var r=pl.getBoundingClientRect();
  rs={id:e.pointerId,sx:e.clientX,sy:e.clientY,w:r.width,h:r.height,ar:r.width/r.height,right:r.right,bottom:r.bottom};
  pl.classList.add("resizing");try{rz.setPointerCapture(e.pointerId)}catch(x){}
});
rz.addEventListener("pointermove",function(e){
  if(!rs||e.pointerId!==rs.id)return;
  e.preventDefault();
  /* উপরে-বামে টানলে বড়, নিচে-ডানে টানলে ছোট; ডান-নিচের কোণা স্থির */
  var nw=Math.max(rs.w+(rs.sx-e.clientX),(rs.h+(rs.sy-e.clientY))*rs.ar);
  setSize(nw,rs.ar,{kind:"br",right:rs.right,bottom:rs.bottom});
});
function rzEnd(e){
  if(!rs||(e&&e.pointerId!==rs.id))return;
  pl.classList.remove("resizing");savePos();saveSize(pl.getBoundingClientRect().width);rs=null;
}
rz.addEventListener("pointerup",rzEnd);rz.addEventListener("pointercancel",rzEnd);
/* দুই আঙুলে পিঞ্চ: কেন্দ্র ঠিক রেখে বড়-ছোট */
var pts={},pinch=null;
function dist(){var k=Object.keys(pts);if(k.length<2)return 0;var a=pts[k[0]],b=pts[k[1]];return Math.hypot(a.x-b.x,a.y-b.y)}
pl.addEventListener("pointerdown",function(e){
  if(!isMini()||e.pointerType==="mouse"||e.target===rz)return;
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(pts).length===2){
    st=null;moved=false;pl.classList.remove("dragging");
    var r=pl.getBoundingClientRect();
    pinch={d0:dist()||1,w0:r.width,ar:r.width/r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};
    pl.classList.add("resizing");
  }
},true);
pl.addEventListener("pointermove",function(e){
  if(!pts[e.pointerId])return;
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  if(pinch&&Object.keys(pts).length>=2){e.preventDefault();setSize(pinch.w0*dist()/pinch.d0,pinch.ar,{kind:"c",cx:pinch.cx,cy:pinch.cy})}
});
function pEnd(e){
  if(!pts[e.pointerId])return;delete pts[e.pointerId];
  if(pinch&&Object.keys(pts).length<2){
    pinch=null;pl.classList.remove("resizing");savePos();saveSize(pl.getBoundingClientRect().width);
    var sw=function(c){c.stopPropagation();c.preventDefault()};
    pl.addEventListener("click",sw,{capture:true,once:true});
    setTimeout(function(){pl.removeEventListener("click",sw,true)},400);
  }
}
pl.addEventListener("pointerup",pEnd);pl.addEventListener("pointercancel",pEnd);

/* ---------- ২) মিনি বারে PiP বাটন ---------- */
var bar=pl.querySelector(".mbar");
function inPip(){return d.pictureInPictureElement===v}
function canPip(){return !!(d.pictureInPictureEnabled&&v.requestPictureInPicture&&!v.disablePictureInPicture&&v.src&&v.readyState>0)}
function togglePip(){
  try{Promise.resolve(inPip()?d.exitPictureInPicture():v.requestPictureInPicture()).catch(function(){})}catch(e){}
}
if(bar&&d.pictureInPictureEnabled){
  var b=d.createElement("button");b.type="button";b.className="mpip";b.setAttribute("aria-label","Picture in picture");
  b.innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z"/></svg>';
  b.addEventListener("click",function(e){e.stopPropagation();togglePip()});
  var close=bar.querySelector('[data-act="closew"]');
  close?bar.insertBefore(b,close):bar.appendChild(b);
}

/* ---------- ৩) অ্যাপ/ট্যাব ছাড়লে নিজে নিজে PiP ---------- */
function autoOn(){try{return localStorage.getItem("cinetorium_autopip")!=="0"}catch(e){return true}}
try{v.autoPictureInPicture=autoOn()}catch(e){}
function playing(){return !v.paused&&!v.ended&&v.readyState>1&&v.currentSrc&&!pl.classList.contains("nv")}
var hooked=false;
function hook(on){
  if(!("mediaSession" in navigator))return;
  try{
    navigator.mediaSession.setActionHandler("enterpictureinpicture",on?function(){
      if(autoOn()&&canPip()&&!inPip())return v.requestPictureInPicture().catch(function(){});
    }:null);
    hooked=on;
  }catch(e){}
}
v.addEventListener("playing",function(){if(!hooked)hook(true)});
v.addEventListener("pause",function(){if(hooked&&v.ended)hook(false)});
v.addEventListener("emptied",function(){hook(false)});
/* যেসব ব্রাউজারে ওপরের হুক নেই, সেখানে সাধারণ চেষ্টা (অনুমতি না পেলে চুপচাপ ব্যর্থ) */
d.addEventListener("visibilitychange",function(){
  if(d.visibilityState==="hidden"&&autoOn()&&playing()&&canPip()&&!inPip()){
    try{v.requestPictureInPicture().catch(function(){})}catch(e){}
  }
});
})();
