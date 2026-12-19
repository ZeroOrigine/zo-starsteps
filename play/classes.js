/* Star Steps website build: Classes (2026-12-19, v33).
   A "Classes" tab opens /classes/: free video-call lessons where an animated AI teacher explains a topic,
   shares a screen, then gives a quiz or a robot-coding level that unlocks the next stage.
   The Today screen gets a "Join a class" card. Nothing in the game's state changes; the classes page keeps
   its own progress in localStorage "ssClasses". */
(function(){
  "use strict";
  var bar=document.getElementById("tabbar"); if(!bar)return;
  var ICON='<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true"><rect x="4" y="9" width="24" height="22" rx="5" fill="#6D3BE8"/><path d="M28 17l8-5v16l-8-5z" fill="#6D3BE8"/><circle cx="16" cy="17" r="4.2" fill="#FFD9B8"/><path d="M8.5 28c1.4-4.3 4.2-6.2 7.5-6.2s6.1 1.9 7.5 6.2" fill="#FFC53D"/><circle cx="31" cy="9" r="3.4" fill="#FF3B4E"/></svg>';
  function prog(){var p={};try{p=JSON.parse(localStorage.getItem("ssClasses")||"{}")||{};}catch(e){}
    var n=0,pr=p.prog||{};Object.keys(pr).forEach(function(k){(pr[k]||[]).forEach(function(v){if(v>0)n++;});});return n;} /* Star class stages and live classes both count */
  var a=document.createElement("a"); a.className="tab tab-classes"; a.href="/classes/?from=play";
  a.innerHTML='<span class="tico" aria-hidden="true">'+ICON+'</span><span>Classes</span>';
  var books=bar.querySelector(".tab-books"), games=bar.querySelector('.tab[data-tab="games"]'), ref=books||games;
  if(ref&&ref.nextSibling)bar.insertBefore(a,ref.nextSibling); else bar.appendChild(a);
  /* the bar scrolls on phones (ux.css v34): fade the edge that has more tabs, keep the current tab in view */
  function edges(){var m=bar.scrollWidth-bar.clientWidth;bar.classList.toggle("more-r",m>2&&bar.scrollLeft<m-2);bar.classList.toggle("more-l",m>2&&bar.scrollLeft>2);}
  function showCur(){var c=bar.querySelector('.tab[aria-current]');if(c&&bar.scrollWidth>bar.clientWidth){var l=c.offsetLeft-(bar.clientWidth-c.offsetWidth)/2;bar.scrollTo({left:Math.max(0,l)});}edges();}
  bar.addEventListener("scroll",edges,{passive:true});addEventListener("resize",edges);
  new MutationObserver(showCur).observe(bar,{subtree:true,attributes:true,attributeFilter:["aria-current"]});
  setTimeout(showCur,300);
  var cont=document.getElementById("contBtn"); if(!cont)return;
  var n=prog(), card=document.createElement("a"); card.className="book-card class-card"; card.setAttribute("data-sec","today"); card.href="/classes/?from=play";
  card.innerHTML='<span class="bc-ico" aria-hidden="true">'+ICON+'</span><span class="bc-txt"><b></b><span></span></span><span class="bc-go" aria-hidden="true">&#8594;</span>';
  card.querySelector("b").textContent=n?"Back to class":"Join a class with an AI teacher";
  card.querySelector(".bc-txt span").textContent=n?n+(n>1?" classes":" class")+" passed. Your teachers are waiting on the call.":"1,008 free classes in 12 subject apps, in 6 languages. Tap one and your AI teacher calls you.";
  var after=document.querySelector(".book-card:not(.nova-card)")||document.getElementById("superCta")||cont;
  after.parentNode.insertBefore(card,after.nextSibling);
})();
