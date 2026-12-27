# Mistri

Ten common bugs in React and Next.js apps. Each one with the broken code, the fix, and a test that proves both.
You can try all of them, broken and repaired, side by side.

**[Take a tool](https://mmhfs-hub.github.io/react-nextjs-bug-fixes/)**

[![Ten tools hang on a yellow wall, one for each bug. The broken app and the repaired one run side by side, and a click in one of them happens in both](docs/mistri.webp)](https://mmhfs-hub.github.io/react-nextjs-bug-fixes/)

Click or type in one app, and the other one gets the same click. So you see in a second what is wrong, and what the repaired lines change.

> My own project. Mistri is Urdu for the man who repairs things.

## The bugs

| #   | What you see                                                                      | The cause                               |
| --- | --------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | [One API error crashes the whole page](bugs/01-api-error-crashes-page)            | The answer is not checked               |
| 2   | [The page sends requests without an end](bugs/02-endless-requests)                | An effect depends on a new object       |
| 3   | [A counter stops at one](bugs/03-counter-stops-at-one)                            | The effect remembers an old value       |
| 4   | [The search shows results for the wrong text](bugs/04-old-search-result-wins)     | Answers arrive in the wrong order       |
| 5   | [The list does not update after a click](bugs/05-list-does-not-update)            | The old list is changed, not replaced   |
| 6   | [You delete one row, and the text moves to another](bugs/06-wrong-row-disappears) | Rows are named by their position        |
| 7   | ["Hydration failed" in Next.js](bugs/07-server-and-browser-disagree)              | Server and browser write different text |
| 8   | [A double click sends the order twice](bugs/08-order-sent-twice)                  | Nothing stops the second click          |
| 9   | [It works on my computer, but not on Vercel](bugs/09-missing-env-variable)        | An environment variable is missing      |
| 10  | [An API route answers 500, or saves nonsense](bugs/10-bad-request-answers-500)    | The request is not checked              |

## What makes it hard

**Nothing on the page is acted.** The apps are the files from [`bugs/`](bugs), not copies of them. When the page of bug 1 turns white, React has really crashed. The numbers above the apps are counted while they run.

**Two apps, one hand.** Each app runs in its own frame, so a crash or a flood of requests stays there. What you do in one is found by its name in the other and done there too, also when the two look different by now. See [`lab/app/hand.ts`](lab/app/hand.ts).

**A server for every bug.** Slow answers, a 503, a server in another time zone, a missing variable: a few lines in [`lab/app/stages/`](lab/app/stages) play what is needed to see the bug, and nothing leaves the browser. For bug 7, the page is first written by the server part of React, and then taken over by the browser part.

**Every bug is proven twice.** A fix is only a fix when you can see the bug without it. So every test first shows the problem in the broken version, and then that it is gone in the fixed one. A second test opens the page in real Chrome and reads what a visitor reads.

## Run it on your computer

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command                | What it does                             |
| ---------------------- | ---------------------------------------- |
| `npm test`             | Proves every bug and every fix           |
| `npm run test:browser` | Tries all ten on the page in real Chrome |
| `npm run types`        | Checks the types                         |
| `npm run build`        | Builds the page                          |

It runs with React 19.

## License

[MIT](LICENSE). Use the code as you like. The Urdu letters in the logo are from [Noto Nastaliq Urdu](lab/page/fonts/NotoNastaliqUrdu-LICENSE.txt).
