"use client";

import { useTheme } from "next-themes";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();

  function handleToggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      aria-label="Toggle color theme"
      className={cn("text-muted-foreground hover:text-foreground", className)}
    >
      <Sun className="dark:hidden" strokeWidth={1.5} aria-hidden="true" />
      <Moon
        className="hidden dark:block"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </Button>
  );
}
