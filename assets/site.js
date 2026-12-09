/* Noor Academy main site: small helpers for the static copy (menus, open/close sections, filters, videos) */
(function(){
  var app=document.getElementById('app');
  // desktop dropdown menus
  document.querySelectorAll('.nx-dd').forEach(function(dd){
    dd.addEventListener('mouseenter',function(){dd.classList.add('nx-open')});
    dd.addEventListener('mouseleave',function(){dd.classList.remove('nx-open')});
    dd.querySelector('button').addEventListener('click',function(e){e.preventDefault();var o=dd.classList.contains('nx-open');document.querySelectorAll('.nx-dd').forEach(function(x){x.classList.remove('nx-open')});if(!o)dd.classList.add('nx-open')});
  });
  document.addEventListener('click',function(e){if(!e.target.closest('.nx-dd'))document.querySelectorAll('.nx-dd.nx-open').forEach(function(x){x.classList.remove('nx-open')})});
  // mobile menu
  var mb=document.querySelector('[aria-label="Open menu"]'),mm=document.getElementById('nx-mobile');
  if(mb&&mm)mb.addEventListener('click',function(){var o=mm.classList.toggle('nx-open');mb.setAttribute('aria-expanded',o?'true':'false')});
  // video cards: play the YouTube video in place
  app.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    var card=b,img=null;
    while(card&&card!==app){var imgs=card.querySelectorAll('img[src*="img.youtube.com/vi/"]');if(imgs.length===1){img=imgs[0];break}if(imgs.length>1)break;card=card.parentElement}
    if(!img)return;
    var id=(img.getAttribute('src').match(/\/vi\/([^/]+)\//)||[])[1];if(!id)return;
    e.stopImmediatePropagation();
    var box=img.parentElement;
    box.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0" title="'+(img.alt||'Video').replace(/"/g,'&quot;')+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>';
  },true);
  // video page filters (All / Tajwid Al-Musawwir / Noorania / ...)
  var fb=[].slice.call(document.querySelectorAll('button[data-nxf]'));
  if(fb.length){
    var on=fb[0].className,off=fb[1].className;
    fb.forEach(function(b){b.addEventListener('click',function(){
      fb.forEach(function(x){x.className=x===b?on:off});
      var all=b===fb[0],cat=b.textContent.trim(),n=0;
      document.querySelectorAll('[data-nxcat]').forEach(function(c){var ok=all||c.getAttribute('data-nxcat')===cat;c.style.display=ok?'':'none';if(ok)n++});
      var cnt=document.getElementById('nx-count');if(cnt)cnt.innerHTML='Showing <span class="font-semibold text-[#1e3a5f]">'+n+'</span> videos'+(all?'':' in '+cat);
    })});
  }
  // "Mark complete" buttons: remembered on this device
  var MK='noor-site-done:'+location.pathname;
  var done={};try{done=JSON.parse(localStorage.getItem(MK)||'{}')}catch(e){}
  function marks(){[].forEach.call(app.querySelectorAll('button[aria-label="Mark complete"],button[aria-label="Mark incomplete"]'),function(b,i){b.setAttribute('data-nxm',i);b.classList.toggle('nx-done',!!done[i]);b.setAttribute('aria-label',done[i]?'Mark incomplete':'Mark complete')})}
  marks();
  app.addEventListener('click',function(e){
    var b=e.target.closest('button[data-nxm]');if(b){e.stopImmediatePropagation();var i=b.getAttribute('data-nxm');if(done[i])delete done[i];else done[i]=1;try{localStorage.setItem(MK,JSON.stringify(done))}catch(x){}marks();return}
    // letter tiles: tap to highlight
    var t=e.target.closest('button');
    if(t&&!t.closest('header')&&/^[\s؀-ۿً-ْـ]+$/.test((t.querySelector('span')||t).textContent)&&/[؀-ۿ]/.test(t.textContent)&&t.textContent.trim().length<40){e.stopImmediatePropagation();t.classList.toggle('nx-hl')}
  },true);
  // saved open/closed states of the page's interactive parts
  var sEl=document.getElementById('nx-states');if(!sEl)return;
  var S=JSON.parse(sEl.textContent),base={},cur={};
  function at(p){var el=app;for(var i=0;i<p.length;i++){if(!el||!el.children[p[i]])return null;el=el.children[p[i]]}return el}
  S.forEach(function(s){if(!s)return;var k=s.p.join('.'),el=at(s.p);if(el&&!(k in base)){base[k]=el.innerHTML;cur[k]=-1}});
  app.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||b.closest('header'))return;
    var i=b.getAttribute('data-nx');
    if(i===null){ // a button that only exists in an opened state (e.g. "collapse"): close that part
      for(var k in cur){if(cur[k]>=0){var el=at(k.split('.').map(Number));if(el&&el.contains(b)){el.innerHTML=base[k];cur[k]=-1;marks();return}}}return}
    var s=S[+i];if(!s)return;var k=s.p.join('.'),el=at(s.p);if(!el)return;
    if(cur[k]===+i){el.innerHTML=base[k];cur[k]=-1}else{el.innerHTML=s.h;cur[k]=+i}marks();
  });
})();
