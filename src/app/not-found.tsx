import Link from "next/link";

import { Home, LayoutDashboard } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import {
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { NotFoundSearch } from "@/components/shared/NotFoundSearch";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Minimal Top Header */}
      <header className="w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <Logo href="/" />
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs font-medium text-muted-foreground tabular-nums sm:inline">
              ERROR 404
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Centered Editorial 404 Container */}
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <StaggerGroup className="flex w-full max-w-lg flex-col items-center gap-6 text-center">
          {/* Minimal Textbook Page Line-Art + 404 Bookmark Pill */}
          <StaggerItem>
            <div className="relative flex h-44 w-48 items-center justify-center">
              <svg
                viewBox="0 0 192 176"
                fill="none"
                className="h-44 w-48"
                aria-hidden="true"
              >
                <rect
                  x="28"
                  y="18"
                  width="136"
                  height="142"
                  rx="10"
                  className="fill-card stroke-border"
                  strokeWidth="1.5"
                />
                <line
                  x1="52"
                  y1="18"
                  x2="52"
                  y2="160"
                  className="stroke-border"
                  strokeWidth="1"
                />
                <line
                  x1="64"
                  y1="44"
                  x2="112"
                  y2="44"
                  className="stroke-muted-foreground"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="64"
                  y1="56"
                  x2="144"
                  y2="56"
                  className="stroke-border"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="64"
                  y1="68"
                  x2="132"
                  y2="68"
                  className="stroke-border"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <rect
                  x="64"
                  y="84"
                  width="80"
                  height="36"
                  rx="6"
                  className="fill-muted stroke-muted-foreground"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="96"
                  y1="102"
                  x2="112"
                  y2="102"
                  className="stroke-muted-foreground"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="64"
                  y1="134"
                  x2="140"
                  y2="134"
                  className="stroke-border"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="64"
                  y1="144"
                  x2="118"
                  y2="144"
                  className="stroke-border"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M126 10 H150 V48 L138 40 L126 48 V10 Z"
                  className="fill-highlight/15 stroke-highlight"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>

              <Badge
                variant="outline"
                className="absolute top-3 right-3 border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums"
              >
                404
              </Badge>
            </div>
          </StaggerItem>

          {/* Heading & Subtext */}
          <StaggerItem className="flex flex-col gap-2.5">
            <h1 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
              This page isn&apos;t on the syllabus.
            </h1>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
              This page isn&apos;t here. It may have moved or the link is
              incorrect.
            </p>
          </StaggerItem>

          {/* Quick-Search Bar */}
          <StaggerItem className="flex w-full justify-center">
            <NotFoundSearch />
          </StaggerItem>

          {/* Actions */}
          <StaggerItem className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row">
            <Button
              size="lg"
              render={<Link href="/" />}
              nativeButton={false}
              className="min-h-11 w-full px-5 transition-transform active:scale-[0.98] sm:w-auto"
            >
              <Home
                data-icon="inline-start"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Back to Home
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/dashboard" />}
              nativeButton={false}
              className="min-h-11 w-full bg-card px-5 transition-transform hover:bg-accent active:scale-[0.98] sm:w-auto dark:bg-card"
            >
              <LayoutDashboard
                data-icon="inline-start"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Back to Dashboard
            </Button>
          </StaggerItem>
        </StaggerGroup>
      </main>
    </div>
  );
}
