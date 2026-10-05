(function(){
  const MAX_SELECTION = 6;
  const SEAT_PRICE = 600;

  function qs(sel){ return document.querySelector(sel); }
  function qsa(sel){ return Array.from(document.querySelectorAll(sel)); }

  function generateSeats(){
    const rows = ['A', 'B', 'C', 'D'];
    const seats = [];
    rows.forEach((row) => {
      for(let c = 1; c <= 6; c++) {
        seats.push({ id: row + c, status: Math.random() < 0.12 ? 'booked' : 'available' });
      }
    });
    return seats;
  }

  function renderSeatMap(seats){
    const map = qs('#seatMap');
    if(!map) return;
    map.innerHTML = '';

    seats.forEach((seat) => {
      const div = document.createElement('button');
      div.type = 'button';
      div.className = 'seat ' + seat.status;
      div.dataset.seatid = seat.id;
      div.innerHTML = '<span class="label">Seat</span><span class="number">' + seat.id + '</span>';
      if(seat.status === 'booked') div.disabled = true;
      div.addEventListener('click', () => toggleSeatSelection(seat.id));
      map.appendChild(div);
    });
  }

  let seats = generateSeats();
  let selected = [];

  function toggleSeatSelection(id){
    if(selected.includes(id)){
      selected = selected.filter((x) => x !== id);
    } else {
      if(selected.length >= MAX_SELECTION){
        alert('You can select up to ' + MAX_SELECTION + ' seats.');
        return;
      }
      selected.push(id);
    }
    updateUI();
  }

  function updateUI(){
    qsa('.seat').forEach((button) => {
      const id = button.dataset.seatid;
      button.classList.toggle('selected', selected.includes(id));
    });

    const total = selected.length * SEAT_PRICE;
    const summary = qs('#seatSummary');
    if(summary) summary.textContent = `Selected Seats: ${selected.length ? selected.join(', ') : '—'} | Total Fare: ₹${total}`;

    const wrapper = qs('#passengers');
    if(!wrapper) return;

    wrapper.innerHTML = '';
    if(selected.length === 0){
      wrapper.innerHTML = '<div class="muted small">Select seats to add passenger forms automatically.</div>';
    } else {
      selected.forEach((seat, i) => {
        const card = document.createElement('div');
        card.className = 'passenger';
        card.innerHTML = `
          <div style="font-weight:700; margin-bottom:8px;">Passenger ${i + 1} — Seat ${seat}</div>
          <div class="row"><label>Full name<input name="p_name_${i}" required></label></div>
          <div class="row"><label>Age<input name="p_age_${i}" type="number" min="0" required></label></div>
          <div class="row"><label>Gender<select name="p_gender_${i}"><option>Male</option><option>Female</option><option>Other</option></select></label></div>
          <div class="row"><label>ID Type<select name="p_idtype_${i}"><option>Aadhaar</option><option>PAN</option><option>Passport</option></select></label></div>
          <div class="row"><label>ID Number<input name="p_idno_${i}" required></label></div>
          <div class="row"><label>Phone<input name="p_phone_${i}" required></label></div>
          <div class="row"><label>Email<input name="p_email_${i}" type="email" required></label></div>
        `;
        wrapper.appendChild(card);
      });
    }

    const proceed = qs('#toConfirm');
    if(proceed) proceed.disabled = selected.length === 0;

    renderConfirm();
  }

  function renderConfirm(){
    const list = qs('#confirmList');
    const confirmButton = qs('#confirmBooking');
    if(!list || !confirmButton) return;

    list.innerHTML = '';
    if(selected.length === 0){
      list.innerHTML = '<div class="muted small">No seats selected.</div>';
      confirmButton.disabled = true;
      return;
    }

    let total = 0;
    selected.forEach((seat) => {
      const row = document.createElement('div');
      row.className = 'confirm-row';
      row.innerHTML = `<span>Seat ${seat}</span><strong>₹${SEAT_PRICE}</strong>`;
      list.appendChild(row);
      total += SEAT_PRICE;
    });

    const totalRow = document.createElement('div');
    totalRow.className = 'confirm-row';
    totalRow.innerHTML = '<strong>Total</strong><strong>₹' + total + '</strong>';
    list.appendChild(totalRow);
    confirmButton.disabled = false;
  }

  function clearSelection(){
    selected = [];
    updateUI();
  }

  function gatherPassengerData(){
    const forms = qsa('.passenger');
    const passengers = [];

    for(let i = 0; i < forms.length; i++){
      const form = forms[i];
      const get = (name) => form.querySelector(`[name="${name}_${i}"]`)?.value || '';
      const name = get('p_name');
      const email = get('p_email');
      if(!name || !email || !get('p_idno')){
        alert('Please fill required passenger details.');
        return null;
      }

      passengers.push({
        name,
        age: get('p_age'),
        gender: get('p_gender'),
        idType: get('p_idtype'),
        idNo: get('p_idno'),
        phone: get('p_phone'),
        email,
        seat: selected[i]
      });
    }

    return passengers;
  }

  function confirmBooking(){
    const passengers = gatherPassengerData();
    if(!passengers) return;

    const booking = {
      train: 'Coastal Express (CE-123)',
      date: new Date().toISOString().slice(0, 10),
      passengers,
      total: selected.length * SEAT_PRICE
    };

    localStorage.setItem('expressrail_last_booking', JSON.stringify(booking));
    alert('🎉 Booking Confirmed! Your ticket details have been saved (mock) and a confirmation was sent to your email.');
    selected = [];
    updateUI();
  }

  document.addEventListener('DOMContentLoaded', () => {
    seats = generateSeats();
    renderSeatMap(seats);
    updateUI();

    const clearBtn = qs('#clearSeats');
    const proceedBtn = qs('#toConfirm');
    const confirmBtn = qs('#confirmBooking');
    const cancelBtn = qs('#cancelBooking');

    clearBtn && clearBtn.addEventListener('click', clearSelection);
    proceedBtn && proceedBtn.addEventListener('click', () => {
      const list = qs('#confirmList');
      list && list.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    confirmBtn && confirmBtn.addEventListener('click', confirmBooking);
    cancelBtn && cancelBtn.addEventListener('click', () => {
      if(confirm('Cancel booking?')) {
        selected = [];
        updateUI();
      }
    });
  });
})();
