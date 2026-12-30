import { useEffect } from "react";
import { useStore } from "@/store/useStore";

export const useAppearance = () => {
  const accentColor = useStore((s) => s.settings.appearance.accentColor);
  const fontSize = useStore((s) => s.settings.appearance.fontSize);
  const theme = useStore((s) => s.settings.appearance.theme);

  useEffect(() => {
    const root = document.documentElement.style;

    root.setProperty("--color-action", accentColor);
    root.setProperty("--color-action-hover", `color-mix(in srgb, ${accentColor} 85%, black)`);
    root.setProperty("--color-action-soft", `color-mix(in srgb, ${accentColor} 12%, var(--color-card))`);
  }, [accentColor]);

  useEffect(() => {
    document.documentElement.style.fontSize = Number(fontSize) + "px";
  }, [fontSize]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", isDark);
    };

    apply();

    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);
};
