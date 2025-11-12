// auth.js — handles login/signup UI and mock persistence
(function(){
  function onReady(fn){
    if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function(){
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toRegister = document.getElementById('toRegister');
    const toLogin = document.getElementById('toLogin');

    function showLogin(){
      tabLogin.classList.add('active'); tabLogin.setAttribute('aria-selected','true');
      tabRegister.classList.remove('active'); tabRegister.setAttribute('aria-selected','false');
      loginForm.hidden = false; registerForm.hidden = true;
    }
    function showRegister(){
      tabRegister.classList.add('active'); tabRegister.setAttribute('aria-selected','true');
      tabLogin.classList.remove('active'); tabLogin.setAttribute('aria-selected','false');
      registerForm.hidden = false; loginForm.hidden = true;
    }

    tabLogin && tabLogin.addEventListener('click', showLogin);
    tabRegister && tabRegister.addEventListener('click', showRegister);
    toRegister && toRegister.addEventListener('click', (e)=>{ e.preventDefault(); showRegister(); });
    toLogin && toLogin.addEventListener('click', (e)=>{ e.preventDefault(); showLogin(); });

    // show/hide password
    document.querySelectorAll('.show-pass').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const input = btn.closest('.input-with-icon').querySelector('input');
        if(!input) return;
        if(input.type === 'password'){ input.type = 'text'; btn.textContent = 'Hide'; }
        else { input.type = 'password'; btn.textContent = 'Show'; }
      });
    });

    // simple storage helpers
    function loadUsers(){
      try{ return JSON.parse(localStorage.getItem('expressrail_users') || '{}'); }catch(e){ return {}; }
    }
    function saveUsers(users){ localStorage.setItem('expressrail_users', JSON.stringify(users)); }

    // validation helper
    function markInvalid(input){ input.classList.add('invalid'); }
    function clearInvalid(input){ input.classList.remove('invalid'); }

    // register submit
    registerForm && registerForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('regName');
      const email = document.getElementById('regEmail');
      const phone = document.getElementById('regPhone');
      const pass = document.getElementById('regPassword');
      const pass2 = document.getElementById('regPassword2');

      [name,email,pass,pass2].forEach(clearInvalid);
      if(!name.value.trim()){ markInvalid(name); name.focus(); return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ markInvalid(email); email.focus(); return; }
      if(pass.value.length < 6){ markInvalid(pass); pass.focus(); return; }
      if(pass.value !== pass2.value){ markInvalid(pass2); pass2.focus(); return; }

      const users = loadUsers();
      if(users[email.value]){ alert('An account with this email already exists. Please login.'); showLogin(); return; }
      users[email.value] = { name: name.value.trim(), email: email.value.trim(), phone: phone.value.trim(), password: pass.value };
      saveUsers(users);
      alert('Account created — please login.');
      showLogin();
      // pre-fill login email
      document.getElementById('loginEmail').value = email.value.trim();
    });

    // login submit
    loginForm && loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      const pass = document.getElementById('loginPassword');
      const remember = document.getElementById('rememberMe');
      [email,pass].forEach(clearInvalid);
      if(!email.value.trim()){ markInvalid(email); email.focus(); return; }
      if(!pass.value){ markInvalid(pass); pass.focus(); return; }
      const users = loadUsers();
      const user = users[email.value.trim()];
      if(!user || user.password !== pass.value){ alert('Invalid credentials'); markInvalid(email); markInvalid(pass); return; }
      // success
      if(remember && remember.checked){ localStorage.setItem('expressrail_session', email.value.trim()); }
      else { sessionStorage.setItem('expressrail_session', email.value.trim()); }
      // redirect to home
      location.href = 'home.html';
    });

    // mock social buttons
    document.getElementById('googleLogin')?.addEventListener('click', ()=>alert('Google login not implemented in demo.'));
    document.getElementById('fbLogin')?.addEventListener('click', ()=>alert('Facebook login not implemented in demo.'));
  });
})();
