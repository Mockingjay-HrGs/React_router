// src/context/ThemeContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    // ✅ Initialisation du thème SANS useEffect + setState
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== "undefined") {
            const stored = window.localStorage.getItem("theme");
            if (stored === "light" || stored === "dark") return stored;

            // Optionnel : respecter le thème système
            if (window.matchMedia?.("(prefers-color-scheme: light)").matches) {
                return "light";
            }
        }
        return "dark";
    });

    // Appliquer le thème sur <body> et l'enregistrer
    useEffect(() => {
        if (typeof document === "undefined") return;

        document.body.classList.remove("theme-light", "theme-dark");
        document.body.classList.add(`theme-${theme}`);
        window.localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// ⛔ Cette règle est bruyante pour les hooks partagés, on la coupe ici
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return ctx;
}
