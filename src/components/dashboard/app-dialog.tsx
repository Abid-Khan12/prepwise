"use client";

import {
  ComponentProps,
  type ReactElement,
  type ReactNode,
  useRef,
} from "react";

import type { LucideIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type AppDialogProps = {
  title: string;
  description?: string;
  icon?: LucideIcon;
  trigger?: ReactElement;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export function AppDialog({
  title,
  description,
  icon: Icon,
  trigger,
  children,
  open,
  onOpenChange,
  className,
}: AppDialogProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleOpenChange: NonNullable<
    ComponentProps<typeof Dialog>["onOpenChange"]
  > = (nextOpen, details) => {
    const content = contentRef.current;

    if (!nextOpen && content?.querySelector('form[aria-busy="true"]')) {
      details.cancel();
      content.querySelector('[data-slot="dialog-close"]')?.animate(
        [
          { transform: "scale(1)", boxShadow: "0 0 0 0 var(--ring)" },
          { transform: "scale(1.25)", boxShadow: "0 0 0 3px var(--ring)" },
          { transform: "scale(1)", boxShadow: "0 0 0 0 var(--ring)" },
        ],
        { duration: 400, iterations: 2 },
      );
      return;
    }

    onOpenChange?.(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger render={trigger} />}

      <DialogContent ref={contentRef} className={cn("sm:max-w-md", className)}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {Icon && (
              <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            {title}
          </DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
