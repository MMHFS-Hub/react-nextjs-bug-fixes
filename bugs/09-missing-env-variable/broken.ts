export async function getOrders() {
  const response = await fetch(`${process.env.API_URL}/orders`);

  return response.json();
}
