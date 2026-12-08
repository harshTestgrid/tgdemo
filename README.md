# DemoShop

A small shop website in plain HTML, CSS and JavaScript, with no build step. It is meant as a sample app for testing **Git Code Impact** in TestGrid.

## Pages

| Page | File | Page code | Page styles |
|---|---|---|---|
| Home | `index.html` | inline | `css/home.css` |
| Login | `login.html` | `js/login.js` | `css/login.css` |
| Products (search, filter, sort) | `products.html` | `js/products.js` | `css/products.css` |
| Cart | `cart.html` | `js/cart.js` | `css/cart.css` |
| Checkout | `checkout.html` | `js/checkout.js` | `css/checkout.css` |
| Contact | `contact.html` | `js/contact.js` | `css/contact.css` |

Shared by every page:

- `js/common.js`: header, navigation, footer, login state and cart
- `js/data.js`: product list
- `css/base.css`: global styles

Shared by the login, checkout and contact pages:

- `js/validation.js`: form rules

## Demo data

- Login: `demo@shop.test` / `Demo@123`
- Test card: `4242 4242 4242 4242`

## Running the site

Open `index.html` in a browser. To give TestGrid a URL it can open, turn on GitHub Pages: **Settings → Pages → Deploy from branch → main / root**.

Run the unit tests with `node --test tests/`.

See [docs/test-cases.md](docs/test-cases.md) for the test cases to create in TestGrid and the pushes to try.
# tgdemo
