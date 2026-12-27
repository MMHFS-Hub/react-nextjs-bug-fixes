# 10. An API route answers 500, or saves nonsense

**What you see:** `Internal Server Error` without a reason, or strange entries in the database, like minus five seats.

**Why:** the route trusts everything it gets. A missing field crashes it, and a wrong one is saved.

**The fix:** check the body first. A wrong request gets a 400 and a message that says what to change.
