import { useState, type FormEvent } from "react";

export function OrderForm({ send }: { send: () => Promise<void> }) {
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    await send();
    setDone(true);
  }

  if (done) return <p>Thank you for your order</p>;

  return (
    <form onSubmit={submit}>
      <button>Pay now</button>
    </form>
  );
}
