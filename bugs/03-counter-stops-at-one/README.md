# 3. A counter that stops at one

**What you see:** a timer, counter or autosave works once and then nothing changes any more.

**Why:** the effect runs once and remembers `seconds` from that moment, which is 0. Every second it sets 0 + 1.

**The fix:** give `setSeconds` a function. React then hands it the newest value.
