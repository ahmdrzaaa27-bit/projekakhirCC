(function(){
// huruf judul jatuh satu per satu
var n=0;
document.querySelectorAll('[data-split]').forEach(function(el){
  var t=el.textContent,w=t.split(' ');el.setAttribute('aria-label',t);el.textContent='';
  w.forEach(function(word,wi){
    var ws=document.createElement('span');ws.className='w';ws.setAttribute('aria-hidden','true');
    word.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.style.setProperty('--i',n++);s.textContent=c;ws.appendChild(s)});
    el.appendChild(ws);if(wi<w.length-1)el.appendChild(document.createTextNode(' '));
  });
});
// muncul saat di-scroll
var sel='main>h2,main>p,.callout,.toc li,.card,tbody tr,ul.plain li,.members li,.panel,.pager,.team h2,.team .lead';
var els=document.querySelectorAll(sel);
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'}):null;
els.forEach(function(el){
  el.classList.add('rv');
  el.style.setProperty('--d',Math.min(5,Array.prototype.indexOf.call(el.parentElement.children,el)));
  io?io.observe(el):el.classList.add('in');
});
// mobil menyetir di jalan sesuai posisi scroll
var road=document.createElement('div');road.className='road';road.setAttribute('aria-hidden','true');road.innerHTML='<span class="car">🚗</span>';document.body.appendChild(road);
function prog(){var m=document.documentElement.scrollHeight-window.innerHeight;road.style.setProperty('--p',m>0?Math.min(1,window.scrollY/m):0)}
addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();
})();
