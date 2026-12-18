(function(){var l="en";try{l=localStorage.getItem("cinetorium_lang")||"en"}catch(e){}
function set(x){document.documentElement.lang=x;document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l===x)});document.title=(x==="bn"?"গোপনীয়তা নীতি":"Privacy Policy")+" · Cinetorium"}
document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){set(b.dataset.l)}});set(l==="bn"?"bn":"en")})();
