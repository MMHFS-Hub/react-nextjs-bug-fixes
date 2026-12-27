# 8. A double click sends the order twice

**What you see:** two orders, two emails or two payments from the same customer, a second apart.

**Why:** nothing stops the second click while the first request is still on its way.

**The fix:** ignore clicks while a request is running, and show that something happens. Each order also gets a key, so the server can recognise a repeated one after a lost connection.
