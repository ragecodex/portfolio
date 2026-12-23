// Preview builds keep canonical links pointing at the public site.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://ragibsmajic.com",
).origin;

export const isPreview = process.env.GITHUB_EVENT_NAME === "pull_request";
