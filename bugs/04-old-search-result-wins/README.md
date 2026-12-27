# 4. The search shows results for the wrong text

**What you see:** when you type fast, the results sometimes don't match the search box.

**Why:** every letter starts a request, and the answers don't come back in order. The slowest one arrives last and replaces the right result.

**The fix:** cancel the old request when a new one starts, and ignore answers that come too late.
