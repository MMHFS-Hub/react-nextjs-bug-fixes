import type { Fact } from "./kit";

/** One thing that somebody does. The other app does the same. */
export type Act =
  | { do: "move"; x: number; y: number }
  | { do: "leave" }
  | { do: "click"; name: string }
  | { do: "write"; name: string; value: string };

/** One step of "Show me". */
export type Step =
  | ["wait", number]
  | ["click", string, times?: number]
  | ["type", string, string];

/** What an app tells the page around it. */
export type ToPage =
  | { kind: "ready" }
  | { kind: "act"; act: Act }
  | { kind: "played" }
  | { kind: "facts"; facts: Fact[]; problem: string };

/** What the page tells an app. */
export type ToApp = { kind: "act"; act: Act } | { kind: "play"; steps: Step[] };
