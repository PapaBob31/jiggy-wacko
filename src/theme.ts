import { useEffect, useState } from "react"

export type ThemePreference = "light" | "dark" | "system"

// Keep in sync with the inline script in index.html
const STORAGE_KEY = "theme"
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)")

function readPreference(): ThemePreference {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored === "light" || stored === "dark") return stored
    } catch { /* storage unavailable */ }
    return "system"
}

function applyTheme(preference: ThemePreference) {
    const isDark = preference === "dark" || (preference === "system" && darkQuery().matches)
    document.documentElement.classList.toggle("dark", isDark)
}

export function useTheme() {
    const [preference, setPreference] = useState<ThemePreference>(readPreference)

    useEffect(() => {
        try {
            if (preference === "system") localStorage.removeItem(STORAGE_KEY)
            else localStorage.setItem(STORAGE_KEY, preference)
        } catch { /* storage unavailable */ }

        applyTheme(preference)
        if (preference !== "system") return

        // Follow live OS theme changes while on "system"
        const query = darkQuery()
        const onChange = () => applyTheme("system")
        query.addEventListener("change", onChange)
        return () => query.removeEventListener("change", onChange)
    }, [preference])

    return [preference, setPreference] as const
}
