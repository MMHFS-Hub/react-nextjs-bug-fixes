import { useEffect, useState } from "react";

type Order = { id: number; customer: string };

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function load() {
      const response = await fetch("/api/orders");
      const data = await response.json();
      setOrders(data.orders);
    }

    load();
  }, []);

  return (
    <ul>
      {orders.map((order) => (
        <li key={order.id}>{order.customer}</li>
      ))}
    </ul>
  );
}
