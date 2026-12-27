# React and Next.js bugs, fixed

10 bugs I see again and again in React and Next.js apps.
Each folder has the broken code, the fix, and a test that proves both.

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

## Why there is a test for the broken code too

A fix is only a fix when you can see the bug without it.
So every test first shows the problem in the broken version, and then that it is gone in the fixed one.

```bash
npm install
npm test
```

You need Node.js 22 or newer. The tests run React 19 with Vitest and Testing Library.

## Got a bug like this?

Send me the error message, the steps that cause it, and the code around it. You get the fixed files, a short explanation and the steps to check it.

**Muhammad Hammad**, full stack developer: [Fiverr](https://www.fiverr.com/hammadwebexpert) · [CodesKitchen](https://codeskitchen.com) · [more projects](https://github.com/MMHFS-Hub)

## License

[MIT](LICENSE). Use the code as you like.
