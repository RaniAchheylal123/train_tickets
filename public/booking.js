// booking.js - simple client-side booking flow (mock)
(function(){
  const MAX_SELECTION = 6;
  const SEAT_PRICE = 600; // per seat, for example

  function qs(sel){ return document.querySelector(sel); }
  function qsa(sel){ return Array.from(document.querySelectorAll(sel)); }

  // generate sample seat map (4 rows x 6 cols => 24 seats)
  function generateSeats(){
    const rows = ['A','B','C','D'];
    const cols = 6;
    const seats = [];
    rows.forEach(r=>{
      for(let c=1;c<=cols;c++) seats.push({ id: r+c, status: Math.random() < 0.12 ? 'booked' : 'available' });
    });
    return seats;
  }

  function renderSeatMap(seats){
    const map = qs('#seatMap');
    map.innerHTML = '';
    seats.forEach(s=>{
      const div = document.createElement('button');
      div.type = 'button';
      div.className = 'seat ' + s.status;
      div.dataset.seatid = s.id;
      div.innerHTML = `<span class="label">Seat</span><span class="number">${s.id}</span>`;
      if(s.status === 'booked') div.disabled = true;
      div.addEventListener('click', ()=> toggleSeatSelection(s.id));
      map.appendChild(div);
    });
  }

  let seats = generateSeats();
  let selected = [];

  function toggleSeatSelection(id){
    if(selected.includes(id)){
      selected = selected.filter(x=>x!==id);
    } else {
      if(selected.length >= MAX_SELECTION){ alert('You can select up to ' + MAX_SELECTION + ' seats.'); return; }
      selected.push(id);
    }
    updateUI();
  }

  function updateUI(){
    // update seat buttons
    qsa('.seat').forEach(b=>{
      const id = b.dataset.seatid;
      b.classList.toggle('selected', selected.includes(id));
    });
    // summary
    const total = selected.length * SEAT_PRICE;
    qs('#seatSummary').textContent = `Selected Seats: ${selected.length?selected.join(', '):'—'} | Total Fare: ₹${total}`;

    // passengers area
    const pwrap = qs('#passengers');
    pwrap.innerHTML = '';
    if(selected.length===0){
      pwrap.innerHTML = '<div class="muted small">Select seats to add passenger forms automatically.</div>';
    } else {
      selected.forEach((seat,i)=>{
        const div = document.createElement('div'); div.className='passenger';
        div.innerHTML = `
          <div style="font-weight:700;margin-bottom:8px">Passenger ${i+1} — Seat ${seat}</div>
          <div class="row"><label>Full name<input name="p_name_${i}" required></label></div>
          <div class="row"><label>Age<input name="p_age_${i}" type="number" min="0" required></label></div>
          <div class="row"><label>Gender<select name="p_gender_${i}"><option>Male</option><option>Female</option><option>Other</option></select></label></div>
          <div class="row"><label>ID Type<select name="p_idtype_${i}"><option>Aadhaar</option><option>PAN</option><option>Passport</option></select></label></div>
          <div class="row"><label>ID Number<input name="p_idno_${i}" required></label></div>
          <div class="row"><label>Phone<input name="p_phone_${i}" required></label></div>
          <div class="row"><label>Email<input name="p_email_${i}" type="email" required></label></div>
        `;
        pwrap.appendChild(div);
      });
    }

    // enable proceed if seats selected
    qs('#toConfirm').disabled = selected.length===0;

    // update confirm list
    renderConfirm();
  }

  function renderConfirm(){
    const list = qs('#confirmList'); list.innerHTML='';
    if(selected.length===0){ list.innerHTML='<div class="muted small">No seats selected.</div>'; qs('#confirmBooking').disabled=true; return; }
    let total = 0;
    selected.forEach((seat,i)=>{
      const row = document.createElement('div'); row.className='confirm-row';
      const left = document.createElement('div'); left.textContent = `Seat ${seat}`;
      const right = document.createElement('div'); right.textContent = `₹${SEAT_PRICE}`;
      row.appendChild(left); row.appendChild(right);
      list.appendChild(row);
      total += SEAT_PRICE;
    });
    const totRow = document.createElement('div'); totRow.className='confirm-row'; totRow.innerHTML = `<strong>Total</strong><strong>₹${total}</strong>`;
    list.appendChild(totRow);
    qs('#confirmBooking').disabled = false;
  }

  function clearSelection(){ selected=[]; updateUI(); }

  function gatherPassengerData(){
    const forms = qsa('.passenger');
    const passengers = [];
    for(let i=0;i<forms.length;i++){
      const f = forms[i];
      const get = name=> f.querySelector(`[name="${name}_${i}"]`)?.value || '';
      const name = f.querySelector(`[name="p_name_${i}"]`).value.trim();
      const email = f.querySelector(`[name="p_email_${i}"]`).value.trim();
      if(!name || !email || !f.querySelector(`[name="p_idno_${i}"]`).value.trim()){
        alert('Please fill required passenger details.'); return null;
      }
      passengers.push({
        name,
        age: f.querySelector(`[name="p_age_${i}"]`).value,
        gender: f.querySelector(`[name="p_gender_${i}"]`).value,
        idType: f.querySelector(`[name="p_idtype_${i}"]`).value,
        idNo: f.querySelector(`[name="p_idno_${i}"]`).value,
        phone: f.querySelector(`[name="p_phone_${i}"]`).value,
        email,
        seat: selected[i]
      });
    }
    return passengers;
  }

  function confirmBooking(){
    const passengers = gatherPassengerData();
    if(!passengers) return;
    // mock confirm: save to localStorage as last booking
    const booking = { train: 'Coastal Express (CE-123)', date: new Date().toISOString().slice(0,10), passengers, total: selected.length*SEAT_PRICE };
    localStorage.setItem('expressrail_last_booking', JSON.stringify(booking));
    // show success
    alert('🎉 Booking Confirmed! Your ticket details have been saved (mock) and a confirmation was sent to your email.');
    // reset
    selected = [];
    updateUI();
  }

  // wire events
  document.addEventListener('DOMContentLoaded', ()=>{
    seats = generateSeats();
    renderSeatMap(seats);
    updateUI();

    qs('#clearSeats').addEventListener('click', clearSelection);
    qs('#toConfirm').addEventListener('click', ()=>{
      // scroll to confirm section
      qs('#confirmList').scrollIntoView({behavior:'smooth', block:'center'});
    });
    qs('#confirmBooking').addEventListener('click', confirmBooking);
    qs('#cancelBooking').addEventListener('click', ()=>{ if(confirm('Cancel booking?')){ selected=[]; updateUI(); } });
  });

})();
