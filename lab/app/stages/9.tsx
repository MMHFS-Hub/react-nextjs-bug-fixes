import { useState } from "react";
import { getOrders as broken } from "../../../bugs/09-missing-env-variable/broken";
import { getOrders as fixed } from "../../../bugs/09-missing-env-variable/fixed";
import { json, Page, type Side, type Stage, wait } from "../kit";

const ADDRESS = "https://api.example.com";

function Log({ side }: { side: Side }) {
  const [log, setLog] = useState<{ text: string; isError: boolean } | null>(
    null,
  );

  async function open() {
    setLog(null);
    try {
      const orders = await (side === "broken" ? broken : fixed)();
      setLog({ text: `${orders.length} orders loaded`, isError: false });
    } catch (error) {
      setLog({ text: String(error), isError: true });
    }
  }

  return (
    <>
      <label className="check">
        <input
          type="checkbox"
          onChange={(event) => {
            if (event.target.checked) process.env.API_URL = ADDRESS;
            else delete process.env.API_URL;
          }}
        />
        API_URL is set on the server
      </label>
      <button onClick={open}>Open the page</button>
      {log && <pre className={log.isError ? "log bad" : "log"}>{log.text}</pre>}
    </>
  );
}

const stage: Stage = {
  /** Node.js refuses an address like "undefined/orders". So does this one. */
  async server(url) {
    if (!URL.canParse(url)) {
      throw new TypeError(`Failed to parse URL from ${url}`);
    }
    await wait(300);
    return json([1, 2, 3]);
  },
  App: ({ side }) => (
    <Page shop="Your hosting" title="The new version is online">
      <Log side={side} />
    </Page>
  ),
  facts() {
    const log = document.querySelector(".log.bad")?.textContent;
    const helps = log?.includes("Settings") ?? false;
    return log
      ? [
          {
            name: "Says what to do",
            value: helps ? "yes" : "no",
            isBad: !helps,
          },
        ]
      : [];
  },
};
export default stage;
