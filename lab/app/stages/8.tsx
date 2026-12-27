import { OrderForm as Broken } from "../../../bugs/08-order-sent-twice/Broken";
import { OrderForm as Fixed } from "../../../bugs/08-order-sent-twice/Fixed";
import { Page, type Stage, wait } from "../kit";

const PRICE = 120;
let orders = 0;

async function send() {
  await wait(1100);
  orders++;
}

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Mitti pottery" title={`To pay: $${PRICE}`}>
      {side === "broken" ? <Broken send={send} /> : <Fixed send={send} />}
    </Page>
  ),
  facts: () => [
    { name: "Orders", value: String(orders), isBad: orders > 1 },
    { name: "Paid", value: `$${orders * PRICE}`, isBad: orders > 1 },
  ],
};
export default stage;
