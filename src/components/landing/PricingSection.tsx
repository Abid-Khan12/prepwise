"use client";

import { useState } from "react";
import Link from "next/link";

import { Check } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type BillingCycle, PRICING_TIERS } from "@/lib/mock-data";
import {
  fadeUpVariants,
  panelSwapVariants,
  pillHighlightTransition,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  return (
    <section
      id="pricing"
      className="border-t border-border bg-background px-6 py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
        <m.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mx-auto flex max-w-2xl flex-col gap-3 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            Plans for Smarter Studying
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Start free. Upgrade when you need more.
          </p>
        </m.div>

        {/* Monthly / Semester Segmented Toggle */}
        <div
          role="group"
          aria-label="Billing cycle"
          className="relative inline-grid grid-cols-2 rounded-lg border border-border bg-muted p-1"
        >
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md border border-border bg-card"
            animate={{ x: billing === "monthly" ? "0%" : "100%" }}
            transition={pillHighlightTransition}
          />
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
            className={cn(
              "relative z-10 min-h-9 rounded-md px-4 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              billing === "monthly"
                ? "text-card-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("semester")}
            aria-pressed={billing === "semester"}
            className={cn(
              "relative z-10 min-h-9 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              billing === "semester"
                ? "text-card-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Semester (Save 20%)
          </button>
        </div>

        {/* 3 Flat Bordered Tiers */}
        <m.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-3"
        >
          {PRICING_TIERS.map((tier) => {
            const price =
              billing === "monthly" ? tier.monthlyPrice : tier.semesterPrice;
            const period =
              billing === "monthly" ? tier.monthlyPeriod : tier.semesterPeriod;

            return (
              <m.article
                key={tier.id}
                variants={staggerItemVariants}
                className={cn(
                  "flex flex-col justify-between gap-6 rounded-xl bg-card p-6",
                  tier.highlighted
                    ? "border-2 border-primary"
                    : "border border-border",
                )}
              >
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <Badge
                          variant="outline"
                          className="border-primary/25 bg-primary/10 text-primary"
                        >
                          {tier.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>

                  <div className="flex min-h-10 items-baseline gap-1.5">
                    <AnimatePresence mode="wait">
                      <m.div
                        key={`${tier.id}-${billing}`}
                        variants={panelSwapVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="flex items-baseline gap-1.5"
                      >
                        <span className="text-4xl font-bold tracking-tight text-card-foreground tabular-nums">
                          {price}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {period}
                        </span>
                      </m.div>
                    </AnimatePresence>
                  </div>

                  <ul className="flex flex-col gap-2.5 border-t border-border pt-4">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-card-foreground"
                      >
                        <Check
                          className="size-4 shrink-0 text-success"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={tier.highlighted ? "default" : "outline"}
                  size="lg"
                  render={<Link href={tier.href} />}
                  nativeButton={false}
                  className="min-h-11 w-full transition-transform active:scale-[0.98]"
                >
                  {tier.ctaLabel}
                </Button>
              </m.article>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
