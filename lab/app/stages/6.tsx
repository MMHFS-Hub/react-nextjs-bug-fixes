import { Guests as Broken } from "../../../bugs/06-wrong-row-disappears/Broken";
import { Guests as Fixed } from "../../../bugs/06-wrong-row-disappears/Fixed";
import { Page, type Stage } from "../kit";

/** For whom each note was written, by its text. */
const written = new Map<string, string>();
const nameOf = (input: Element) =>
  input.getAttribute("aria-label")!.replace("Note for ", "");
document.addEventListener("input", (event) => {
  const input = event.target as HTMLInputElement;
  if (input.value) written.set(input.value, nameOf(input));
});

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Wedding" title="Guests">
      <div className="rows">{side === "broken" ? <Broken /> : <Fixed />}</div>
    </Page>
  ),
  facts() {
    const wrong = [...document.querySelectorAll("input")].filter(
      (input) => input.value && written.get(input.value) !== nameOf(input),
    );
    return [
      {
        name: "Notes",
        value: wrong.length ? "with the wrong guest" : "with the right guest",
        isBad: wrong.length > 0,
      },
    ];
  },
};
export default stage;
