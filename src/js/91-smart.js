/* ===== v126: স্মার্ট ফিচার — সোয়াইপে সিক, "এখনও দেখছেন?", চোখের আরাম মোড ===== */
D("shQr","QR code","QR কোড");D("shQrH","Scan to open this video","স্ক্যান করলেই ভিডিও খুলবে");D("shAt","Start at","শুরু হবে");
D("stillT","Still watching?","এখনও দেখছেন?");D("stillM","Autoplay paused to save your data.","ডেটা বাঁচাতে অটোপ্লে থামানো হয়েছে।");D("stillGo","Keep watching","দেখতে থাকুন");D("stillNo","Stop","বন্ধ");
D("eye0","Eye comfort: off","চোখের আরাম: বন্ধ");D("eye1","Eye comfort: on (warm tint)","চোখের আরাম: চালু (গরম রং)");D("eyeA","Eye comfort: auto (8 PM – 6 AM)","চোখের আরাম: অটো (রাত ৮টা – ভোর ৬টা)");
function smartChain(){PX.chain=(PX.chain||0)+1;if(PX.chain<=4)return true;PX.chain=0;
  dlg('<h3>'+tx("stillT")+'</h3><p class="m">'+tx("stillM")+'</p><div class="fld" style="justify-content:flex-end;margin-top:14px"><button class="pill" data-act="dclose">'+tx("stillNo")+'</button><button class="pill sub" data-act="stillgo">'+tx("stillGo")+'</button></div>');return false}
function eyeMode(){return lsg("cinetorium_eye","0")}
function eyePaint(){var o=$("eye");if(!o)return;var m=eyeMode(),h=new Date().getHours(),on=m==="1"||(m==="a"&&(h>=20||h<6));o.classList.toggle("on",on);var b=$("vec");if(b)b.classList.toggle("on",m!=="0")}
function eyeCycle(){var m=eyeMode(),n=m==="0"?"1":m==="1"?"a":"0";lss("cinetorium_eye",n);eyePaint();toast(tx(n==="0"?"eye0":n==="1"?"eye1":"eyeA"))}
function smartInit(){
  if(smartInit.d||!$("pl")||!pv)return;smartInit.d=1;var pl=$("pl");
  document.addEventListener("pointerdown",function(e){if(PX&&e.isTrusted)PX.chain=0},{passive:true});
  document.addEventListener("keydown",function(e){if(PX&&e.isTrusted)PX.chain=0},{passive:true});
  var eo=document.createElement("div");eo.id="eye";pl.appendChild(eo);
  var vm=$("vmore"),eb=document.createElement("button");eb.id="vec";eb.type="button";eb.title="Eye comfort (E)";eb.setAttribute("aria-label","Eye comfort");eb.innerHTML="&#127769;";eb.onclick=eyeCycle;
  if(vm&&vm.parentNode)vm.parentNode.insertBefore(eb,vm);
  eyePaint();setInterval(eyePaint,60000);
  document.addEventListener("keydown",function(e){if(e.key!=="e"&&e.key!=="E")return;if(!pl.classList.contains("nv")||$("watch").hidden||$("watch").classList.contains("mini")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||"")||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();eyeCycle()});
  var hs=document.createElement("div");hs.id="hseek";pl.appendChild(hs);
  var sx=0,sy=0,t0=0,on=false,base=0,tg=0,fid=0;
  pv.addEventListener("touchstart",function(e){on=false;if(e.touches.length!==1||$("watch").classList.contains("mini")||!pv.duration){fid=-1;return}fid=0;var t=e.touches[0];sx=t.clientX;sy=t.clientY;t0=Date.now();base=pv.currentTime},{passive:true});
  pv.addEventListener("touchmove",function(e){if(fid!==0||e.touches.length!==1)return;var t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(!on){if(Date.now()-t0>450||sx<26||Math.abs(dx)<24||Math.abs(dx)<Math.abs(dy)*2)return;on=true}
    var w=Math.max(200,pv.getBoundingClientRect().width),du=pv.duration;tg=Math.max(0,Math.min(du,base+dx/w*Math.min(120,du)));
    var d=Math.round(tg-base);hs.textContent=(d<0?"\u23EA ":"\u23E9 ")+(d>0?"+":"")+d+"s \u00B7 "+fmtT(tg);hs.classList.add("on")},{passive:true});
  function fin(){if(on&&pv.duration){pv.currentTime=tg}on=false;fid=-1;hs.classList.remove("on")}
  pv.addEventListener("touchend",fin);pv.addEventListener("touchcancel",function(){on=false;fid=-1;hs.classList.remove("on")});
}
