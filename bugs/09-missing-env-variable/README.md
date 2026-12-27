# 9. It works on my computer, but not on Vercel

**What you see:** the site is fine locally. Online, the data is missing and the log says `Failed to parse URL from undefined/orders`.

**Why:** `.env.local` is never uploaded, and that is right. But then `API_URL` does not exist online, and JavaScript writes the word "undefined" into the address.

**The fix:** check the variable before using it, with a message that names it and says where to set it.
