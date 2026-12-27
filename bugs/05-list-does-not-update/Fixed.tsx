import { useState } from "react";

export function Todos() {
  const [todos, setTodos] = useState(["Call the client"]);

  function add() {
    setTodos((current) => [...current, "Send the invoice"]);
  }

  return (
    <>
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </>
  );
}
