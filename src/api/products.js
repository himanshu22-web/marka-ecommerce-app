const BASE_URL = 'https://fakestoreapi.com';

// Fetch all products
export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

// Fetch a single product by id
export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error('Failed to load product');
  return res.json();
}

// Fetch all available categories
export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  return res.json();
}
