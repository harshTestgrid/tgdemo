// Product catalogue used by the home, products and cart pages.
const PRODUCTS = [
  { id: 'p1', name: 'Wireless Headphones', category: 'Electronics', price: 59.99, icon: '🎧' },
  { id: 'p2', name: 'Smart Watch',         category: 'Electronics', price: 129.0, icon: '⌚' },
  { id: 'p3', name: 'Running Shoes',       category: 'Fashion',     price: 74.5,  icon: '👟' },
  { id: 'p4', name: 'Denim Jacket',        category: 'Fashion',     price: 89.0,  icon: '🧥' },
  { id: 'p5', name: 'Coffee Maker',        category: 'Home',        price: 45.25, icon: '☕' },
  { id: 'p6', name: 'Desk Lamp',           category: 'Home',        price: 22.0,  icon: '💡' },
  { id: 'p7', name: 'Backpack',            category: 'Fashion',     price: 39.99, icon: '🎒' },
  { id: 'p8', name: 'Bluetooth Speaker',   category: 'Electronics', price: 34.75, icon: '🔊' }
];

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}
