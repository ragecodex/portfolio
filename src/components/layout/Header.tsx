"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Profile", href: "#about" },
  { label: "Featured Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Languages", href: "#languages" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    function dismiss(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        !menu.current?.contains(target) &&
        !menuButton.current?.contains(target)
      )
        setIsMobileMenuOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    let observer: IntersectionObserver;

    function observeSections() {
      observer?.disconnect();
      // Track the viewport midpoint even when a section spans several screens.
      const offset = Math.floor(window.innerHeight / 2);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          }
        },
        { rootMargin: `-${offset}px 0px -${offset - 1}px 0px` },
      );

      navItems.forEach(({ href }) => {
        const element = document.querySelector(href);
        if (element) observer.observe(element);
      });
    }

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      window.removeEventListener("resize", observeSections);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsMobileMenuOpen(false);
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <button
          ref={menuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="block md:hidden ml-auto text-white p-2.5 rounded-full bg-black/80"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="section-links"
        >
          <svg
            aria-hidden="true"
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              d={
                isMobileMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
        <ul
          ref={menu}
          id="section-links"
          className={`${isMobileMenuOpen ? "block" : "hidden"} mt-4 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-lg bg-black/95 p-4 md:mt-0 md:flex md:justify-center md:gap-2 lg:gap-4 md:overflow-visible md:bg-transparent md:p-0`}
        >
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={
                  activeSection === href.slice(1) ? "location" : undefined
                }
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded px-4 md:px-2 lg:px-4 py-3 text-sm tracking-wide text-gray-300 hover:text-white hover:bg-gray-800 aria-current:text-white aria-current:underline underline-offset-4 md:rounded-full md:bg-black/75 md:backdrop-blur-md transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
