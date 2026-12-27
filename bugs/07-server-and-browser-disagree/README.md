# 7. "Hydration failed" in Next.js

**What you see:** `Hydration failed because the server rendered text didn't match the client`, a short flicker, and slower pages.

**Why:** the server writes the page with its own time zone, and the browser with the visitor's. The two texts are different, so React throws the server page away and builds it again. Random numbers and `window` checks cause the same error.

**The fix:** show the same text on both sides first, and switch to the visitor's own time right after.
