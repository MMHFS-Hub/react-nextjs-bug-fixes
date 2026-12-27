import { useRef, useState, type FormEvent } from "react";

type Status = "ready" | "sending" | "done" | "failed";

export function OrderForm({
  send,
}: {
  /** The server uses orderKey to recognise an order it already has. */
  send: (orderKey: string) => Promise<void>;
}) {
  const [status, setStatus] = useState<Status>("ready");
  const isSending = useRef(false);
  const orderKey = useRef(crypto.randomUUID());

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (isSending.current) return;

    isSending.current = true;
    setStatus("sending");

    try {
      await send(orderKey.current);
      setStatus("done");
    } catch {
      setStatus("failed");
    } finally {
      isSending.current = false;
    }
  }

  if (status === "done") return <p>Thank you for your order</p>;

  return (
    <form onSubmit={submit}>
      {status === "failed" && (
        <p role="alert">The payment did not go through. Please try again.</p>
      )}
      <button disabled={status === "sending"}>
        {status === "sending" ? "Paying" : "Pay now"}
      </button>
    </form>
  );
}
