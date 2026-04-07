"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import useHasMounted from "@/hooks/useHasMounted"
import { cn } from "@/lib/utils"

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const mounted = useHasMounted()
  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light")
  }

  if (!mounted) return null

  return (
    <button
      id="dark-mode-switcher"
      aria-label="Toggle Theme"
      onClick={toggleTheme}
      className={cn(
        resolvedTheme === "light" ? "bg-neutral-200" : "bg-neutral-700",
        "absolute top-4 right-4 flex w-max cursor-pointer items-center justify-center rounded-xl p-2 text-sm text-neutral-800 md:top-6 md:right-6"
      )}
    >
      {resolvedTheme === "light" ? <Sun /> : <Moon className="text-white" />}
    </button>
  )
}
