import { useEffect, useState } from "react";

type Customer = { id: number; name: string };

export function Customers({ page }: { page: number }) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const options = { page, size: 20 };

  useEffect(() => {
    fetch(`/api/customers?page=${options.page}&size=${options.size}`)
      .then((response) => response.json())
      .then((data) => setCustomers(data));
  }, [options]);

  return <p>{customers.length} customers</p>;
}
