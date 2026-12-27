import { Search as Broken } from "../../../bugs/04-old-search-result-wins/Broken";
import { Search as Fixed } from "../../../bugs/04-old-search-result-wins/Fixed";
import { json, Page, type Stage, wait } from "../kit";

const GOODS =
  "Red shoes,Red scarf,Red hat,Running shoes,Rain coat,Blue shoes,Blue shirt,Green hat,White shirt,Black shoes,Brown belt,Grey scarf".split(
    ",",
  );
const find = (text: string) => {
  const words = text.toLowerCase().trim().split(/\s+/);
  return GOODS.filter((one) =>
    words.every((word) => one.toLowerCase().includes(word)),
  ).slice(0, 4);
};

const stage: Stage = {
  async server(url) {
    const text = new URL(url, location.href).searchParams.get("q") ?? "";
    // The shorter the text, the more there is to look through.
    await wait(Math.max(120, 1700 - text.length * 180));
    return json(find(text));
  },
  App: ({ side }) => (
    <Page shop="Fashion shop" title="What are you looking for?">
      {side === "broken" ? <Broken /> : <Fixed />}
    </Page>
  ),
  facts() {
    const text = document.querySelector("input")?.value ?? "";
    const shown = document.querySelector("main p")?.textContent ?? "";
    const isRight = !text || shown === find(text).join(", ") || !shown;
    return [
      { name: "Fits the text", value: isRight ? "yes" : "no", isBad: !isRight },
    ];
  },
};
export default stage;
