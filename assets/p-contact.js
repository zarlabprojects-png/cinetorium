(function(){var l="en";try{l=localStorage.getItem("cinetorium_lang")||"en"}catch(e){}
function set(x){document.documentElement.lang=x;document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l===x)});document.title=(x==="bn"?"যোগাযোগ":"Contact")+" · Cinetorium"}
document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){set(b.dataset.l)}});set(l==="bn"?"bn":"en")})();
var EMAIL=(window.CT_CONFIG&&window.CT_CONFIG.email)||"";
if(EMAIL){var a=document.getElementById("ea");a.textContent=EMAIL;a.href="mailto:"+EMAIL;document.getElementById("em").hidden=false;document.getElementById("noem").hidden=true}
