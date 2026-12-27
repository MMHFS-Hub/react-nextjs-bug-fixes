import { Orders as Broken } from "../../../bugs/01-api-error-crashes-page/Broken";
import { Orders as Fixed } from "../../../bugs/01-api-error-crashes-page/Fixed";
import { json, Page, type Stage, wait } from "../kit";

const ORDERS = ["Sara Khan", "Omar Ali", "Lena Vogt"].map((customer, i) => ({
  id: i + 1,
  customer,
}));
let tries = 0;

/** The API is down for the first request, and back for the second one. */
const stage: Stage = {
  async server() {
    tries++;
    await wait(700);
    return tries === 1
      ? json({ message: "Service unavailable" }, 503)
      : json({ orders: ORDERS });
  },
  App: ({ side }) => (
    <Page shop="Mitti pottery" title="Orders of today">
      {side === "broken" ? <Broken /> : <Fixed />}
    </Page>
  ),
  facts() {
    const isWhite = document.querySelector("main") === null;
    return [
      { name: "Page", value: isWhite ? "white" : "there", isBad: isWhite },
    ];
  },
};
export default stage;
