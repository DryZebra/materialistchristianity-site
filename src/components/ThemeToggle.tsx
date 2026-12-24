"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("mc-theme", next);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="px-2.5 py-1 text-xs font-medium rounded border transition-colors cursor-pointer"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-subtle)",
        color: "var(--text-primary)",
      }}
    >
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}
