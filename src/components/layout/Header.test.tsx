import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Header from "./Header";

describe("Header", () => {
  let observerInstances: Array<{
    observe: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
    unobserve: ReturnType<typeof vi.fn>;
    trigger: (entries: Partial<IntersectionObserverEntry>[]) => void;
  }>;

  beforeEach(() => {
    observerInstances = [];

    class MockIntersectionObserver {
      callback: IntersectionObserverCallback;
      observe = vi.fn();
      disconnect = vi.fn();
      unobserve = vi.fn();

      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
        observerInstances.push(
          this as unknown as (typeof observerInstances)[number],
        );
      }

      trigger(entries: Partial<IntersectionObserverEntry>[]) {
        this.callback(
          entries as IntersectionObserverEntry[],
          this as unknown as IntersectionObserver,
        );
      }
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("links to each section, indicates the active one and closes on selection", () => {
    render(
      <>
        <Header />
        <section id="about" />
      </>,
    );
    expect(
      screen.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual([
      "#about",
      "#projects",
      "#experience",
      "#skills",
      "#education",
      "#languages",
    ]);
    const toggle = screen.getByRole("button", { name: /toggle menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    const profile = screen.getByRole("link", { name: "Profile" });
    expect(
      document.getElementById(toggle.getAttribute("aria-controls")!),
    ).toContainElement(profile);
    const about = document.getElementById("about")!;
    const observer = observerInstances[0];
    expect(observer.observe).toHaveBeenCalledWith(about);
    act(() => observer.trigger([{ isIntersecting: true, target: about }]));
    expect(profile).toHaveAttribute("aria-current", "location");

    fireEvent.click(profile);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("returns focus to the menu button on Escape", () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: /toggle menu/i });
    fireEvent.click(toggle);
    const link = screen.getByRole("link", { name: "Profile" });
    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
