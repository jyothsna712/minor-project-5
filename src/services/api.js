export async function fetchProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=100')
  if (!res.ok) throw new Error('Could not load products')
  return (await res.json()).products
}
