import { appendFile, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const summary = process.env.GITHUB_STEP_SUMMARY;
if (!summary) throw new Error("GITHUB_STEP_SUMMARY is required");

const lines = ["## Browser quality checks", ""];
try {
  const files = (await readdir(".lighthouseci")).filter(
    (file) => file.startsWith("lhr-") && file.endsWith(".json"),
  );
  const reports = await Promise.all(
    files.map(
      async (file) =>
        JSON.parse(await readFile(join(".lighthouseci", file), "utf8")) as {
          categories: Record<string, { score: number | null }>;
          audits: Record<string, { displayValue?: string }>;
        },
    ),
  );
  lines.push("### Lighthouse", "");
  if (reports.length === 0)
    lines.push("No Lighthouse results were produced.", "");
  else {
    lines.push(
      "| Run | Performance | Accessibility | LCP |",
      "| --- | --- | --- | --- |",
    );
    for (const [index, report] of reports.entries()) {
      const score = (name: string) =>
        report.categories[name]?.score == null
          ? "N/A"
          : String(Math.round(report.categories[name].score! * 100));
      lines.push(
        `| ${index + 1} | ${score("performance")} | ${score("accessibility")} | ${report.audits["largest-contentful-paint"]?.displayValue ?? "N/A"} |`,
      );
    }
    lines.push("");
  }
} catch {
  lines.push("### Lighthouse", "", "No Lighthouse results were produced.", "");
}
try {
  const report = JSON.parse(
    await readFile("test-results/results.json", "utf8"),
  ) as {
    stats: {
      expected: number;
      unexpected: number;
      flaky: number;
      skipped: number;
    };
  };
  lines.push(
    "### Playwright",
    "",
    `Passed: ${report.stats.expected} · Failed: ${report.stats.unexpected} · Flaky: ${report.stats.flaky} · Skipped: ${report.stats.skipped}`,
    "",
  );
} catch {
  lines.push("### Playwright", "", "No Playwright results were produced.", "");
}
lines.push(
  "Full HTML reports, screenshots, and traces are available in the browser-reports artifact below.",
  "",
);
await appendFile(summary, lines.join("\n"));
