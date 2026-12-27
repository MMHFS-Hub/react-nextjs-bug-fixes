function readUrl(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `${name} is not set. Add it in Vercel under Settings, Environment Variables, and deploy again.`,
    );
  }

  if (!URL.canParse(value)) {
    throw new Error(`${name} is not a full address: "${value}"`);
  }

  return value.replace(/\/+$/, "");
}

export async function getOrders() {
  const response = await fetch(`${readUrl("API_URL")}/orders`);
  if (!response.ok) throw new Error(`Orders answered ${response.status}`);

  return response.json();
}
