import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { HOW_IT_WORKS_STEPS } from "@/lib/mock-data";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border bg-background px-6 py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <ScrollReveal className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            From PDF to Practice in 3 Steps
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Upload, generate, and start preparing.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <article className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6">
                <span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-muted font-mono text-xs font-medium text-foreground tabular-nums">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
