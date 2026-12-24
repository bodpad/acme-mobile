const BASE_URL = 'https://api.acme.example';

export async function getOrders(page = 1) {
  const res = await fetch(`${BASE_URL}/orders?page=${page}`);
  if (!res.ok) throw new Error(`Orders request failed: ${res.status}`);
  return res.json();
}

export async function getOrder(id) {
  const res = await fetch(`${BASE_URL}/orders/${id}`);
  if (!res.ok) throw new Error(`Order request failed: ${res.status}`);
  return res.json();
}
