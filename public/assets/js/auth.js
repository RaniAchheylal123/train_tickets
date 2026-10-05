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
      tabLogin && tabLogin.classList.add('active');
      tabLogin && tabLogin.setAttribute('aria-selected', 'true');
      tabRegister && tabRegister.classList.remove('active');
      tabRegister && tabRegister.setAttribute('aria-selected', 'false');
      if(loginForm) loginForm.hidden = false;
      if(registerForm) registerForm.hidden = true;
    }

    function showRegister(){
      tabRegister && tabRegister.classList.add('active');
      tabRegister && tabRegister.setAttribute('aria-selected', 'true');
      tabLogin && tabLogin.classList.remove('active');
      tabLogin && tabLogin.setAttribute('aria-selected', 'false');
      if(registerForm) registerForm.hidden = false;
      if(loginForm) loginForm.hidden = true;
    }

    tabLogin && tabLogin.addEventListener('click', showLogin);
    tabRegister && tabRegister.addEventListener('click', showRegister);
    toRegister && toRegister.addEventListener('click', (e)=>{ e.preventDefault(); showRegister(); });
    toLogin && toLogin.addEventListener('click', (e)=>{ e.preventDefault(); showLogin(); });

    document.querySelectorAll('.show-pass').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.closest('.input-with-icon')?.querySelector('input');
        if(!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
        btn.textContent = input.type === 'password' ? 'Show' : 'Hide';
      });
    });

    function loadUsers(){
      try { return JSON.parse(localStorage.getItem('expressrail_users') || '{}'); } catch (e) { return {}; }
    }

    function saveUsers(users){
      localStorage.setItem('expressrail_users', JSON.stringify(users));
    }

    function markInvalid(input){ input.classList.add('invalid'); }
    function clearInvalid(input){ input.classList.remove('invalid'); }

    registerForm && registerForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('regName');
      const email = document.getElementById('regEmail');
      const phone = document.getElementById('regPhone');
      const pass = document.getElementById('regPassword');
      const pass2 = document.getElementById('regPassword2');

      [name, email, pass, pass2].forEach(input => input && clearInvalid(input));
      if(!name || !name.value.trim()){ markInvalid(name); name.focus(); return; }
      if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ markInvalid(email); email.focus(); return; }
      if(!pass || pass.value.length < 6){ markInvalid(pass); pass.focus(); return; }
      if(!pass2 || pass.value !== pass2.value){ markInvalid(pass2); pass2.focus(); return; }

      const users = loadUsers();
      if(users[email.value]){
        alert('An account with this email already exists. Please login.');
        showLogin();
        return;
      }

      users[email.value] = {
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone ? phone.value.trim() : '',
        password: pass.value
      };

      saveUsers(users);
      alert('Account created — please login.');
      showLogin();
      const loginEmail = document.getElementById('loginEmail');
      if(loginEmail) loginEmail.value = email.value.trim();
    });

    loginForm && loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      const pass = document.getElementById('loginPassword');
      const remember = document.getElementById('rememberMe');
      [email, pass].forEach(input => input && clearInvalid(input));

      if(!email || !email.value.trim()){ markInvalid(email); email.focus(); return; }
      if(!pass || !pass.value){ markInvalid(pass); pass.focus(); return; }

      const users = loadUsers();
      const user = users[email.value.trim()];
      if(!user || user.password !== pass.value){
        alert('Invalid credentials');
        markInvalid(email);
        markInvalid(pass);
        return;
      }

      if(remember && remember.checked){
        localStorage.setItem('expressrail_session', email.value.trim());
      } else {
        sessionStorage.setItem('expressrail_session', email.value.trim());
      }

      location.href = 'home.html';
    });

    document.getElementById('googleLogin')?.addEventListener('click', () => alert('Google login not implemented in demo.'));
    document.getElementById('fbLogin')?.addEventListener('click', () => alert('Facebook login not implemented in demo.'));
  });
})();
