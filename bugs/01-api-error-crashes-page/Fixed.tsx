import { useCallback, useEffect, useState } from "react";

type Order = { id: number; customer: string };

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; orders: Order[] };

export function Orders() {
  const [state, setState] = useState<State>({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });

    try {
      const response = await fetch("/api/orders");
      if (!response.ok) throw new Error(`Orders answered ${response.status}`);

      const data: { orders: Order[] } = await response.json();
      setState({ status: "ready", orders: data.orders });
    } catch {
      setState({ status: "error" });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (state.status === "loading") return <p>Loading orders</p>;

  if (state.status === "error") {
    return (
      <p role="alert">
        The orders could not be loaded.{" "}
        <button onClick={load}>Try again</button>
      </p>
    );
  }

  return (
    <ul>
      {state.orders.map((order) => (
        <li key={order.id}>{order.customer}</li>
      ))}
    </ul>
  );
}
