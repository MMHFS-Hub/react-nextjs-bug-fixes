import { type FormEvent, useState } from "react";
import { POST as broken } from "../../../bugs/10-bad-request-answers-500/broken";
import { POST as fixed } from "../../../bugs/10-bad-request-answers-500/fixed";
import { Page, type Side, type Stage } from "../kit";

let last = 0;
let nonsense = 0;

/** Next.js answers like this when a route throws. */
async function call(route: typeof fixed, body: unknown) {
  const request = new Request("https://shop.example/api/bookings", {
    method: "POST",
    body: JSON.stringify(body),
  });
  try {
    return await route(request);
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

function Booking({ side }: { side: Side }) {
  const [answer, setAnswer] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")) || undefined;
    const seats = Number(form.get("seats"));
    const response = await call(side === "broken" ? broken : fixed, {
      email,
      seats,
    });
    last = response.status;
    if (response.ok && (seats < 1 || seats > 8 || seats % 1)) nonsense++;
    setAnswer(`${response.status}  ${(await response.json()).message}`);
  }

  return (
    <form className="fields" onSubmit={send}>
      <label>
        Email <input name="email" autoComplete="off" />
      </label>
      <label>
        Seats <input name="seats" defaultValue="2" autoComplete="off" />
      </label>
      <button>Book</button>
      {answer && <pre className="log">{answer}</pre>}
    </form>
  );
}

const stage: Stage = {
  App: ({ side }) => (
    <Page shop="Theatre" title="Book your seats">
      <Booking side={side} />
    </Page>
  ),
  facts: () =>
    last
      ? [
          { name: "Answer", value: String(last), isBad: last === 500 },
          {
            name: "Nonsense saved",
            value: String(nonsense),
            isBad: nonsense > 0,
          },
        ]
      : [],
};
export default stage;
