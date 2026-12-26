"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/start-here/", label: "Start Here" },
  { href: "/books/", label: "Books" },
  { href: "/wiki/", label: "Encyclopedia" },
  { href: "/apologetics/", label: "Apologetics" },
  { href: "/scripture/", label: "Scripture" },
  { href: "/sources/", label: "Sources" },
  { href: "/desk/", label: "Study Desk" },
  { href: "/search/", label: "Search" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-sm"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-page) 92%, transparent)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-semibold tracking-tight text-base sm:text-lg whitespace-nowrap"
          style={{ color: "var(--text-primary)" }}
        >
          Materialist Christianity
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden px-2.5 py-1 text-xs font-medium rounded border cursor-pointer"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="lg:hidden border-t px-4 py-3 flex flex-col gap-2.5 text-sm"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-1"
              style={{ color: "var(--text-primary)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
