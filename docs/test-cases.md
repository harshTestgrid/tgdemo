# Test cases and push scenarios for Git Code Impact

## 1. Test cases to create in the TestGrid workflow

Guests only see the home page (with a `#signin-btn` / `#nav-login` "Sign in" button) and `login.html`. Every other page sends a guest to `login.html`, so every test except TC-01, TC-02 and TC-14 must log in first (see TC-01).

"Add a product" means: open `products.html` → click `#product-card-<id>` → in the popup click `#add-to-cart-<id>` (adds it, popup stays open, `#added-msg-<id>` confirms) or `#shop-now-<id>` (adds it and opens `cart.html`).

| ID | Name | Steps |
|---|---|---|
| TC-01 | Login with valid user | Open `login.html` → type `demo@shop.test` in `#login-email` → type `Demo@123` in `#login-password` → click `#login-btn` → check `#welcome-user` shows "Hi, Demo User" |
| TC-02 | Login with wrong password | Open `login.html` → type valid email and wrong password → click `#login-btn` → check `#login-error` says "Invalid email or password." |
| TC-03 | Search products | Open `products.html` → type "watch" in `#search-input` → check only "Smart Watch" is shown |
| TC-04 | Filter and sort products | Open `products.html` → choose "Fashion" in `#category-filter` → choose "Price: Low to High" in `#sort-select` → check order |
| TC-05 | Shop now and update quantity | Open `products.html` → click `#product-card-p1` → click `#shop-now-p1` in the popup → check `cart.html` opens with Wireless Headphones → click `#qty-plus-p1` → check `#qty-p1` is 2 and the total updates |
| TC-06 | Remove item from cart | Add a product → open `cart.html` → click `#remove-p1` → check `#cart-empty` is shown |
| TC-07 | Checkout as logged-in user | Log in → add product → open `cart.html` → click `#checkout-btn` → fill shipping → card `4242 4242 4242 4242` → click `#place-order-btn` → check `#order-success` |
| TC-08 | Checkout validation | Log in → add product → open `checkout.html` → enter ZIP "12a" → click `#place-order-btn` → check `#checkout-error` |
| TC-09 | Contact form submit | Open `contact.html` → fill name, email, subject, message → click `#contact-submit` → check `#contact-success` |
| TC-10 | Home page and navigation | Log in → open `index.html` → check `#hero-title` → click `#shop-now-btn` → check `products.html` opens |
| TC-11 | Undo removing an item | Add a product → open `cart.html` → click `#remove-p1` → check `#undo-bar` is shown → click `#undo-btn` → check `#qty-p1` is back |
| TC-12 | Clear the cart | Add two products → open `cart.html` → click `#clear-cart-btn` → check `#cart-empty` is shown and `#cart-count` is 0 |
| TC-13 | Quantity limits | Add a product → open `cart.html` → check `#qty-minus-p1` is disabled at 1 → click `#qty-plus-p1` until 10 → check `#qty-plus-p1` is disabled |
| TC-14 | Guest sees only Sign in | Log out (or clear storage) → open `index.html` → check `#signin-btn` is shown and `#featured-section`, `#nav-products` are not → open `products.html` → check it redirects to `login.html` → log in → check it returns to `products.html`
| TC-15 | Add to cart from the popup | Open `products.html` → click `#product-card-p2` → click `#add-to-cart-p2` twice → check `#added-msg-p2` says "Added to cart (2 in cart)" and `#cart-count` is 2 → press Esc → open `cart.html` → check `#qty-p2` is 2

## 2. Pushes to try, and what to expect

| # | Change and push | What it should mean |
|---|---|---|
| 1 | `login.html`: change the button text "Log in" to "Sign in" | Login tests: TC-01, TC-02 (and TC-07, which logs in) |
| 2 | `js/products.js`: make the search match the category too | Product tests: TC-03, TC-04 |
| 3 | `js/cart.js` or `css/cart.css`: change quantity or cart layout | Cart tests: TC-05, TC-06, TC-11, TC-12, TC-13 (maybe TC-07) |
| 4 | `js/checkout.js`: change a validation message | Checkout tests: TC-07, TC-08 |
| 5 | `js/contact.js`: change `MAX_MESSAGE` to 500 | Contact test: TC-09 |
| 6 | `js/validation.js`: change the email rule | Login, checkout and contact tests: TC-01, TC-02, TC-07, TC-08, TC-09 |
| 7 | `js/common.js` (header or nav) or `css/base.css` (global colours) | Whole site: run all |
| 8 | `README.md` or anything in `docs/` only | No test needed (documentation only) |
| 9 | `tests/validation.test.js` only | Nothing to run (only unit tests changed) |
| 10 | Any change pushed with `git push --force` after rewriting history | Full run (force push) |
| 11 | Push to a branch that is not watched | Ignored |
