// Cart page: change quantity, remove items (with undo), clear the cart, see totals.
const MAX_QTY = 10;

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  const countLabel = document.getElementById('cart-item-count');
  const undoBar = document.getElementById('undo-bar');
  const undoText = document.getElementById('undo-text');
  const subtotalLabel = document.getElementById('cart-subtotal-label');

  let lastRemoved = null; // { lines: [{ line, index }], timer }

  function render() {
    const cart = getCart();
    const count = cartCount();
    empty.hidden = cart.length > 0;
    summary.hidden = cart.length === 0;
    const itemsText = `${count} ${count === 1 ? 'item' : 'items'}`;
    countLabel.textContent = count ? `(${itemsText})` : '';
    subtotalLabel.textContent = `Subtotal (${itemsText})`;

    list.innerHTML = cart.map((line) => {
      const p = findProduct(line.id);
      if (!p) return '';
      return `
        <div class="cart-row" data-testid="cart-row-${p.id}">
          <span class="cart-icon">${p.icon}</span>
          <div class="cart-info">
            <span class="cart-name">${p.name}</span>
            <span class="cart-meta">${p.category} · <span class="cart-unit-price" id="unit-price-${p.id}">${money(p.price)}</span> each</span>
          </div>
          <div class="qty" role="group" aria-label="Quantity for ${p.name}">
            <button class="btn btn-small qty-minus" data-id="${p.id}" id="qty-minus-${p.id}"
              aria-label="Decrease quantity" ${line.qty <= 1 ? 'disabled' : ''}>−</button>
            <span class="qty-value" id="qty-${p.id}" aria-live="polite">${line.qty}</span>
            <button class="btn btn-small qty-plus" data-id="${p.id}" id="qty-plus-${p.id}"
              aria-label="Increase quantity" ${line.qty >= MAX_QTY ? 'disabled' : ''}>+</button>
          </div>
          <span class="cart-line-total" id="line-total-${p.id}">${money(p.price * line.qty)}</span>
          <button class="btn btn-link remove-item" data-id="${p.id}" id="remove-${p.id}">Remove</button>
        </div>`;
    }).join('');

    const t = cartTotals();
    document.getElementById('cart-subtotal').textContent = money(t.subtotal);
    document.getElementById('cart-tax').textContent = money(t.tax);
    document.getElementById('cart-total').textContent = money(t.total);
  }

  // ---------- undo ----------
  function showUndo(removed, message) {
    clearTimeout(lastRemoved && lastRemoved.timer);
    lastRemoved = { lines: removed, timer: setTimeout(hideUndo, 5000) };
    undoText.textContent = message;
    undoBar.hidden = false;
  }

  function hideUndo() {
    undoBar.hidden = true;
    lastRemoved = null;
  }

  document.getElementById('undo-btn').addEventListener('click', () => {
    if (!lastRemoved) return;
    const cart = getCart();
    lastRemoved.lines
      .slice()
      .sort((a, b) => a.index - b.index)
      .forEach(({ line, index }) => {
        const existing = cart.find((l) => l.id === line.id);
        if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + line.qty);
        else cart.splice(Math.min(index, cart.length), 0, line);
      });
    clearTimeout(lastRemoved.timer);
    hideUndo();
    saveCart(cart);
    render();
  });

  // ---------- row actions ----------
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-id]');
    if (!btn || btn.disabled) return;
    const id = btn.dataset.id;
    const cart = getCart();
    const index = cart.findIndex((l) => l.id === id);
    if (index === -1) return;
    const line = cart[index];

    if (btn.classList.contains('remove-item')) {
      const p = findProduct(id);
      saveCart(cart.filter((l) => l.id !== id));
      showUndo([{ line, index }], `${p ? p.name : 'Item'} removed`);
    } else {
      if (btn.classList.contains('qty-plus')) line.qty = Math.min(MAX_QTY, line.qty + 1);
      if (btn.classList.contains('qty-minus')) line.qty = Math.max(1, line.qty - 1);
      saveCart(cart);
    }
    render();
  });

  document.getElementById('clear-cart-btn').addEventListener('click', () => {
    const cart = getCart();
    if (!cart.length) return;
    saveCart([]);
    showUndo(cart.map((line, index) => ({ line, index })), 'Cart cleared');
    render();
  });

  // Keep this page in step when the cart changes in another tab.
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_CART) {
      updateCartBadge();
      render();
    }
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });

  render();
});
