import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

const server = spawn(process.execPath, ["scripts/serve-export.ts"], {
  stdio: ["ignore", "pipe", "pipe"],
});
let serverError = "";
server.stderr.on("data", (data: Buffer) => {
  serverError += data.toString();
});
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ ignoreHTTPSErrors: true });
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt++) {
    if (server.exitCode !== null)
      throw new Error(`CV preview server failed: ${serverError}`);
    try {
      const response = await page.goto("https://127.0.0.1:4173/cv.html");
      if (response?.status() !== 200)
        throw new Error("CV page is missing from the export.");
      ready = true;
      break;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  if (!ready) throw new Error("CV page did not become available.");
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => document.fonts.ready);
  const sheets = page.locator("main > section");
  if ((await sheets.count()) !== 3)
    throw new Error("Expected a three-page CV.");
  const overflowing = await sheets.evaluateAll((elements) =>
    elements.some((element) => element.scrollHeight > element.clientHeight + 1),
  );
  if (overflowing)
    throw new Error(
      "CV content exceeds the page. Review its layout before publishing.",
    );
  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
  });
  await writeFile("out/ragib-smajic-cv.pdf", pdf);
  console.log(`Generated out/ragib-smajic-cv.pdf (${pdf.length} bytes)`);
} finally {
  await browser.close();
  server.kill();
}
