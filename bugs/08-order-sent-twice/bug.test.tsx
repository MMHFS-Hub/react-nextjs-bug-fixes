import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { OrderForm as Broken } from "./Broken";
import { OrderForm as Fixed } from "./Fixed";

const slowServer = () =>
  new Promise<void>((resolve) => setTimeout(resolve, 50));

/** Two clicks before the page could react to the first one. */
function clickTwice() {
  const button = screen.getByRole("button", { name: "Pay now" });
  fireEvent.click(button);
  fireEvent.click(button);
}

it("broken: a double click pays twice", async () => {
  const send = vi.fn(slowServer);
  render(<Broken send={send} />);
  clickTwice();

  await screen.findByText("Thank you for your order");
  expect(send).toHaveBeenCalledTimes(2);
});

it("fixed: a double click pays once", async () => {
  const send = vi.fn(slowServer);
  render(<Fixed send={send} />);
  clickTwice();

  await screen.findByText("Thank you for your order");
  expect(send).toHaveBeenCalledTimes(1);
});

it("fixed: a second try after an error uses the same order key", async () => {
  const send = vi
    .fn<(orderKey: string) => Promise<void>>()
    .mockRejectedValueOnce(new Error("Connection lost"))
    .mockResolvedValueOnce();

  render(<Fixed send={send} />);
  fireEvent.click(screen.getByRole("button", { name: "Pay now" }));
  await screen.findByRole("alert");

  fireEvent.click(screen.getByRole("button", { name: "Pay now" }));
  await screen.findByText("Thank you for your order");

  expect(send.mock.calls[1]?.[0]).toBe(send.mock.calls[0]?.[0]);
});
