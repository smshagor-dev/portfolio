"use client";

import { useEffect, useRef } from "react";

const storageKey = "portfolio_admin_appearance";
const modes = ["light", "dark", "system"];

export default function AdminThemeControl() {
  const selectRef = useRef(null);
  function apply(mode) {
    const control = selectRef.current;
    const root = control?.closest(".portfolio-admin");
    if (root && modes.includes(mode)) {
      root.dataset.adminTheme = mode;
      control.value = mode;
    }
  }
  useEffect(() => {
    try {
      apply(localStorage.getItem(storageKey) || "light");
    } catch {
      apply("light");
    }
  }, []);
  return (
    <label className="admin-theme-control">
      <span>Appearance</span>
      <select
        ref={selectRef}
        defaultValue="light"
        aria-label="Admin appearance"
        onChange={(event) => {
          const mode = event.target.value;
          apply(mode);
          try { localStorage.setItem(storageKey, mode); } catch { /* preference is optional */ }
        }}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}
