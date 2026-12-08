// Login page. Demo account: demo@shop.test / Demo@123
const DEMO_USER = { email: 'demo@shop.test', password: 'Demo@123', name: 'Demo User' };

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const email = document.getElementById('login-email');
  const password = document.getElementById('login-password');
  const error = document.getElementById('login-error');
  const toggle = document.getElementById('toggle-password');

  toggle.addEventListener('click', () => {
    const hidden = password.type === 'password';
    password.type = hidden ? 'text' : 'password';
    toggle.textContent = hidden ? 'Hide' : 'Show';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    error.textContent = '';

    if (!Validation.isEmail(email.value)) {
      error.textContent = 'Please enter a valid email address.';
      return;
    }
    if (!Validation.isPassword(password.value)) {
      error.textContent = 'Password must be at least 6 characters.';
      return;
    }
    if (email.value.trim().toLowerCase() !== DEMO_USER.email || password.value !== DEMO_USER.password) {
      error.textContent = 'Invalid email or password.';
      return;
    }

    setUser({ email: DEMO_USER.email, name: DEMO_USER.name });
    const next = new URLSearchParams(window.location.search).get('next');
    window.location.href = next || 'index.html';
  });
});
