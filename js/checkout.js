// Checkout page: only for logged-in users with items in the cart.
document.addEventListener('DOMContentLoaded', () => {
  if (!requireLogin()) return;

  const form = document.getElementById('checkout-form');
  const error = document.getElementById('checkout-error');
  const done = document.getElementById('order-success');
  const totalEl = document.getElementById('checkout-total');

  if (getCart().length === 0) {
    form.hidden = true;
    document.getElementById('checkout-empty').hidden = false;
    return;
  }
  totalEl.textContent = money(cartTotals().total);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    error.textContent = '';
    const v = (id) => document.getElementById(id).value;

    if (!Validation.isRequired(v('ship-name'))) return fail('Please enter your full name.');
    if (!Validation.isRequired(v('ship-address'))) return fail('Please enter your address.');
    if (!Validation.isRequired(v('ship-city'))) return fail('Please enter your city.');
    if (!Validation.isZip(v('ship-zip'))) return fail('Please enter a valid ZIP / PIN code.');
    if (!Validation.isCardNumber(v('card-number'))) return fail('Card number must be 16 digits.');

    const orderId = 'ORD-' + Date.now().toString().slice(-6);
    saveCart([]);
    form.hidden = true;
    done.hidden = false;
    document.getElementById('order-id').textContent = orderId;
  });

  function fail(message) {
    error.textContent = message;
  }
});
