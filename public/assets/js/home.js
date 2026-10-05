(() => {
  const form = document.getElementById('searchForm');
  const results = document.getElementById('results');
  const featuredEl = document.getElementById('featured');
  const clearBtn = document.getElementById('clearBtn');
  const dateInput = document.getElementById('date');

  const today = new Date();
  if(dateInput) dateInput.value = today.toISOString().slice(0, 10);

  form && form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const from = form.from.value.trim();
    const to = form.to.value.trim();
    const date = form.date.value;

    if(!from || !to || !date){
      showEmpty('Please fill all fields to search');
      return;
    }

    renderLoading();

    try {
      const query = new URLSearchParams({ from, to, date });
      const resp = await fetch('/api/trains?' + query.toString());
      if(!resp.ok) throw new Error('no-api');
      const data = await resp.json();
      renderResults(data);
    } catch (err) {
      const sample = sampleTrains(from, to, date);
      renderResults(sample, { note: 'Showing sample results (backend not available)' });
    }
  });

  clearBtn && clearBtn.addEventListener('click', () => {
    if(form){
      form.reset();
      dateInput.value = today.toISOString().slice(0, 10);
    }
    if(results){ results.innerHTML = ''; }
  });

  function renderLoading(){
    if(results){
      results.innerHTML = '<div class="empty">Searching trains…</div>';
    }
  }

  function showEmpty(msg){
    if(results){ results.innerHTML = `<div class="empty">${escapeHtml(msg)}</div>`; }
  }

  function renderResults(list, opts = {}, container = results){
    if(!Array.isArray(list) || list.length === 0){
      if(container){ container.innerHTML = '<div class="empty">No trains found for that route and date.</div>'; }
      return;
    }

    const frag = document.createDocumentFragment();
    if(opts.note){
      const note = document.createElement('p');
      note.className = 'small';
      note.textContent = opts.note;
      frag.appendChild(note);
    }

    list.forEach((train) => {
      const el = document.createElement('article');
      el.className = 'train-card';
      el.innerHTML = `
        <div class="train-left">
          <div class="train-meta">
            <div class="train-name">${escapeHtml(train.name)} <span class="small">(#${escapeHtml(train.number)})</span></div>
            <div class="train-times">${escapeHtml(train.depart)} → ${escapeHtml(train.arrive)} · ${escapeHtml(train.duration)}</div>
            <div class="small">${escapeHtml(train.from)} → ${escapeHtml(train.to)} · ${escapeHtml(train.date)}</div>
          </div>
        </div>
        <div class="train-right">
          <div class="price">${escapeHtml(train.price)}</div>
          <div class="small">${escapeHtml(train.seats)} seats</div>
          <div style="margin-top:8px"><a class="small" href="train-detail.html?train=${encodeURIComponent(train.number)}">Details</a> • <a class="small" href="booking.html?train=${encodeURIComponent(train.number)}&class=sleeper">Book</a></div>
        </div>
      `;
      frag.appendChild(el);
    });

    if(container){
      container.innerHTML = '';
      container.appendChild(frag);
    }
  }

  function escapeHtml(s){
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sampleTrains(from, to, date){
    return [
      { name: 'Coastal Express', number: 'CE-123', from, to, date, depart: '08:15', arrive: '12:20', duration: '4h 5m', price: '$29', seats: 12 },
      { name: 'InterCity Rapid', number: 'IC-442', from, to, date, depart: '11:30', arrive: '15:10', duration: '3h 40m', price: '$35', seats: 5 },
      { name: 'Nightliner', number: 'NL-01', from, to, date, depart: '22:00', arrive: '02:30', duration: '4h 30m', price: '$19', seats: 24 }
    ];
  }

  try {
    const todayStr = today.toISOString().slice(0, 10);
    const featured = sampleTrains('Mumbai', 'Pune', todayStr);
    if(featuredEl) renderResults(featured, { note: 'Popular routes' }, featuredEl);
  } catch (e) {
    // ignore
  }
})();
