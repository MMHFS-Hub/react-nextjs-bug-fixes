import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { Search as Broken } from "./Broken";
import { Search as Fixed } from "./Fixed";

/** The short search is slow, as it often is: it has more results. */
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "fetch",
    vi.fn(
      (url: string) =>
        new Promise<Response>((resolve) => {
          const isShort = url.endsWith("q=re");
          const result = isShort ? ["red hat"] : ["red shoes"];

          setTimeout(
            () => resolve(new Response(JSON.stringify(result))),
            isShort ? 900 : 100,
          );
        }),
    ),
  );
});

async function searchFast() {
  const input = screen.getByLabelText("Search");
  fireEvent.change(input, { target: { value: "re" } });
  fireEvent.change(input, { target: { value: "red shoes" } });
  await act(() => vi.advanceTimersByTimeAsync(1000));
}

it("broken: the box says red shoes, the result is a red hat", async () => {
  render(<Broken />);
  await searchFast();

  expect(screen.getByLabelText("Search")).toHaveValue("red shoes");
  expect(screen.getByText("red hat")).toBeInTheDocument();
});

it("fixed: the result always belongs to the text in the box", async () => {
  render(<Fixed />);
  await searchFast();

  expect(screen.getByText("red shoes")).toBeInTheDocument();
  expect(screen.queryByText("red hat")).not.toBeInTheDocument();
});
