(() => {
  document.documentElement.classList.add('js');
  const progress=document.getElementById('progress');
  const nav=document.getElementById('nav');
  const toggle=document.getElementById('menuToggle');
  const year=document.getElementById('year');
  if(year) year.textContent=String(new Date().getFullYear());
  const updateProgress=()=>{
    if(!progress) return;
    const range=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width=Math.min(100,Math.max(0,range>0?(window.scrollY/range)*100:0))+'%';
  };
  updateProgress();
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress,{passive:true});
  const closeMenu=()=>{
    if(!nav||!toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  };
  if(nav&&toggle){
    toggle.addEventListener('click',()=>{
      const open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
    document.addEventListener('click',event=>{
      if(nav.classList.contains('open')&&!nav.contains(event.target)&&!toggle.contains(event.target))closeMenu();
    });
  }
  const revealItems=document.querySelectorAll('.research-card,.cap-item,.experience-row,.manuscript-row');
  if('IntersectionObserver'in window&&revealItems.length){
    const observer=new IntersectionObserver((entries,active)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('in-view');active.unobserve(entry.target);}
      });
    },{threshold:.1});
    revealItems.forEach(item=>{item.classList.add('reveal');observer.observe(item);});
  }
})();