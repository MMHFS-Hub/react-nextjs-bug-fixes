import "@fontsource-variable/archivo/wdth.css";
import "./style.css";
import type { Side } from "../app/kit";
import type { ToApp, ToPage } from "../app/talk";
import { hang } from "./board";
import { type Bug, BUGS } from "./bugs";
import { show } from "./code";

const find = <T extends Element = HTMLElement>(
  selector: string,
  inside: ParentNode = document,
) => inside.querySelector<T>(selector)!;

const SIDES = ["broken", "fixed"] as const;
const sections = Object.fromEntries(
  SIDES.map((side) => [side, find(`[data-side="${side}"]`)]),
) as Record<Side, HTMLElement>;
const frameOf = (side: Side) =>
  find<HTMLIFrameElement>("iframe", sections[side]);
const showButton = find<HTMLButtonElement>("#show");

let bug: Bug = BUGS[0]!;
/** The apps that have started, and the ones that have played their steps. */
let ready = new Set<Side>();
let played = new Set<Side>();
let isWaiting = false;

// ---------------------------------------------------------------- the board

const tools = BUGS.map((one) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tool";
  button.dataset["tool"] = one.tool;
  button.innerHTML = `
    <img class="mark" src="./photos/${one.tool}-mark.webp" alt="" />
    <img class="photo" src="./photos/${one.tool}.webp" alt="" />
    <span>${one.label}</span>`;
  hang(button, one.tool);
  button.addEventListener("click", () => {
    open(one);
    // On a phone, the card is below the board.
    if (matchMedia("(max-width: 63.99rem)").matches)
      find(".card").scrollIntoView({ behavior: "smooth" });
  });
  return button;
});
find("#board").append(...tools);

// ---------------------------------------------------------------- the card

function open(next: Bug) {
  bug = next;
  tools.forEach((tool, i) =>
    tool.setAttribute("aria-pressed", String(BUGS[i] === bug)),
  );
  find<HTMLImageElement>("#tool").src = `./photos/${bug.tool}.webp`;
  find("#title").textContent = bug.title;
  for (const side of SIDES) {
    const section = sections[side];
    const isBroken = side === "broken";
    find(".words", section).innerHTML = isBroken
      ? `<b>Why it breaks:</b> ${inCode(bug.why)}`
      : `<b>The fix:</b> ${inCode(bug.fix)}`;
    find("pre code", section).innerHTML = isBroken
      ? show(bug.broken, bug.fixed)
      : show(bug.fixed, bug.broken);
    const first = section.querySelector<HTMLElement>("code .changed");
    const box = find("pre", section);
    box.scrollTop = first ? first.offsetTop - box.offsetTop - 60 : 0;
  }
  history.replaceState(null, "", `#${bug.number}`);
  restart(true);
}

/** The words of the README use `these` for code. */
const inCode = (text: string) =>
  text.replace(/</g, "&lt;").replace(/`([^`]+)`/g, "<code>$1</code>");

function restart(isShown: boolean) {
  ready = new Set();
  played = new Set();
  isWaiting = isShown;
  showButton.disabled = isShown;
  for (const side of SIDES) {
    showFacts(side, [], "");
    // A new address starts the app from the beginning.
    const frame = frameOf(side);
    const next = frame.cloneNode() as HTMLIFrameElement;
    next.src = `./app.html?bug=${bug.number}&side=${side}`;
    frame.replaceWith(next);
  }
}

const send = (side: Side, message: ToApp) =>
  frameOf(side).contentWindow?.postMessage(message, location.origin);

function play() {
  isWaiting = false;
  for (const side of SIDES) send(side, { kind: "play", steps: bug.steps });
}

function showFacts(
  side: Side,
  facts: { name: string; value: string; isBad: boolean }[],
  problem: string,
) {
  const section = sections[side];
  find("dl", section).replaceChildren(
    ...facts.map(({ name, value, isBad }) => {
      const box = document.createElement("div");
      box.classList.toggle("bad", isBad);
      const [dt, dd] = [
        document.createElement("dt"),
        document.createElement("dd"),
      ];
      dt.textContent = name;
      dd.textContent = value;
      box.append(dt, dd);
      return box;
    }),
  );
  find(".problem", section).textContent = problem;
}

addEventListener(
  "message",
  ({ data, source, origin }: MessageEvent<ToPage>) => {
    if (origin !== location.origin) return;
    const side = SIDES.find((one) => frameOf(one).contentWindow === source);
    if (!side) return;
    if (data.kind === "ready") {
      ready.add(side);
      if (isWaiting && ready.size === 2) play();
    }
    // What happens in one app also happens in the other one.
    if (data.kind === "act") send(side === "broken" ? "fixed" : "broken", data);
    if (data.kind === "facts") showFacts(side, data.facts, data.problem);
    if (data.kind === "played") {
      played.add(side);
      if (played.size === 2) showButton.disabled = false;
    }
  },
);

showButton.addEventListener("click", () => restart(true));
find("#again").addEventListener("click", () => restart(false));

const wanted = Number(location.hash.slice(1));
open(BUGS.find(({ number }) => number === wanted) ?? BUGS[3]!);
