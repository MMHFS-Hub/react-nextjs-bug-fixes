# 6. You delete one row, and the text moves to another

**What you see:** after deleting or sorting a row, the text in the fields belongs to the wrong person.

**Why:** the rows are named by their position (`key={index}`). When the first row goes, the second becomes number 0 and gets the field of the old number 0.

**The fix:** use an id that belongs to the entry itself.
