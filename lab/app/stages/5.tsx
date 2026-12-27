import { Invoices as Broken } from "../../../bugs/05-list-does-not-update/Broken";
import { Invoices as Fixed } from "../../../bugs/05-list-does-not-update/Fixed";
import { Page, type Stage } from "../kit";

let clicks = 0;
document.addEventListener("click", (event) => {
  if ((event.target as Element).closest("button")) clicks++;
});

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Design studio" title="Invoices">
      {side === "broken" ? <Broken /> : <Fixed />}
    </Page>
  ),
  facts() {
    const shown = document.querySelectorAll("li").length;
    return [
      { name: "Clicks", value: String(clicks), isBad: false },
      {
        name: "Entries",
        value: String(shown),
        isBad: shown < clicks + 1,
      },
    ];
  },
};
export default stage;
