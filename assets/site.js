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

  var items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in');});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('in'); io.unobserve(en.target);} });
  },{rootMargin:'0px 0px -8% 0px',threshold:.12});
  items.forEach(function(el){io.observe(el);});
})();
