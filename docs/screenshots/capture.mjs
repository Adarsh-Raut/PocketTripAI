// Captures the public pages used in the README through the local dev server.
// Run: node docs/screenshots/capture.mjs (requires Playwright and Chromium).
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const output = process.env.OUT_DIR ?? fileURLToPath(new URL("./raw/", import.meta.url));
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const shots = [
  { name: "landing", route: "/", heading: "Make room for the good parts." },
  { name: "demo", route: "/demo", heading: "Explore sample trips" },
  { name: "itinerary", route: "/demo/lisbon", heading: "Lisbon, Portugal", section: "#trip-itinerary" },
  { name: "budget", route: "/demo/tokyo", heading: "Tokyo, Japan", section: "#trip-budget" },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [size, viewport] of Object.entries(viewports)) {
    for (const { name, route, heading, section } of shots) {
      const page = await browser.newPage({
        viewport,
        deviceScaleFactor: 2,
        colorScheme: "light",
        reducedMotion: "reduce",
        isMobile: size === "mobile",
        hasTouch: size === "mobile",
      });
      try {
        const response = await page.goto(new URL(route, baseUrl).href);
        if (!response?.ok()) throw new Error(`Could not capture ${route}: HTTP ${response?.status()}`);
        await page.getByRole("heading", { name: heading, level: 1, exact: true }).waitFor();
        await page.locator("html.light").waitFor();
        await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        if (section) {
          await page.locator(section).evaluate((element) => {
            element.scrollIntoView({ block: "start", behavior: "instant" });
          });
        }
        const filename = path.join(output, `${name}-${size}.png`);
        await page.screenshot({ path: filename, animations: "disabled" });
        console.log(`Saved ${filename}`);
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
