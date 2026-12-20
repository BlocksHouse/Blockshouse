const hd=document.querySelector("header");let last=scrollY,tick=false;
addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{
const y=Math.max(scrollY,0),d=y-last;
hd.classList.toggle("up",y>12);
last=y;tick=false})},{passive:true});
(function(){var nav=document.querySelector("nav"),links=nav.querySelectorAll("a"),
V={plugins:document.getElementById("plugins-view"),rules:document.getElementById("rules"),waystones:document.getElementById("waystones-view"),discs:document.getElementById("discs-view"),exp:document.getElementById("exp-view"),paintings:document.getElementById("paintings-view"),graves:document.getElementById("graves-view"),clans:document.getElementById("clans-view"),borders:document.getElementById("borders-view"),prefixes:document.getElementById("prefixes-view"),admin:document.getElementById("admin-view")};
function route(){var h=location.hash.slice(1);if(!V[h])h="plugins";
for(var k in V)V[k].hidden=k!==h;nav.hidden=h==="waystones"||h==="discs"||h==="exp"||h==="paintings"||h==="graves"||h==="clans"||h==="borders";
links.forEach(function(x){x.setAttribute("aria-current",x.getAttribute("href")==="#"+h?"true":"false")})}
addEventListener("hashchange",function(){route();scrollTo(0,0)});route()})();
document.querySelectorAll(".ac").forEach(function(b){b.addEventListener("click",function(){
var blk=b.closest(".blk"),o=!blk.classList.contains("open");blk.classList.toggle("open",o);b.setAttribute("aria-expanded",o)})});
document.querySelectorAll(".cp").forEach(function(b){b.addEventListener("click",function(){
var t=b.getAttribute("data-copy"),l=b.querySelector("span");
function done(){b.classList.add("ok");l.textContent="Скопировано";clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove("ok");l.textContent="Копировать"},1600)}
function fb(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}document.body.removeChild(a)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fb)}else fb()})});
(function(){
  // Soft synthesized click sounds (no audio files needed)
  var ctx = null;
  function audio(){
    if(!ctx){
      var C = window.AudioContext || window.webkitAudioContext;
      if(!C) return null;
      ctx = new C();
    }
    if(ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function blip(freq, dur, vol){
    var c = audio(); if(!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 1.5, c.currentTime + dur);
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + dur + 0.03);
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('nav a, .pl, .ac, .back, .own-link');
    if(!t) return;
    if(t.classList.contains('ac')) blip(620, 0.14, 0.06);   // accordion: slightly lower
    else blip(780, 0.12, 0.05);                              // links and plates: brighter
  }, true);
})();
