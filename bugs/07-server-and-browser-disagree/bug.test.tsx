import { act } from "@testing-library/react";
import type { ReactElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { Appointment as Broken } from "./Broken";
import { Appointment as Fixed } from "./Fixed";

const START = "2026-12-27T09:30:00Z";
const homeTimeZone = process.env.TZ;

afterEach(() => {
  process.env.TZ = homeTimeZone;
});

/** Builds the page on a server in London and opens it in a browser in Karachi. */
async function openInAnotherTimeZone(page: ReactElement) {
  process.env.TZ = "Europe/London";
  const container = document.createElement("div");
  container.innerHTML = renderToString(page);

  process.env.TZ = "Asia/Karachi";
  const onRecoverableError = vi.fn();
  await act(async () => {
    hydrateRoot(container, page, { onRecoverableError });
  });

  return { text: container.textContent, onRecoverableError };
}

it("broken: React finds two different texts and throws the server page away", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { onRecoverableError } = await openInAnotherTimeZone(
    <Broken start={START} />,
  );

  expect(onRecoverableError).toHaveBeenCalled();
  expect(String(onRecoverableError.mock.calls[0]?.[0])).toMatch(/[Hh]ydrat/);
});

it("fixed: no error, and the visitor sees the own local time", async () => {
  const { text, onRecoverableError } = await openInAnotherTimeZone(
    <Fixed start={START} />,
  );

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(text).toBe("Your call starts at 14:30");
});
