import { act, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { Stopwatch as Broken } from "./Broken";
import { Stopwatch as Fixed } from "./Fixed";

beforeEach(() => {
  vi.useFakeTimers();
});

it("broken: after five seconds it still says 1", () => {
  render(<Broken />);
  act(() => vi.advanceTimersByTime(5000));

  expect(screen.getByText("1 seconds")).toBeInTheDocument();
});

it("fixed: it counts every second", () => {
  render(<Fixed />);
  act(() => vi.advanceTimersByTime(5000));

  expect(screen.getByText("5 seconds")).toBeInTheDocument();
});
