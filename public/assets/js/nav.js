(function(){
  function onReady(fn){
    if(document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function(){
    const btn = document.getElementById('menuToggle');
    const nav = document.getElementById('primaryNav');
    const header = document.querySelector('.site-header');

    function updateHeaderHeight(){
      if(!header) return;
      const h = header.offsetHeight || 74;
      document.documentElement.style.setProperty('--header-height', h + 'px');
    }

    let t;
    function debounce(fn, wait){
      clearTimeout(t);
      t = setTimeout(fn, wait);
    }

    updateHeaderHeight();
    window.addEventListener('resize', () => debounce(updateHeaderHeight, 120));

    if(btn && nav){
      btn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        setTimeout(updateHeaderHeight, 120);
      });
    }

    const links = document.querySelectorAll('.nav a');
    if(links.length){
      const path = window.location.pathname.split('/').pop() || 'index.html';
      links.forEach(a => {
        const href = a.getAttribute('href');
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

    document.addEventListener('click', (e)=>{
      if(!nav) return;
      const target = e.target;
      if(target.tagName === 'A' && target.closest('.nav')){
        nav.classList.remove('open');
        const mt = document.getElementById('menuToggle');
        if(mt) mt.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();
