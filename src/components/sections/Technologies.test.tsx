import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { technologies } from "@/content/technologies";
import Technologies from "./Technologies";

describe("Technologies", () => {
  it("renders the technology cards from content", () => {
    render(<Technologies />);

    expect(
      screen.getByRole("heading", { name: /engineering, ai & tools/i }),
    ).toBeInTheDocument();
    for (const technology of technologies) {
      expect(screen.getByText(technology.name)).toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: technology.name }),
      ).toHaveAttribute("src", technology.icon);
    }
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
