import { expect, type Page, test } from "@playwright/test";

/** What a visitor reads above each app, when "Show me" is done. */
const EXPECTED: [broken: RegExp, fixed: RegExp][] = [
  [/^Page white$/, /^Page there$/],
  [/^Requests \d{2,}$/, /^Requests 1$/],
  [/^Really passed \d+ s$/, /^Really passed \d+ s$/],
  [/^Fits the text no$/, /^Fits the text yes$/],
  [/^Clicks 2 Entries 1$/, /^Clicks 2 Entries 3$/],
  [/^Notes with the wrong guest$/, /^Notes with the right guest$/],
  [/^Errors 1$/, /^Errors 0$/],
  [/^Orders 2 Paid \$240$/, /^Orders 1 Paid \$120$/],
  [/^Says what to do no$/, /^Says what to do yes$/],
  [/^Answer 200 Nonsense saved 1$/, /^Answer 400 Nonsense saved 0$/],
];

const facts = async (page: Page, side: string) =>
  (await page.locator(`[data-side="${side}"] dl`).innerText()).replace(
    /\s+/g,
    " ",
  );

EXPECTED.forEach(([broken, fixed], index) => {
  test(`bug ${index + 1} breaks before, and works after`, async ({ page }) => {
    await page.goto(`/#${index + 1}`);
    // The button waits until both apps have played their steps.
    await expect(page.locator("#show")).toBeDisabled();
    await expect(page.locator("#show")).toBeEnabled({ timeout: 40_000 });

    expect(await facts(page, "broken")).toMatch(broken);
    expect(await facts(page, "fixed")).toMatch(fixed);
    await expect(page.locator('[data-side="broken"] .bad')).not.toHaveCount(0);
    await expect(page.locator('[data-side="fixed"] .bad')).toHaveCount(0);
  });
});

test("a click in one app also happens in the other one", async ({ page }) => {
  await page.goto("/#5");
  await expect(page.locator("#show")).toBeEnabled({ timeout: 40_000 });
  await page.locator("#again").click();

  const app = page.frameLocator('[data-side="fixed"] iframe');
  await app.getByRole("button", { name: "Add" }).click();
  await expect(page.locator('[data-side="fixed"] dl')).toContainText("2");
  await expect(page.locator('[data-side="broken"] dl')).toContainText(
    "Clicks1",
  );
});
