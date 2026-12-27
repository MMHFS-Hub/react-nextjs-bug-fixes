import { useState } from "react";

export function Guests() {
  const [guests, setGuests] = useState(["Sara", "Omar", "Lina"]);

  const remove = (index: number) =>
    setGuests(guests.filter((_, position) => position !== index));

  return (
    <ul>
      {guests.map((guest, index) => (
        <li key={index}>
          {guest}
          <input aria-label={`Note for ${guest}`} />
          <button onClick={() => remove(index)}>Remove {guest}</button>
        </li>
      ))}
    </ul>
  );
}
