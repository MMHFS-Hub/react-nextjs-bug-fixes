import { useEffect, useState } from "react";

export function Search() {
  const [text, setText] = useState("");
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    if (!text) {
      setResults([]);
      return;
    }

    const request = new AbortController();

    fetch(`/api/search?q=${encodeURIComponent(text)}`, {
      signal: request.signal,
    })
      .then((response) => response.json())
      .then((data) => {
        if (!request.signal.aborted) setResults(data);
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") setResults([]);
      });

    // Runs before the next search starts, so an old answer is never used.
    return () => request.abort();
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
