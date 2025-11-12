// Shared navigation helper: mobile toggle + active link highlighting
(function(){
  function onReady(fn){
    if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function(){
    const btn = document.getElementById('menuToggle');
    const nav = document.getElementById('primaryNav');
    const header = document.querySelector('.site-header');

    // update header height CSS variable so pages can reserve correct top padding
    function updateHeaderHeight(){
      if(!header) return;
      const h = header.offsetHeight || 72;
      document.documentElement.style.setProperty('--header-height', h + 'px');
      // also set body padding-top as a robust fallback so content is always pushed below the header
      try{ document.body.style.paddingTop = h + 'px'; }catch(e){}
    }

    // debounce helper
    let _rt; function debounce(fn, wait){ clearTimeout(_rt); _rt = setTimeout(fn, wait); }
    // initial set and on resize
    updateHeaderHeight();
    window.addEventListener('resize', ()=> debounce(updateHeaderHeight, 120));

    if(btn && nav){
      btn.addEventListener('click', ()=>{
        const open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        // update header height shortly after toggle to account for possible layout change
        setTimeout(updateHeaderHeight, 120);
      });
    }

    // Active link highlighting
    const links = document.querySelectorAll('.nav a');
    if(links.length){
      const path = window.location.pathname.split('/').pop() || 'index.html';
      links.forEach(a => {
        const href = a.getAttribute('href');
        // mark active when filename matches; also treat train-detail/train-details equivalently
        if(href){
          const hfile = href.split('/').pop();
          if(hfile === path || (hfile.startsWith('train') && path.startsWith('train'))){
            a.classList.add('active');
          } else {
            a.classList.remove('active');
          }
        }
      });
    }

    // Close mobile nav when clicking a link
    document.addEventListener('click', (e)=>{
      if(!nav) return;
      const target = e.target;
      if(target.tagName === 'A' && target.closest('.nav')){
        nav.classList.remove('open');
        const mt = document.getElementById('menuToggle');
        if(mt) mt.setAttribute('aria-expanded','false');
      }
    });
  });
})();
