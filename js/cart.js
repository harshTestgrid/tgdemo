// Cart page: change quantity, remove items, see totals.
document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');

  function render() {
    const cart = getCart();
    empty.hidden = cart.length > 0;
    summary.hidden = cart.length === 0;

    list.innerHTML = cart.map((line) => {
      const p = findProduct(line.id);
      if (!p) return '';
      return `
        <div class="cart-row" data-testid="cart-row-${p.id}">
          <span class="cart-icon">${p.icon}</span>
          <span class="cart-name">${p.name}</span>
          <div class="qty">
            <button class="btn btn-small qty-minus" data-id="${p.id}" id="qty-minus-${p.id}">−</button>
            <span class="qty-value" id="qty-${p.id}">${line.qty}</span>
            <button class="btn btn-small qty-plus" data-id="${p.id}" id="qty-plus-${p.id}">+</button>
          </div>
          <span class="cart-line-total">${money(p.price * line.qty)}</span>
          <button class="btn btn-link remove-item" data-id="${p.id}" id="remove-${p.id}">Remove</button>
        </div>`;
    }).join('');

    const t = cartTotals();
    document.getElementById('cart-subtotal').textContent = money(t.subtotal);
    document.getElementById('cart-tax').textContent = money(t.tax);
    document.getElementById('cart-total').textContent = money(t.total);
  }

  list.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;
    const cart = getCart();
    const line = cart.find((l) => l.id === id);
    if (!line) return;

    if (e.target.classList.contains('qty-plus')) line.qty += 1;
    if (e.target.classList.contains('qty-minus')) line.qty -= 1;
    const next = e.target.classList.contains('remove-item') || line.qty <= 0
      ? cart.filter((l) => l.id !== id)
      : cart;

    saveCart(next);
    render();
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });

  render();
});
