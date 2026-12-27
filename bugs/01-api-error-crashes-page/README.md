# 1. One API error crashes the whole page

**What you see:** a white page and `Cannot read properties of undefined (reading 'map')`.

**Why:** `fetch` does not throw when the server answers with an error like 503. The code reads `data.orders`, which is not there, and saves `undefined` as the list.

**The fix:** check `response.ok`, keep "loading", "error" and "ready" apart, and give the visitor a button to try again.
