import { useState } from "react";

export function Invoices() {
  const [invoices, setInvoices] = useState(["Invoice 1"]);

  function add() {
    invoices.push(`Invoice ${invoices.length + 1}`);
    setInvoices(invoices);
  }

  return (
    <>
      <button onClick={add}>Add</button>
      <ul>
        {invoices.map((invoice) => (
          <li key={invoice}>{invoice}</li>
        ))}
      </ul>
    </>
  );
}
