"use client";

import { type ReactElement, type ReactNode, useRef, useState } from "react";

import { type LucideIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

type AppDialogProps = {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  trigger?: ReactElement;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  hideHeader?: boolean;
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
  hideHeader,
}: AppDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 640px)");
  const contentRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;

  function handleOpenChange(
    nextOpen: boolean,
    details: { cancel: () => void },
  ) {
    const content = contentRef.current;

    if (!nextOpen && content?.querySelector('form[aria-busy="true"]')) {
      details.cancel();
      content
        .querySelector('[data-slot="dialog-close"], [data-close]')
        ?.animate(
          [
            { transform: "scale(1)", boxShadow: "0 0 0 0 var(--ring)" },
            { transform: "scale(1.25)", boxShadow: "0 0 0 3px var(--ring)" },
            { transform: "scale(1)", boxShadow: "0 0 0 0 var(--ring)" },
          ],
          { duration: 400, iterations: 2 },
        );
      return;
    }

    setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  }

  const heading = (
    <>
      {Icon && <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />}
      {title}
    </>
  );

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        {trigger && <DialogTrigger render={trigger} />}

        <DialogContent
          ref={contentRef}
          className={cn("sm:max-w-md", className)}
        >
          <DialogHeader className={cn(hideHeader && "sr-only")}>
            <DialogTitle className="flex items-center gap-2">
              {heading}
            </DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange} showSwipeHandle>
      {trigger && <DrawerTrigger render={trigger} />}

      <DrawerContent>
        <div ref={contentRef} className="flex flex-1 flex-col">
          <DrawerHeader className={cn(hideHeader && "sr-only")}>
            <DrawerTitle className="flex items-center justify-center gap-2">
              {heading}
            </DrawerTitle>
            {description && (
              <DrawerDescription>{description}</DrawerDescription>
            )}
          </DrawerHeader>

          <div className="size-full flex-1 overflow-y-auto p-4">{children}</div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
