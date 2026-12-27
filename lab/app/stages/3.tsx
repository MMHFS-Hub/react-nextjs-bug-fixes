import { Stopwatch as Broken } from "../../../bugs/03-counter-stops-at-one/Broken";
import { Stopwatch as Fixed } from "../../../bugs/03-counter-stops-at-one/Fixed";
import { Page, type Stage } from "../kit";

const start = performance.now();

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Time sheet" title="Work on the website">
      <div className="big">{side === "broken" ? <Broken /> : <Fixed />}</div>
    </Page>
  ),
  facts() {
    const real = Math.floor((performance.now() - start) / 1000);
    const shown = parseInt(document.querySelector(".big")?.textContent ?? "0");
    return [
      {
        name: "Really passed",
        value: `${real} s`,
        isBad: shown < real - 1,
      },
    ];
  },
};
export default stage;
