import Link from "next/link";

import { BookOpen } from "lucide-react";

import { cn } from "@/lib/utils";

export interface LogoProps {
  href?: string;
  className?: string;
  iconOnly?: boolean;
}

export function Logo({ href = "/", className, iconOnly = false }: LogoProps) {
  const content = (
    <>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <BookOpen className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
      {!iconOnly && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          PrepWise
        </span>
      )}
    </>
  );

  if (!href) {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
        className,
      )}
      aria-label={iconOnly ? "PrepWise home" : undefined}
    >
      {content}
    </Link>
  );
}
