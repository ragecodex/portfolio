import { afterEach, expect, it, vi } from "vitest";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("uses the production origin consistently without inventing dates", async () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example/");
  vi.stubEnv("GITHUB_EVENT_NAME", "push");
  const { getProfilePageSchema } = await import("./seo");
  const { default: robots } = await import("./robots");
  const { default: sitemap } = await import("./sitemap");
  const page = getProfilePageSchema();
  expect(page.url).toBe("https://portfolio.example");
  expect(page.mainEntity.url).toBe(page.url);
  expect(page).not.toHaveProperty("dateCreated");
  expect(page).not.toHaveProperty("dateModified");
  expect(sitemap()[0].url).toBe(page.url);
  expect(sitemap()[0]).not.toHaveProperty("lastModified");
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${page.url}/sitemap.xml`,
  });
});

it("links roles and credentials to the person and keeps ongoing roles open", async () => {
  const { getProfilePageSchema } = await import("./seo");
  const person = getProfilePageSchema().mainEntity;
  expect(person["@type"]).toBe("Person");
  expect(person.hasCredential).toHaveLength(education.length);
  expect(person.alumniOf.map((role) => role.alumniOf.name)).toEqual(
    education.map((item) => item.institution),
  );
  const roles = experiences.flatMap((company) => company.roles);
  expect(person.worksFor).toHaveLength(roles.length);
  person.worksFor.forEach((role, index) => {
    expect(role["@type"]).toBe("EmployeeRole");
    expect(role.startDate).toEqual(roles[index].startDate);
    if (roles[index].endDate === "present") {
      expect(role).not.toHaveProperty("endDate");
    } else {
      expect(role.endDate).toEqual(roles[index].endDate);
    }
  });
});

it("disallows crawling pull request previews", async () => {
  vi.stubEnv("GITHUB_EVENT_NAME", "pull_request");
  const { default: robots } = await import("./robots");
  expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
});
