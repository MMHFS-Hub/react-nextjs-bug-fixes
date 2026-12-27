# 5. The list does not update after a click

**What you see:** you add an entry, nothing happens, and it only shows up after something else changes.

**Why:** `push` changes the old list. React gets the same list back, thinks nothing changed, and skips the update.

**The fix:** make a new list with the old entries and the new one.
