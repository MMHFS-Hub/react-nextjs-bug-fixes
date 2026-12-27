# 2. The page sends requests without an end

**What you see:** the network tab never stops, the API gets slow or blocks you, and the hosting bill goes up.

**Why:** `options` is a new object on every render. React compares it with the old one, sees a different object, and runs the effect again. The answer causes a render, and the circle starts over.

**The fix:** depend on the plain value `page`, and keep the fixed part outside the component.
