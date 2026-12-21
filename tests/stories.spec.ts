import { test, expect } from "@playwright/test";
import { storyBank, dailyStories } from "../app/stories/model";
import { key, initial } from "../app/study";

test("daily sets contain two per track, each cycle covers every story", () => {
  expect(storyBank).toHaveLength(56);
  const ids = new Set(storyBank.map((s) => s.id));
  expect(ids.size).toBe(56);
  for (const s of storyBank) {
    expect(new URL(s.source).protocol).toBe("https:");
    expect(s.answer).not.toBe(s.alternative);
    expect(s.explanation.length).toBeGreaterThan(90);
    expect(s.reflection).toBeTruthy();
  }
  for (const cycle of [-1, 0, 1, 2]) {
    const seen = new Set<string>();
    for (let i = 0; i < 14; i++) {
      const date = new Date(2026, 11, 17 + i + cycle * 14, 1);
      const list = dailyStories(date);
      expect(list.map((s) => s.subject)).toEqual([
        "law",
        "mind",
        "law",
        "mind",
      ]);
      date.setHours(23, 59);
      expect(dailyStories(date)).toEqual(list);
      list.forEach((s) => seen.add(s.id));
    }
    expect(seen).toEqual(ids);
  }
});

test("daily reading works with an existing account and rolls over at midnight", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(2026, 11, 17, 18));
  await page.goto("/");
  await page.evaluate(
    ({ key, initial }) => {
      const { stories, ...legacy } = initial;
      localStorage.setItem(
        key,
        JSON.stringify({
          ...legacy,
          name: "Sam",
          week: 5,
          work: { "law-5": { note: "Keep these notes" } },
        }),
      );
    },
    { key, initial },
  );
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Welcome, Sam" }),
  ).toBeVisible();
  await expect(page.locator(".daily-strip .story-tile")).toHaveCount(4);
  await page.getByText("Can silence be respectful?").click();
  await expect(page.getByText("What the Court decided")).toHaveCount(0);
  await page.getByRole("button", { name: "Save story" }).click();
  await page.getByText("Respectful silence was protected.").click();
  await expect(page.getByText(/children’s readmission/)).toBeVisible();
  await expect(page.getByText("Read the case")).toHaveAttribute(
    "href",
    /sci.gov.in/,
  );
  await page.getByText("Write a reflection").click();
  await page
    .getByLabel("Story reflection")
    .fill("Check whether there was a disruption.");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.reload();
  await expect(page.getByText("What the Court decided")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/#daily\/gorilla/);
  for (const id of ["gorilla", "post", "crash"]) {
    const story = storyBank.find((s) => s.id === id)!;
    await expect(page.locator(".story-reader h1")).toHaveText(story.title);
    await page
      .locator(".predictions button")
      .filter({ hasText: story.alternative })
      .click();
    await expect(page.getByText(/Your prediction/)).toBeVisible();
    if (id !== "crash") await page.getByText("Next story").click();
  }
  await expect(
    page.getByText("You’ve read all four stories today."),
  ).toBeVisible();
  await page.getByText("Back to dashboard").click();
  await expect(page.getByText("4/4 read")).toBeVisible();
  await expect(page.locator(".flame")).toHaveText("1 day");
  await expect(page.locator(".ring")).toContainText("0%");
  await page.getByRole("link", { name: "Notebook", exact: true }).click();
  await expect(page.getByText("Keep these notes")).toBeVisible();
  await expect(
    page.getByText("Check whether there was a disruption."),
  ).toBeVisible();
  await page.clock.setFixedTime(new Date(2026, 11, 18, 0, 1));
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await page.reload();
  await expect(page.getByText("0/4 read")).toBeVisible();
  await expect(page.getByText("A right without a name?")).toBeVisible();
  await page.getByText("All stories").click();
  await expect(page.locator(".story-library .story-tile")).toHaveCount(56);
  await page.getByText("Saved", { exact: true }).click();
  await expect(page.locator(".story-tile")).toHaveCount(1);
  await page.getByText("Can silence be respectful?").click();
  await expect(page.getByText("Edit your reflection")).toBeVisible();
});
test("swipe between stories on mobile, filter and try a diagram", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.clock.setFixedTime(new Date(2026, 11, 17, 13));
  await page.goto("/#daily");
  await expect(page.locator(".story-reader h1")).toHaveText(
    "Can silence be respectful?",
  );
  await page.locator(".reel").evaluate((el) => {
    const point = (clientX: number) =>
      new Touch({ identifier: 1, target: el, clientX, clientY: 200 });
    el.dispatchEvent(
      new TouchEvent("touchstart", { touches: [point(285)], bubbles: true }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", {
        changedTouches: [point(31)],
        bubbles: true,
      }),
    );
  });
  await expect(page).toHaveURL(/#daily\/gorilla/);
  await page.getByText("All stories").click();
  await page
    .getByRole("button", { name: "MS Psychology", exact: true })
    .click();
  await expect(page.locator(".story-tile")).toHaveCount(28);
  await page.getByLabel("Find a story").fill("Müller");
  await page.getByText("Which line is longer?").click();
  await expect(page.locator(".arrow-demo")).toBeVisible();
  await page.getByText("The two shafts match.").click();
  await expect(page.getByText("Explore the research")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
