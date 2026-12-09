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

function currentPage() {
  return window.location.pathname.split('/').pop() || 'index.html';
}

// Guests may only see the home page (with a "Sign in" button) and the login page.
// Every other page needs a signed-in user.
const PUBLIC_PAGES = ['index.html', 'login.html'];

(function guardPage() {
  const page = currentPage();
  if (!getUser() && !PUBLIC_PAGES.includes(page)) {
    window.location.replace('login.html?next=' + encodeURIComponent(page));
  } else if (getUser() && page === 'login.html') {
    window.location.replace(new URLSearchParams(window.location.search).get('next') || 'index.html');
  }
})();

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

// "Add to cart" in the product popup: puts one of the product in the cart and stays on the page.
function addToCart(productId) {
  const cart = getCart();
  const line = cart.find((l) => l.id === productId);
  if (line) line.qty += 1; else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
}

// "Shop now" in the product popup: adds the product and opens the cart.
function shopNow(productId) {
  addToCart(productId);
  window.location.href = 'cart.html';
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
  const page = currentPage();
  const link = (href, label, id) =>
    `<a href="${href}" id="${id}" class="nav-link${page === href ? ' active' : ''}">${label}</a>`;

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = user
    ? `
    <a href="index.html" class="logo" id="logo">🛍️ DemoShop</a>
    <nav class="main-nav" id="main-nav">
      ${link('index.html', 'Home', 'nav-home')}
      ${link('products.html', 'Products', 'nav-products')}
      ${link('cart.html', 'Cart <span class="badge" id="cart-count">0</span>', 'nav-cart')}
      ${link('contact.html', 'Contact', 'nav-contact')}
      <span class="welcome" id="welcome-user">Hi, ${user.name}</span>
      <button class="btn btn-link" id="logout-btn">Logout</button>
    </nav>`
    : `
    <a href="index.html" class="logo" id="logo">🛍️ DemoShop</a>
    <nav class="main-nav" id="main-nav">
      ${page === 'login.html' ? '' : '<a href="login.html" class="btn btn-primary" id="nav-login">Sign in</a>'}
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

// Product cards only show a summary. Clicking one opens the product details popup.
function productCard(p) {
  return `
    <div class="card product-card" data-testid="product-${p.id}" data-id="${p.id}"
         id="product-card-${p.id}" role="button" tabindex="0" aria-label="View ${p.name}">
      <div class="product-icon">${p.icon}</div>
      <h3 class="product-name">${p.name}</h3>
      <p class="product-category">${p.category}</p>
      <p class="product-price">${money(p.price)}</p>
      <span class="product-view">View details</span>
    </div>`;
}

function openProduct(productId) {
  const p = findProduct(productId);
  if (!p) return;
  closeProduct();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'product-modal';
  overlay.innerHTML = `
    <div class="modal card" role="dialog" aria-modal="true" aria-labelledby="modal-title" data-testid="product-modal-${p.id}">
      <button class="modal-close" id="modal-close" aria-label="Close">&times;</button>
      <div class="product-icon modal-icon">${p.icon}</div>
      <h2 class="product-name" id="modal-title">${p.name}</h2>
      <p class="product-category">${p.category}</p>
      <p class="product-price">${money(p.price)}</p>
      <div class="modal-actions">
        <button class="btn btn-outline btn-block add-to-cart" id="add-to-cart-${p.id}" data-id="${p.id}">Add to cart</button>
        <button class="btn btn-primary btn-block shop-now" id="shop-now-${p.id}" data-id="${p.id}">Shop now</button>
      </div>
      <p class="modal-added" id="added-msg-${p.id}" role="status"></p>
    </div>`;
  document.body.append(overlay);
  openProduct.returnFocus = document.activeElement;
  document.getElementById(`shop-now-${p.id}`).focus();
}

function closeProduct() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.remove();
  if (openProduct.returnFocus) openProduct.returnFocus.focus();
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  document.body.addEventListener('click', (e) => {
    const shopBtn = e.target.closest('.shop-now');
    if (shopBtn) { shopNow(shopBtn.dataset.id); return; }
    const addBtn = e.target.closest('.add-to-cart');
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      const qty = (getCart().find((l) => l.id === addBtn.dataset.id) || {}).qty || 0;
      document.getElementById(`added-msg-${addBtn.dataset.id}`).textContent = `Added to cart (${qty} in cart)`;
      return;
    }
    if (e.target.id === 'product-modal' || e.target.closest('#modal-close')) { closeProduct(); return; }
    const card = e.target.closest('.product-card');
    if (card) openProduct(card.dataset.id);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProduct(); return; }
    const card = e.target.closest && e.target.closest('.product-card');
    if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openProduct(card.dataset.id); }
  });
});
