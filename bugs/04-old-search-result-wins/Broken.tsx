import { useEffect, useState } from "react";

export function Search() {
  const [text, setText] = useState("");
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    if (!text) return;

    fetch(`/api/search?q=${text}`)
      .then((response) => response.json())
      .then((data) => setResults(data));
  }, [text]);

  return (
    <>
      <input
        aria-label="Search"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <p>{results.join(", ")}</p>
    </>
  );
}
