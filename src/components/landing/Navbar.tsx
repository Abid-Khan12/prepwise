"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Menu } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transition-colors duration-200",
        scrolled && "bg-background/95",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Logo href="/" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button
            variant="ghost"
            render={<Link href="/login" />}
            nativeButton={false}
          >
            Log In
          </Button>
          <Button
            render={<Link href="/register" />}
            nativeButton={false}
            className="transition-transform active:scale-[0.98]"
          >
            Start Free
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle className="size-11" />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="size-11 text-foreground"
                />
              }
            >
              <Menu strokeWidth={1.5} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 sm:max-w-xs">
              <SheetHeader className="border-b border-border pb-4">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <Logo href="/" />
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4"
              >
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2.5 border-t border-border p-4">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    Appearance
                  </span>
                  <ThemeToggle className="size-9" />
                </div>
                <SheetClose
                  render={
                    <Button
                      variant="outline"
                      render={<Link href="/login" />}
                      nativeButton={false}
                      className="min-h-11 w-full"
                    />
                  }
                >
                  Log In
                </SheetClose>
                <SheetClose
                  render={
                    <Button
                      render={<Link href="/register" />}
                      nativeButton={false}
                      className="min-h-11 w-full"
                    />
                  }
                >
                  Start Free
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
