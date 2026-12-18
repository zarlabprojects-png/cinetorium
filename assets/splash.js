(function(){var s=document.getElementById("splash"),show=false;try{show=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true||!sessionStorage.getItem("ct_splash");sessionStorage.setItem("ct_splash","1")}catch(e){}
if(!show){s.remove();return}setTimeout(function(){s.classList.add("out");setTimeout(function(){s.remove()},700)},1300)})();
