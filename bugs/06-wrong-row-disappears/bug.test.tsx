import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Guests as Broken } from "./Broken";
import { Guests as Fixed } from "./Fixed";

async function writeNoteAndRemoveSara() {
  await userEvent.type(screen.getByLabelText("Note for Omar"), "vegetarian");
  await userEvent.click(screen.getByRole("button", { name: "Remove Sara" }));
}

it("broken: Omar's note is now next to Lina", async () => {
  render(<Broken />);
  await writeNoteAndRemoveSara();

  expect(screen.getByLabelText("Note for Omar")).toHaveValue("");
  expect(screen.getByLabelText("Note for Lina")).toHaveValue("vegetarian");
});

it("fixed: every note stays with its guest", async () => {
  render(<Fixed />);
  await writeNoteAndRemoveSara();

  expect(screen.getByLabelText("Note for Omar")).toHaveValue("vegetarian");
  expect(screen.getByLabelText("Note for Lina")).toHaveValue("");
});
