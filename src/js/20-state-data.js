/* ===== অবস্থা / ডেটা ===== */
function jget(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function uid(){return Math.random().toString(36).slice(2,9)}
var KEY="cinetorium_v1",SKEY="cinetorium_state";
function DS(){return !!(S&&S.ds)||!!(navigator.connection&&navigator.connection.saveData)}
var VIDEOS=jget("cinetorium_cache",[]),store=jget(KEY,[]);
if(!Array.isArray(VIDEOS))VIDEOS=[];if(!Array.isArray(store))store=[];
VIDEOS=VIDEOS.filter(function(v){return v&&typeof v==="object"&&typeof v.id==="string"});store=store.filter(function(v){return v&&typeof v==="object"&&typeof v.id==="string"});
var LOADING=!VIDEOS.length&&!!API_URL;
function skelHtml(){var c="";var hk=V.tab==="home"?'<div class="hero hsk" aria-hidden="true"></div>':"";for(var i=0;i<8;i++)c+='<div class="skc"><div class="skt"></div><div class="skl"></div><div class="skl s"></div></div>';return hk+'<div class="grid" aria-busy="true" aria-label="Loading">'+c+'</div>'}
var S=Object.assign({likes:[],later:[],hist:[],subsC:[],views:{},cm:{},cl:{},pl:[],queue:[],log:[],rs:[],name:"",hue:262,photo:"",bio:"",pnag:0,seen:0,hp:false,ds:false,bm:{},ni:[],goal:0,wt:{},sk:{},aw:1,hap:1},jget(SKEY,{}));
(function(){var D={likes:[],later:[],hist:[],subsC:[],pl:[],queue:[],log:[],rs:[],ni:[],views:{},cm:{},cl:{},bm:{},wt:{},sk:{}};Object.keys(D).forEach(function(k){var a=Array.isArray(D[k]),b=S[k];if(a?!Array.isArray(b):(!b||typeof b!=="object"||Array.isArray(b)))S[k]=D[k]});S.pl=S.pl.filter(function(p){return p&&typeof p==="object"&&Array.isArray(p.items)});["name","photo","bio"].forEach(function(k){if(typeof S[k]!=="string")S[k]=""});if(typeof S.hue!=="number")S.hue=262})();
Object.keys(S.cm).forEach(function(k){(S.cm[k]||[]).forEach(function(c){if(!c.id)c.id=uid();if(!c.r)c.r=[];if(!c.l)c.l=0})});
if(!S.seen&&all().length)S.seen=Date.now();
/* v106: সেভ এখন জমিয়ে একবারে (০.৩ সেকেন্ড পরে) হয় — একসাথে অনেক ক্লিকে বারবার পুরো ডেটা JSON বানিয়ে লিখে মূল থ্রেড আটকায় না; পেজ লুকালে/বন্ধ হলে সঙ্গে সঙ্গে লেখা হয়ে যায় */
var _svT=0,_cvT=0;
var _fullT=0;function _svTry(){localStorage.setItem(KEY,JSON.stringify(store));localStorage.setItem(SKEY,JSON.stringify(S))}
function _svNow(){if(_svT){clearTimeout(_svT);_svT=0}try{_svTry()}catch(e){try{if(S.log&&S.log.length>100)S.log=S.log.slice(-100);try{localStorage.removeItem("cinetorium_cache")}catch(_e){}_svTry()}catch(e2){if(Date.now()-_fullT>30000){_fullT=Date.now();try{toast(LANG==="bn"?"ডিভাইসের স্টোরেজ ভরে গেছে, পরিবর্তন সেভ হয়নি":"Device storage is full — changes were not saved")}catch(_x){}}}}}
function _cvNow(){if(_cvT){clearTimeout(_cvT);_cvT=0}try{localStorage.setItem("cinetorium_cache",JSON.stringify(VIDEOS))}catch(e){}}
function save(){_AL=null;if(!_svT)_svT=setTimeout(_svNow,300)}
function cacheV(){_AL=null;if(!_cvT)_cvT=setTimeout(_cvNow,300)}
function _flushAll(){if(_svT)_svNow();if(_cvT)_cvNow()}
window.addEventListener("pagehide",_flushAll);window.addEventListener("beforeunload",_flushAll);
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")_flushAll()});
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var _AL=null;function allX(){return VIDEOS.map(function(v,i){return Object.assign({seed:1,n:i},v)}).concat(store.map(function(v,i){return Object.assign({n:1e3+i},v)})).filter(function(v){var ad=typeof ADMIN!=="undefined"&&ADMIN;return(!v.hd||ad)&&(!v.pa||v.pa<=Date.now()||ad)})}
var _AM=null;
function all(){if(!_AL){_AL=allX();_AM=null;Promise.resolve().then(function(){_AL=null})}return _AL}
function find(id){var a=all();if(!_AM){_AM=new Map();for(var i=0;i<a.length;i++)if(!_AM.has(a[i].id))_AM.set(a[i].id,a[i])}return _AM.get(id)}
function ids(a){return a.map(find).filter(Boolean)}
function words(s){return String(s).toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(function(w){return w.length>0})}
var V={tab:"home",cat:ALL,term:"",sort:"new",csort:"new"},YT={q:"",order:"relevance",items:[],tok:"",busy:false,err:"",loaded:false,cur:null,list:[],gen:0},cur=null,ctx=null,ADMIN=false,PW="",DEV=false,ck=0,ct=0;
