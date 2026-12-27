import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Component, type ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { Orders as Broken } from "./Broken";
import { Orders as Fixed } from "./Fixed";

/** Stands in for the white error page that a visitor would see. */
class CrashScreen extends Component<{ children: ReactNode }> {
  state = { message: "" };

  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }

  render() {
    const { message } = this.state;
    return message ? <p>Crashed: {message}</p> : this.props.children;
  }
}

const serverError = () =>
  new Response(JSON.stringify({ message: "Database is busy" }), {
    status: 503,
  });

const answer = () =>
  new Response(JSON.stringify({ orders: [{ id: 1, customer: "Sara" }] }));

it("broken: one failed request takes the whole page down", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(serverError()));

  render(
    <CrashScreen>
      <Broken />
    </CrashScreen>,
  );

  expect(await screen.findByText(/Crashed:.*undefined/)).toBeInTheDocument();
});

it("fixed: the visitor sees a message and can try again", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(serverError())
      .mockResolvedValueOnce(answer()),
  );

  render(<Fixed />);
  expect(await screen.findByRole("alert")).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(await screen.findByText("Sara")).toBeInTheDocument();
});
