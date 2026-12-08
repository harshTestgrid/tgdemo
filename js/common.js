// Shared by every page: header, navigation, footer, login state and the cart.
// A change here affects the whole site.

const STORAGE_USER = 'demo_shop_user';
const STORAGE_CART = 'demo_shop_cart';
const TAX_RATE = 0.08;

// ---------- login state ----------
function getUser() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USER)); } catch (e) { return null; }
}

function setUser(user) {
  localStorage.setItem(STORAGE_USER, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(STORAGE_USER);
  window.location.href = 'index.html';
}

// Sends a guest to the login page and brings them back afterwards.
function requireLogin() {
  if (!getUser()) {
    const next = encodeURIComponent(window.location.pathname.split('/').pop());
    window.location.href = 'login.html?next=' + next;
    return false;
  }
  return true;
}

// ---------- cart ----------
function getCart() {
  try { return JSON.parse(localStorage.getItem(STORAGE_CART)) || []; } catch (e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const cart = getCart();
  const line = cart.find((l) => l.id === productId);
  if (line) line.qty += 1; else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
  showToast('Added to cart');
}

function cartCount() {
  return getCart().reduce((n, l) => n + l.qty, 0);
}

function cartTotals() {
  const subtotal = getCart().reduce((sum, l) => {
    const p = findProduct(l.id);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
  const tax = subtotal * TAX_RATE;
  return { subtotal, tax, total: subtotal + tax };
}

function money(n) {
  return '$' + n.toFixed(2);
}

// ---------- layout ----------
function renderHeader() {
  const user = getUser();
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const link = (href, label, id) =>
    `<a href="${href}" id="${id}" class="nav-link${page === href ? ' active' : ''}">${label}</a>`;

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a href="index.html" class="logo" id="logo">🛍️ DemoShop</a>
    <nav class="main-nav" id="main-nav">
      ${link('index.html', 'Home', 'nav-home')}
      ${link('products.html', 'Products', 'nav-products')}
      ${link('cart.html', 'Cart <span class="badge" id="cart-count">0</span>', 'nav-cart')}
      ${link('contact.html', 'Contact', 'nav-contact')}
      ${user
        ? `<span class="welcome" id="welcome-user">Hi, ${user.name}</span>
           <button class="btn btn-link" id="logout-btn">Logout</button>`
        : link('login.html', 'Login', 'nav-login')}
    </nav>`;
  document.body.prepend(header);

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
  updateCartBadge();
}

function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `© ${new Date().getFullYear()} DemoShop · A sample app for testing`;
  document.body.append(footer);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = cartCount();
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function productCard(p) {
  return `
    <div class="card product-card" data-testid="product-${p.id}">
      <div class="product-icon">${p.icon}</div>
      <h3 class="product-name">${p.name}</h3>
      <p class="product-category">${p.category}</p>
      <p class="product-price">${money(p.price)}</p>
      <button class="btn btn-primary add-to-cart" id="add-to-cart-${p.id}" data-id="${p.id}">Add to cart</button>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart');
    if (btn) addToCart(btn.dataset.id);
  });
});
