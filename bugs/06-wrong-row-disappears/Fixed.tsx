import { useState } from "react";

const START = [
  { id: "g1", name: "Sara" },
  { id: "g2", name: "Omar" },
  { id: "g3", name: "Lina" },
];

export function Guests() {
  const [guests, setGuests] = useState(START);

  const remove = (id: string) =>
    setGuests((current) => current.filter((guest) => guest.id !== id));

  return (
    <ul>
      {guests.map((guest) => (
        <li key={guest.id}>
          {guest.name}
          <input aria-label={`Note for ${guest.name}`} />
          <button onClick={() => remove(guest.id)}>Remove {guest.name}</button>
        </li>
      ))}
    </ul>
  );
}
