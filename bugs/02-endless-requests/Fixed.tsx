import { useEffect, useState } from "react";

type Customer = { id: number; name: string };

const PAGE_SIZE = 20;

export function Customers({ page }: { page: number }) {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    fetch(`/api/customers?page=${page}&size=${PAGE_SIZE}`)
      .then((response) => response.json())
      .then((data) => setCustomers(data));
  }, [page]);

  return <p>{customers.length} customers</p>;
}
