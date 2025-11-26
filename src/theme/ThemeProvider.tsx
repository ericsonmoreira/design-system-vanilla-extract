import { darkTheme } from "@/ds/themes/dark-theme.css";
import { ligthTheme } from "@/ds/themes/light-theme.css";
import { createContext, useContext, useState, useEffect } from "react";

type ThemeName = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

// Mapeamento Vanilla Extract
const themeClassMap: Record<ThemeName, string> = {
  light: ligthTheme,
  dark: darkTheme,
};

const STORAGE_KEY = "app-theme";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>("light");

  // --- 1) Carregar do localStorage na primeira renderização ---
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeName | null;

    if (saved) {
      setThemeState(saved);
      return;
    }

    // fallback para tema do SO
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    setThemeState(prefersDark ? "dark" : "light");
  }, []);

  // --- Atualizar tema + salvar ---
  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    localStorage.setItem(STORAGE_KEY, t);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div className={themeClassMap[theme]}>{children}</div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
