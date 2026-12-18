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
      }
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Demo-only portal: every record is fictional, never an official student record.
  const resultForm = document.getElementById('result-search');
  const resultRows = document.getElementById('result-rows');
  const resultCount = document.getElementById('record-count');
  if (resultForm && resultRows) {
    let sampleRecords = [];
    const renderResults = records => {
      resultRows.innerHTML = '';
      if (!records.length) {
        resultRows.innerHTML = '<tr><td class="result-empty" colspan="6">No matching demo record found. Try another name, roll number or class.</td></tr>';
      } else {
        records.forEach(record => {
          const tr = document.createElement('tr');
          [record.rollNo,record.name,record.className,record.exam,record.marks+' / '+record.total,record.grade].forEach((value,index) => {
            const td = document.createElement('td');
            if(index===5){const chip=document.createElement('span');chip.className='grade-chip';chip.textContent=value;td.appendChild(chip);}
            else td.textContent=value;
            tr.appendChild(td);
          });
          resultRows.appendChild(tr);
        });
      }
      if(resultCount) resultCount.textContent=records.length+' SAMPLE RECORD'+(records.length===1?'':'S');
    };
    fetch('data/results.json').then(response=>{if(!response.ok)throw new Error('Unavailable');return response.json();})
      .then(data=>{sampleRecords=Array.isArray(data.records)?data.records:[];renderResults(sampleRecords);})
      .catch(()=>{resultRows.innerHTML='<tr><td class="result-empty" colspan="6">Demo records could not be loaded right now.</td></tr>';if(resultCount)resultCount.textContent='PREVIEW UNAVAILABLE';});
    resultForm.addEventListener('submit',event=>{
      event.preventDefault();
      const query=(document.getElementById('result-query').value||'').trim().toLowerCase();
      const className=document.getElementById('result-class').value;
      renderResults(sampleRecords.filter(record=>(!query||record.name.toLowerCase().includes(query)||record.rollNo.toLowerCase().includes(query))&&(!className||record.className===className)));
    });
  }

  // Accessible school photo lightbox.
  const galleryButtons = [...document.querySelectorAll('.gallery-image-button')];
  const lightbox = document.getElementById('gallery-lightbox');
  if (galleryButtons.length && lightbox) {
    const image = lightbox.querySelector('.gallery-lightbox-image');
    const caption = lightbox.querySelector('.gallery-lightbox-caption');
    let current = 0;
    const show = index => {
      current = (index + galleryButtons.length) % galleryButtons.length;
      const thumb = galleryButtons[current].querySelector('img');
      image.src = thumb.currentSrc || thumb.src;
      image.alt = thumb.alt;
      caption.textContent = 'SCHOOL COLLECTION  ·  ' + String(current + 1).padStart(2,'0') + ' / ' + String(galleryButtons.length).padStart(2,'0');
    };
    const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('lightbox-open'); };
    galleryButtons.forEach((button,index)=>button.addEventListener('click',()=>{show(index);lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open');lightbox.querySelector('.gallery-lightbox-close').focus();}));
    lightbox.querySelector('.gallery-lightbox-close').addEventListener('click',close);
    lightbox.querySelector('.gallery-lightbox-prev').addEventListener('click',()=>show(current-1));
    lightbox.querySelector('.gallery-lightbox-next').addEventListener('click',()=>show(current+1));
    lightbox.addEventListener('click',event=>{if(event.target===lightbox)close();});
    document.addEventListener('keydown',event=>{if(!lightbox.classList.contains('open'))return;if(event.key==='Escape')close();if(event.key==='ArrowLeft')show(current-1);if(event.key==='ArrowRight')show(current+1);});
  }

})();