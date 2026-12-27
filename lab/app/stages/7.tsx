import { renderToString } from "react-dom/server.browser";
import { Appointment as Broken } from "../../../bugs/07-server-and-browser-disagree/Broken";
import { Appointment as Fixed } from "../../../bugs/07-server-and-browser-disagree/Fixed";
import { problems } from "../problems";
import { Page, type Stage } from "../kit";

const START = "2026-12-28T09:00:00Z";
/** Servers use UTC. A visitor who does too gets a server in Tokyo. */
const SERVER = new Date().getTimezoneOffset() === 0 ? "Asia/Tokyo" : "UTC";

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Coaching" title="You are booked">
      {side === "broken" ? <Broken start={START} /> : <Fixed start={START} />}
    </Page>
  ),
  /** Writes the page like a server does, with the clock of the server. */
  onServer(page) {
    const real = Date.prototype.toLocaleTimeString;
    Date.prototype.toLocaleTimeString = function (
      this: Date,
      locale?: Intl.LocalesArgument,
      options?: Intl.DateTimeFormatOptions,
    ) {
      return real.call(this, locale, { timeZone: SERVER, ...options });
    };
    try {
      return renderToString(page);
    } finally {
      Date.prototype.toLocaleTimeString = real;
    }
  },
  facts: () => [
    {
      name: "Errors",
      value: String(problems.length),
      isBad: problems.length > 0,
    },
  ],
};
export default stage;
