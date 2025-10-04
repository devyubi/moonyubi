"use client";

import { useThemeStore } from "../store/useThemeStore";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-md border border-gray-400 text-sm"
    >
      {theme === "light" ? "다크 모드" : "라이트 모드"}
    </button>
  );
}
