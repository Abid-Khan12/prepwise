import Image from "next/image";

import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { OUTCOME_STATS, TESTIMONIALS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function OutcomesSection() {
  return (
    <section className="border-t border-border bg-muted px-6 py-20 dark:bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <ScrollReveal className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            Make Every Study Session Count
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Practice smarter and see your progress.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
            {OUTCOME_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 p-6 text-center"
              >
                <span
                  className={cn(
                    "text-3xl font-bold tracking-tight tabular-nums md:text-4xl",
                    stat.tone === "primary" && "text-primary",
                    stat.tone === "success" && "text-success",
                    stat.tone === "neutral" && "text-card-foreground",
                  )}
                >
                  {stat.value}
                </span>
                <span className="text-base font-semibold text-card-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.id}>
              <article className="flex h-full flex-col justify-between gap-5 rounded-xl border border-border bg-card p-6">
                <p className="text-sm leading-relaxed text-card-foreground md:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 border-t border-border pt-4">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="size-10 rounded-full border border-border object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-card-foreground">
                      {item.name}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground tabular-nums">
                      {item.meta}
                    </span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
