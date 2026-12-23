import fs from "node:fs/promises";
import path from "node:path";

process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(process.cwd(), ".playwright-browsers");
const { chromium } = await import("playwright");

const baseUrl = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const outputDir = path.join(process.cwd(), ".preview");
await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--enable-webgl", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const errors = [];
const consoleErrors = [];

function watch(page, label) {
  page.on("pageerror", (error) => errors.push(`${label}: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(`${label}: ${message.text()}`);
  });
}

async function assertNoOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({
    viewport: window.innerWidth,
    content: document.documentElement.scrollWidth,
  }));
  if (dimensions.content > dimensions.viewport + 1) {
    throw new Error(`${label}: horizontal overflow (${dimensions.content}px > ${dimensions.viewport}px)`);
  }
}

try {
  const desktop = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    colorScheme: "dark",
  });
  watch(desktop, "desktop");
  await desktop.addInitScript(() => localStorage.setItem("theme", "dark"));
  await desktop.goto(baseUrl, { waitUntil: "networkidle" });
  await desktop.locator("h1").waitFor();
  await desktop.locator(".resilience-canvas").waitFor({ timeout: 20000 });
  await desktop.waitForTimeout(1800);
  await assertNoOverflow(desktop, "desktop");
  await desktop.screenshot({ path: path.join(outputDir, "desktop-online.png"), fullPage: false });

  await desktop.getByRole("button", { name: "Cut the cloud" }).click();
  await desktop.getByRole("button", { name: "Reconnect cloud" }).waitFor();
  await desktop.getByRole("status").filter({ hasText: "Cloud severed" }).waitFor();
  await desktop.waitForTimeout(700);
  await desktop.screenshot({ path: path.join(outputDir, "desktop-offline.png"), fullPage: false });

  await desktop.getByRole("button", { name: "Switch to light theme" }).click();
  await desktop.waitForFunction(() => document.documentElement.dataset.theme === "light");
  await desktop.waitForTimeout(500);
  await desktop.screenshot({ path: path.join(outputDir, "desktop-light.png"), fullPage: false });

  await desktop.getByRole("button", { name: "Switch to dark theme" }).click();
  await desktop.locator("#work").scrollIntoViewIfNeeded();
  await desktop.waitForTimeout(700);
  await desktop.screenshot({ path: path.join(outputDir, "desktop-work.png"), fullPage: false });
  await desktop.close();

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
    colorScheme: "dark",
  });
  watch(mobile, "mobile");
  await mobile.addInitScript(() => localStorage.setItem("theme", "dark"));
  await mobile.goto(baseUrl, { waitUntil: "networkidle" });
  await mobile.locator(".resilience-canvas").waitFor({ timeout: 20000 });
  await mobile.waitForTimeout(1200);
  await assertNoOverflow(mobile, "mobile");
  await mobile.screenshot({ path: path.join(outputDir, "mobile-online.png"), fullPage: false });
  await mobile.locator("#work").scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(700);
  await mobile.screenshot({ path: path.join(outputDir, "mobile-work.png"), fullPage: false });
  await mobile.getByRole("button", { name: "Cut the cloud" }).click();
  await mobile.getByRole("button", { name: "Reconnect cloud" }).waitFor();
  await mobile.close();

  const reduced = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  watch(reduced, "reduced-motion");
  await reduced.goto(baseUrl, { waitUntil: "networkidle" });
  await reduced.locator(".core-fallback").waitFor();
  await reduced.waitForTimeout(1200);
  if ((await reduced.locator(".resilience-canvas").count()) !== 0) {
    throw new Error("reduced-motion: WebGL mounted despite reduced-motion preference");
  }
  await reduced.close();

  if (errors.length) throw new Error(`Browser errors:\n${errors.join("\n")}`);
  console.log(`Visual checks passed. Screenshots: ${outputDir}`);
  if (consoleErrors.length) console.log(`Console errors to review:\n${consoleErrors.join("\n")}`);
} finally {
  await browser.close();
}
