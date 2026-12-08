// Products page: search, category filter and sort.
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('search-input');
  const category = document.getElementById('category-filter');
  const sort = document.getElementById('sort-select');
  const grid = document.getElementById('product-grid');
  const empty = document.getElementById('no-results');
  const count = document.getElementById('result-count');

  function render() {
    const term = search.value.trim().toLowerCase();
    let list = PRODUCTS.filter((p) =>
      (!term || p.name.toLowerCase().includes(term)) &&
      (category.value === 'all' || p.category === category.value));

    if (sort.value === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort.value === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map(productCard).join('');
    empty.hidden = list.length > 0;
    count.textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
  }

  search.addEventListener('input', render);
  category.addEventListener('change', render);
  sort.addEventListener('change', render);
  render();
});
