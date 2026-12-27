import { useState } from "react";

export function Invoices() {
  const [invoices, setInvoices] = useState(["Invoice 1"]);

  function add() {
    setInvoices((current) => [...current, `Invoice ${current.length + 1}`]);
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
