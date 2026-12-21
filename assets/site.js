(function(){
  var root=document.documentElement, btn=document.getElementById('themeBtn'), meta=document.getElementById('theme-color-meta');
  var saved=null;
  try{saved=localStorage.getItem('theme');}catch(e){}
  if(saved){root.setAttribute('data-theme',saved);}
  function syncMeta(){meta.setAttribute('content', root.getAttribute('data-theme')==='light' ? '#f7f9fc' : '#0a192f');}
  syncMeta();
  btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next); syncMeta();
    try{localStorage.setItem('theme',next);}catch(e){}
  });

  var nav=document.querySelector('nav'), navToggle=document.getElementById('navToggle'), navMenu=document.getElementById('navMenu');
  if(nav&&navToggle&&navMenu){
    var setOpen=function(open){
      nav.classList.toggle('open',open);
      navToggle.setAttribute('aria-expanded',open?'true':'false');
    };
    navToggle.addEventListener('click',function(e){ e.stopPropagation(); setOpen(!nav.classList.contains('open')); });
    navMenu.addEventListener('click',function(e){ if(e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') setOpen(false); });
    document.addEventListener('click',function(e){ if(nav.classList.contains('open')&&!nav.contains(e.target)) setOpen(false); });
  }

  var items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in');});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('in'); io.unobserve(en.target);} });
  },{rootMargin:'0px 0px -8% 0px',threshold:.12});
  items.forEach(function(el){io.observe(el);});
})();
