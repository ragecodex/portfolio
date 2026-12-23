import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { technologies } from "@/content/technologies";
import Technologies from "./Technologies";

describe("Technologies", () => {
  it("groups skills and places icons beside their labels", () => {
    render(<Technologies />);

    expect(
      screen.getByRole("heading", { name: /engineering, ai & tools/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AI & LLM engineering" }),
    ).toBeInTheDocument();
    expect(screen.getByText("MCP")).toBeInTheDocument();
    const codex = screen.getByText("OpenAI Codex").closest("li");
    expect(codex?.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/technologies/codex.svg",
    );
    expect(codex?.querySelector("img")).toHaveAttribute("alt", "");
    const icons = [...document.querySelectorAll("#skills img")].map((img) =>
      img.getAttribute("src"),
    );
    expect(icons).toHaveLength(technologies.length);
    expect(icons).toEqual(
      expect.arrayContaining(technologies.map((tech) => tech.icon)),
    );
  });

  it.each(technologies)("has a valid local SVG icon for $name", ({ icon }) => {
    expect(icon).toMatch(/^\/icons\/technologies\/[a-z0-9-]+\.svg$/);

    const asset = readFileSync(
      join(process.cwd(), "public", icon.slice(1)),
      "utf8",
    );
    expect(asset.trim()).not.toBe("");

    const document = new DOMParser().parseFromString(asset, "image/svg+xml");
    expect(document.documentElement.localName).toBe("svg");
    expect(document.querySelector("parsererror")).toBeNull();
  });
});
