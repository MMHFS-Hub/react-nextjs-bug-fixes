import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Invoices as Broken } from "./Broken";
import { Invoices as Fixed } from "./Fixed";

it("broken: the click does nothing on the screen", async () => {
  render(<Broken />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
});

it("fixed: the new entry shows at once", async () => {
  render(<Fixed />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));

  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});
