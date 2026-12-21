import { expect, test, type Page } from "@playwright/test";
import { lessons } from "../app/study";
import { calendar } from "../app/schedule";

test("12 weeks of calendar events with floating local times", () => {
  const data = calendar("2026-12-21", "19:00", "http://localhost:3050");
  expect(data.match(/BEGIN:VEVENT/g)).toHaveLength(60);
  expect(data).toContain("DTSTART:20261221T190000");
  expect(data).toContain("DTSTART:20270314T190000");
  expect(data).toContain("DTEND:20261221T191200");
  expect(data).toContain("/#assignment/mind-12");
});

test("two complete courses", () => {
  expect(lessons).toHaveLength(24);
  expect(new Set(lessons.map((l) => l.id)).size).toBe(24);
  for (const l of lessons) {
    expect(l.quiz.length).toBe(3);
    expect(l.reading[1]).toMatch(/^https:/);
    for (const question of [l.choice, ...l.quiz]) {
      expect(new Set(question.slice(1, 4)).size).toBe(3);
      expect(question[4].length).toBeGreaterThan(10);
    }
    expect(l.task.length).toBe(6);
  }
});
async function start(page: Page) {
  await page.goto("/");
  await expect(page.locator(".days")).toBeVisible();
}
async function checkNarration(page: Page) {
  const video = page.locator("video");
  await expect(video).toHaveJSProperty("muted", false);
  const audibleSlides = await video.evaluate(async (element) => {
    const response = await fetch((element as HTMLVideoElement).currentSrc);
    const context = new OfflineAudioContext(1, 1, 16000);
    const audio = await context.decodeAudioData(await response.arrayBuffer());
    const samples = audio.getChannelData(0);
    const slide = 6 * audio.sampleRate;
    return Array.from({ length: 5 }, (_, i) =>
      samples
        .subarray(i * slide, (i + 1) * slide)
        .some((v) => Math.abs(v) > 0.01),
    );
  });
  expect(audibleSlides).toEqual([true, true, true, true, true]);
  await page.getByRole("button", { name: "Mute video", exact: true }).click();
  await expect(video).toHaveJSProperty("muted", true);
  await page.getByRole("button", { name: "Unmute video" }).click();
  await expect(video).toHaveJSProperty("muted", false);
}
test.describe("mobile tabs", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

  test("Curriculum opens without flashing Dashboard", async ({ page }) => {
    await page.addInitScript(() => {
      function checkFrame() {
        if (location.hash === "#curriculum" && document.querySelector(".hero")) {
          document.documentElement.dataset.dashboardFlash = "true";
        }
        requestAnimationFrame(checkFrame);
      }
      requestAnimationFrame(checkFrame);
    });
    await page.goto("/#curriculum");
    await expect(page.locator(".outline")).toBeVisible();
    const main = await page.locator("main").elementHandle();
    for (const tab of ["dashboard", "curriculum", "notebook", "curriculum"]) {
      await page.locator(`nav a[href="#${tab}"]`).tap();
      await expect(page.locator("nav [aria-current]")).toHaveAttribute(
        "href",
        "#" + tab,
      );
      await expect(page.locator("main")).toHaveCSS("animation-name", "none");
    }
    await page.goBack();
    await expect(page.locator("main h1")).toHaveText("Notebook");
    await page.goForward();
    await expect(page.locator(".outline")).toBeVisible();
    expect(await main.evaluate((element) => element.isConnected)).toBe(true);
    await expect(page.locator("html")).not.toHaveAttribute("data-dashboard-flash");
  });
});

test("calendar links select the week and notes follow between tabs", async ({
  page,
  context,
}) => {
  await start(page);
  const other = await context.newPage();
  await other.goto("/#lesson/mind-9");
  await other.getByLabel("Lesson notes").fill("A question about conformity");
  await other.getByRole("button", { name: "Save", exact: true }).click();
  await page.bringToFront();
  await expect(page.getByLabel("Select week")).toHaveValue("9");
  await page.getByRole("link", { name: "Notebook", exact: true }).click();
  await expect(page.locator(".pre")).toHaveText("A question about conformity");
  await other.close();
});
test("legal lesson, one mistake, spaced review and writing portfolio", async ({
  page,
}) => {
  await start(page);
  await page.getByText("Plan study sessions").click();
  const [ics] = await Promise.all([
    page.waitForEvent("download"),
    page.getByText("Download calendar").click(),
  ]);
  expect(ics.suggestedFilename()).toMatch(/\.ics$/);
  await page.getByText("Start lesson").click();
  await page.getByRole("button", { name: "Play video" }).click();
  await expect
    .poll(() =>
      page
        .locator("video")
        .evaluate((v) => (v as HTMLVideoElement).currentTime),
    )
    .toBeGreaterThan(0);
  await checkNarration(page);
  await page.getByRole("button", { name: "Pause video" }).click();
  await page.getByRole("button", { name: "High Court", exact: true }).click();
  await expect(page.locator(".lab p")).toContainText("original powers");
  await page
    .getByLabel("Lesson notes")
    .fill("Verify the trial court’s jurisdiction.");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByText("Continue", { exact: true }).click();
  await expect(page.getByText("Start quiz")).toBeDisabled();
  await page.getByText(/local civil court/).click();
  await page.getByText("Start quiz").click();
  await page.getByText("The result of a trial").click();
  await page.getByText("Next question").click();
  await page.reload();
  await page.getByText("The High Court", { exact: false }).first().waitFor();
  await page
    .locator(".options button")
    .filter({ hasText: "The High Court" })
    .click();
  await page.getByText("Next question").click();
  await page.getByText(/No, a legal route/).click();
  await page.getByText("See results").click();
  await expect(page.locator(".score")).toHaveText("2/3");
  await page.getByText("Open assignment").click();
  const draft = "Check the jurisdiction and the value of the claim. "
    .repeat(14)
    .trim();
  await page.getByLabel("Your response").fill(draft);
  await page.getByRole("button", { name: "Save draft" }).click();
  await page.reload();
  await expect(page.getByLabel("Your response")).toHaveValue(draft);
  await expect(page.getByText("Mark complete")).toBeDisabled();
  for (const box of await page.getByRole("checkbox").all()) await box.check();
  await page.getByText("Mark complete").click();
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(page.locator(".ring")).toContainText("50%");
  await page.getByText("Review cards").click();
  await page.getByText("Reveal answer").click();
  await page.getByText("Try tomorrow").click();
  await expect(page.getByText(/Next review on/)).toBeVisible();
  await page.getByRole("link", { name: "Notebook", exact: true }).click();
  await expect(page.locator(".pre")).toContainText("trial court");
  await page.getByText("Assignments", { exact: true }).click();
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    page.getByText("Export portfolio").click(),
  ]);
  expect(file.suggestedFilename()).toContain("portfolio");
});
test("mobile navigation, video, exercises, week filters, search and saved lessons", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await start(page);
  await page.getByLabel("Next subject").click();
  await page.getByRole("button", { name: "Save lesson", exact: true }).click();
  await page.getByText("Start lesson").click();
  await page.getByLabel("Play video").click();
  await expect
    .poll(() =>
      page.locator("video").evaluate((v) => (v as HTMLVideoElement).duration),
    )
    .toBeCloseTo(30, 0);
  await checkNarration(page);
  await page.getByText("Start exercise").click();
  await page.getByText("I see Q").click();
  await expect(page.getByText(/false alarms/)).toBeVisible({ timeout: 20000 });
  await page.getByText("Back to dashboard").click();
  await page.getByLabel("Select week").selectOption("5");
  await page
    .getByRole("button", { name: "MS Psychology", exact: true })
    .click();
  await expect(page.locator(".plan-row")).toHaveCount(2);
  await page.getByText("Start lesson").click();
  await page.getByLabel("Longest reading time").fill("60");
  await expect(page.getByText("Mean 16.0")).toBeVisible();
  await page.getByLabel("Saved lessons", { exact: true }).click();
  await page
    .getByRole("dialog")
    .getByText("Thinking Like a Psychologist")
    .click();
  await expect(page).toHaveURL(/#lesson\/mind-1/);
  await page.getByLabel("Search lessons and assignments").click();
  await page
    .getByPlaceholder("Search lessons, assignments and notes")
    .fill("scholarship moot");
  await page.getByRole("dialog").getByText("The Scholarship Moot").click();
  await expect(page).toHaveURL(/#lesson\/law-12/);
  for (const route of [
    "dashboard",
    "curriculum",
    "notebook",
    "assignments",
    "assignment/mind-12",
  ]) {
    await page.goto("/#" + route);
    await page.waitForTimeout(200);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(375);
  }
});
test("failed quiz can be retried, progress survives refresh", async ({
  page,
}) => {
  await page.goto("/#lesson/mind-4");
  await page.getByText("Continue", { exact: true }).click();
  const l = lessons.find((l) => l.id === "mind-4")!;
  await page.getByText(l.choice[1]).click();
  await page.getByText("Start quiz").click();
  for (const index of [2, 1]) {
    for (const [i, q] of l.quiz.entries()) {
      await page
        .locator(".options button")
        .filter({ hasText: q[index] })
        .click();
      await page.getByText(i === 2 ? "See results" : "Next question").click();
    }
    await expect(page.locator(".score")).toHaveText(
      index === 2 ? "0/3" : "3/3",
    );
    if (index === 2) await page.getByText("Retake quiz").click();
  }
  await page.reload();
  await expect(
    page.getByText("Lesson complete", { exact: true }),
  ).toBeVisible();
});
