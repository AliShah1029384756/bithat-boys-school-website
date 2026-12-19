(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Accessible school photo lightbox.
  const galleryButtons = [...document.querySelectorAll('.gallery-image-button')];
  const lightbox = document.getElementById('gallery-lightbox');
  if (galleryButtons.length && lightbox) {
    const image = lightbox.querySelector('.gallery-lightbox-image');
    const caption = lightbox.querySelector('.gallery-lightbox-caption');
    let current = 0;
    let returnFocus = null;
    const show = index => {
      current = (index + galleryButtons.length) % galleryButtons.length;
      const thumb = galleryButtons[current].querySelector('img');
      image.src = thumb.currentSrc || thumb.src;
      image.alt = thumb.alt;
      caption.textContent = 'SCHOOL COLLECTION  ·  ' + String(current + 1).padStart(2,'0') + ' / ' + String(galleryButtons.length).padStart(2,'0');
    };
    const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('lightbox-open'); if (returnFocus) returnFocus.focus(); };
    galleryButtons.forEach((button,index)=>button.addEventListener('click',()=>{returnFocus=button;show(index);lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open');lightbox.querySelector('.gallery-lightbox-close').focus();}));
    lightbox.querySelector('.gallery-lightbox-close').addEventListener('click',close);
    lightbox.querySelector('.gallery-lightbox-prev').addEventListener('click',()=>show(current-1));
    lightbox.querySelector('.gallery-lightbox-next').addEventListener('click',()=>show(current+1));
    lightbox.addEventListener('click',event=>{if(event.target===lightbox)close();});
    document.addEventListener('keydown',event=>{if(!lightbox.classList.contains('open'))return;if(event.key==='Escape'){close();return;}if(event.key==='ArrowLeft'){show(current-1);return;}if(event.key==='ArrowRight'){show(current+1);return;}if(event.key==='Tab'){const focusable=[...lightbox.querySelectorAll('button:not([disabled])')];const first=focusable[0];const last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
  }

})();