"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getHomeControlsCopy } from "@/components/i18n/home-controls-content";

export type ThemeMode = "system" | "light" | "dark";

type ThemeCtx = {
  mode: ThemeMode;
  resolved: "light" | "dark";
  setMode: (m: ThemeMode) => void;
};

const Ctx = createContext<ThemeCtx>({
  mode: "dark",
  resolved: "dark",
  setMode: () => {},
});

function resolve(mode: ThemeMode): "light" | "dark" {
  if (mode === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return mode;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("dark");
  const [resolved, setResolved] = useState<"light" | "dark">("dark");

  const apply = useCallback((m: ThemeMode) => {
    const r = resolve(m);
    const root = document.documentElement;
    root.classList.toggle("dark", r === "dark");
    root.setAttribute("data-theme", m);
    setResolved(r);
  }, []);

  useEffect(() => {
    let stored: ThemeMode = "dark";
    try {
      const s = localStorage.getItem("theme") as ThemeMode | null;
      if (s === "light" || s === "dark" || s === "system") stored = s;
    } catch {}
    setModeState(stored);
    apply(stored);
  }, [apply]);

  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode, apply]);

  const setMode = useCallback(
    (m: ThemeMode) => {
      setModeState(m);
      try {
        localStorage.setItem("theme", m);
      } catch {}
      apply(m);
    },
    [apply],
  );

  return (
    <Ctx.Provider value={{ mode, resolved, setMode }}>{children}</Ctx.Provider>
  );
}

export const useTheme = () => useContext(Ctx);

const options: { value: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { value: "system", label: "System theme", Icon: Monitor },
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "dark", label: "Dark theme", Icon: Moon },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const { mode, setMode } = useTheme();
  const { locale } = useLanguage();
  const copy = getHomeControlsCopy(locale);
  const options: { value: ThemeMode; label: string; Icon: typeof Sun }[] = [
    { value: "system", label: copy.systemTheme, Icon: Monitor },
    { value: "light", label: copy.lightTheme, Icon: Sun },
    { value: "dark", label: copy.darkTheme, Icon: Moon },
  ];
  return (
    <div
      role="radiogroup"
      aria-label={copy.theme}
      className={cn(
        "inline-flex items-center gap-0.5",
        className,
      )}
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={mode === value}
          aria-label={label}
          onClick={() => setMode(value)}
          className={cn(
            "relative grid h-[30px] w-[34px] place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-elev-2 hover:text-fg",
            mode === value && "text-fg after:absolute after:bottom-[3px] after:h-[2px] after:w-3 after:rounded-full after:bg-current",
          )}
        >
          <Icon className="h-[13px] w-[13px]" strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}
