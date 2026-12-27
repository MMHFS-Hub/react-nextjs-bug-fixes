import { act, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Customers as Broken } from "./Broken";
import { Customers as Fixed } from "./Fixed";

const LIMIT = 50;

/** The server goes quiet after 50 requests. Without that, the test never ends. */
function countRequests() {
  const request = vi.fn((): Promise<Response> => {
    if (request.mock.calls.length > LIMIT) return new Promise(() => {});

    return Promise.resolve(
      new Response(JSON.stringify([{ id: 1, name: "Sara" }])),
    );
  });
  vi.stubGlobal("fetch", request);

  return request;
}

const wait = (ms: number) =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

it("broken: the page keeps asking the server without an end", async () => {
  const request = countRequests();

  render(<Broken page={1} />);
  await wait(500);

  expect(request.mock.calls.length).toBeGreaterThan(LIMIT);
});

it("fixed: one request for each page of customers", async () => {
  const request = countRequests();

  const page = render(<Fixed page={1} />);
  await wait(50);
  expect(request).toHaveBeenCalledTimes(1);
  expect(screen.getByText("1 customers")).toBeInTheDocument();

  page.rerender(<Fixed page={2} />);
  await wait(50);
  expect(request).toHaveBeenCalledTimes(2);
});
