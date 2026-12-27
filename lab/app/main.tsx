import { createRoot, hydrateRoot } from "react-dom/client";
import "./style.css";
import { Hand } from "./hand";
import type { Side, Stage } from "./kit";
import { note, problems } from "./problems";
import type { ToApp, ToPage } from "./talk";

// Bug 9 is about variables of the server. Here they are just an object.
Object.assign(globalThis, { process: { env: {} } });

const params = new URLSearchParams(location.search);
const side = params.get("side") as Side;
const stages = import.meta.glob<{ default: Stage }>("./stages/*.tsx");
const { default: stage } = await stages[`./stages/${params.get("bug")}.tsx`]!();

// No request leaves the page. The stage answers all of them.
globalThis.fetch = async (input, init) => {
  init?.signal?.throwIfAborted();
  const aborted = new Promise<never>((_, reject) =>
    init?.signal?.addEventListener("abort", () => reject(init.signal!.reason)),
  );
  return Promise.race([stage.server!(String(input), init), aborted]);
};
addEventListener("error", ({ error }) => note(error));
addEventListener("unhandledrejection", ({ reason }) => note(reason));

const tell = (news: ToPage) => parent.postMessage(news, location.origin);
const root = document.querySelector("#app")!;
const page = <stage.App side={side} />;
const options = { onUncaughtError: note, onRecoverableError: note };

if (stage.onServer) {
  // First the page as it comes from the server, then React takes over.
  root.innerHTML = stage.onServer(page);
  setTimeout(() => hydrateRoot(root, page, options), 1300);
} else {
  createRoot(root, options).render(page);
}

const hand = new Hand();
hand.watch((act) => tell({ kind: "act", act }));
addEventListener("message", async ({ data, origin }: MessageEvent<ToApp>) => {
  if (origin !== location.origin) return;
  if (data.kind === "act") hand.act(data.act);
  if (data.kind === "play") {
    await hand.play(data.steps);
    tell({ kind: "played" });
  }
});

let before = "";
setInterval(() => {
  const news = {
    kind: "facts" as const,
    facts: stage.facts(),
    problem: problems.at(-1) ?? "",
  };
  const now = JSON.stringify(news);
  if (now !== before) tell(news);
  before = now;
}, 100);
tell({ kind: "ready" });
