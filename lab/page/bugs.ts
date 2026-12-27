import type { Step } from "../app/talk";

const files = import.meta.glob<string>("../../bugs/*/*.{md,ts,tsx}", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** The tool on the wall, a short name, and what "Show me" does. */
const JOBS: [tool: string, label: string, steps: Step[]][] = [
  [
    "hammer",
    "API error",
    [
      ["wait", 1300],
      ["click", "Try again"],
      ["wait", 900],
    ],
  ],
  ["pliers", "Endless requests", [["wait", 4000]]],
  ["wrench", "Stuck counter", [["wait", 5200]]],
  [
    "driver",
    "Wrong results",
    [
      ["type", "Search", "red shoes"],
      ["wait", 1700],
    ],
  ],
  [
    "saw",
    "Silent list",
    [
      ["click", "Add"],
      ["click", "Add"],
      ["wait", 500],
    ],
  ],
  [
    "level",
    "Wrong row",
    [
      ["type", "Note for Omar", "Window seat"],
      ["wait", 400],
      ["click", "Remove Sara"],
      ["wait", 900],
    ],
  ],
  ["tape", "Hydration failed", [["wait", 3200]]],
  [
    "brush",
    "Double order",
    [
      ["click", "Pay now", 2],
      ["wait", 1500],
    ],
  ],
  [
    "clamp",
    "Missing variable",
    [
      ["click", "Open the page"],
      ["wait", 900],
    ],
  ],
  [
    "square",
    "Bad request",
    [
      ["click", "Book"],
      ["wait", 1100],
      ["type", "Email", "sara@example.com"],
      ["type", "Seats", "-5"],
      ["click", "Book"],
      ["wait", 700],
    ],
  ],
];

export type Bug = {
  number: number;
  folder: string;
  tool: string;
  label: string;
  title: string;
  why: string;
  fix: string;
  broken: string;
  fixed: string;
  steps: Step[];
};

export const BUGS: Bug[] = JOBS.map(([tool, label, steps], index) => {
  const number = index + 1;
  const start = `../../bugs/${String(number).padStart(2, "0")}-`;
  const mine = Object.entries(files).filter(([path]) => path.startsWith(start));
  const read = (name: RegExp) => mine.find(([path]) => name.test(path))![1];
  const words = read(/README\.md$/);
  const part = (name: string) =>
    new RegExp(`\\*\\*${name}:\\*\\* (.+)`).exec(words)![1]!;

  return {
    number,
    folder: mine[0]![0].split("/")[3]!,
    tool,
    label,
    title: /^# \d+\. (.+)/.exec(words)![1]!,
    why: part("Why"),
    fix: part("The fix"),
    broken: read(/\/[Bb]roken\.tsx?$/),
    fixed: read(/\/[Ff]ixed\.tsx?$/),
    steps,
  };
});
