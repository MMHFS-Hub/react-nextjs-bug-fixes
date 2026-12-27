import { Customers as Broken } from "../../../bugs/02-endless-requests/Broken";
import { Customers as Fixed } from "../../../bugs/02-endless-requests/Fixed";
import { json, Page, type Stage, wait } from "../kit";

let requests = 0;

const stage: Stage = {
  async server() {
    requests++;
    // A real server would be on its knees by now.
    if (requests >= 999) return new Promise<Response>(() => {});
    await wait(25);
    return json(
      Array.from({ length: 20 }, (_, id) => ({ id, name: `Customer ${id}` })),
    );
  },
  App: ({ side }) => (
    <Page shop="Mitti pottery" title="Customers">
      {side === "broken" ? <Broken page={1} /> : <Fixed page={1} />}
    </Page>
  ),
  facts: () => [
    { name: "Requests", value: String(requests), isBad: requests > 1 },
  ],
};
export default stage;
