import type { Act, Step } from "./talk";

/** What a click or a text can be for. */
const TOUCHABLE = "button, input, select, textarea, a";

const nameOf = (element: Element) =>
  (
    element.getAttribute("aria-label") ??
    element.closest("label")?.textContent ??
    element.textContent ??
    ""
  ).trim();

const find = (name: string) =>
  [...document.querySelectorAll<HTMLElement>(TOUCHABLE)].find(
    (element) => nameOf(element) === name,
  );

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A second hand. It repeats what somebody does in the other app, and plays the
 * steps of "Show me". So nobody has to click everything twice.
 */
export class Hand {
  private readonly cursor = document.createElement("div");

  constructor() {
    this.cursor.className = "hand";
    this.cursor.innerHTML =
      '<svg viewBox="0 0 26 30"><path d="M3 2v21l5.500-5 3.700 8.500 4.200-1.800-3.700-8.300h7.600z"/></svg>';
    document.documentElement.append(this.cursor);
  }

  /** Tells what a real person does here. What this hand does is not told. */
  watch(tell: (act: Act) => void) {
    const listen = <K extends keyof DocumentEventMap>(
      type: K,
      toAct: (event: DocumentEventMap[K]) => Act | null,
    ) =>
      document.addEventListener(
        type,
        (event) => {
          const act = event.isTrusted && toAct(event);
          if (!act) return;
          this.hide();
          tell(act);
        },
        true,
      );

    listen("pointermove", ({ clientX, clientY }) => ({
      do: "move",
      x: clientX / innerWidth,
      y: clientY / innerHeight,
    }));
    listen("click", ({ target }) => {
      const element = (target as Element).closest(TOUCHABLE);
      return element ? { do: "click", name: nameOf(element) } : null;
    });
    listen("input", ({ target }) => {
      const input = target as HTMLInputElement;
      return input.type === "checkbox"
        ? null
        : { do: "write", name: nameOf(input), value: input.value };
    });
    document.documentElement.addEventListener("pointerleave", () =>
      tell({ do: "leave" }),
    );
  }

  hide() {
    this.cursor.classList.remove("seen");
  }

  private moveTo(x: number, y: number) {
    this.cursor.classList.add("seen");
    this.cursor.style.translate = `${x}px ${y}px`;
  }

  private moveOver(element: Element) {
    element.scrollIntoView({ block: "nearest" });
    const { left, top, width, height } = element.getBoundingClientRect();
    this.moveTo(left + Math.min(width * 0.6, 90), top + height * 0.6);
  }

  act(act: Act) {
    if (act.do === "move") this.moveTo(act.x * innerWidth, act.y * innerHeight);
    if (act.do === "leave") this.hide();
    if (act.do === "click") {
      const element = find(act.name);
      if (!element) return;
      this.moveOver(element);
      this.press();
      element.click();
    }
    if (act.do === "write") {
      const input = find(act.name) as HTMLInputElement | undefined;
      if (input) write(input, act.value);
    }
  }

  private press() {
    this.cursor.classList.add("down");
    setTimeout(() => this.cursor.classList.remove("down"), 130);
  }

  async play(steps: Step[]) {
    this.cursor.classList.add("calm");
    for (const [what, target, more] of steps) {
      if (what === "wait") {
        await wait(target);
        continue;
      }
      const element = find(target);
      if (element) this.moveOver(element);
      await wait(650);
      if (what === "click") {
        for (let i = 0; i < (more ?? 1); i++) {
          // The button can be gone or have another name after the first click.
          this.press();
          if (element?.isConnected) element.click();
          await wait(180);
        }
      } else {
        const input = element as HTMLInputElement | undefined;
        input?.focus();
        for (let length = 1; length <= more.length; length++) {
          if (input) write(input, more.slice(0, length));
          await wait(75);
        }
      }
      await wait(250);
    }
    await wait(500);
    this.hide();
    this.cursor.classList.remove("calm");
  }
}

/** React only notices a new text when it is set like this. */
function write(input: HTMLInputElement, value: string) {
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
