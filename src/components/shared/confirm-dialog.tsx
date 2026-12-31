"use client";

import type { LucideIcon} from "lucide-react";
import { Loader, Trash2 } from "lucide-react";

import { AppDialog } from "@/components/shared/app-dialog";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  loading?: boolean;
  title?: string;
  description?: string;
  icon?: LucideIcon;
  confirmLabel?: string;
  loadingLabel?: string;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Confirm delete",
  description = "This action can't be undone.",
  icon: Icon = Trash2,
  confirmLabel = "Delete",
  loadingLabel = "Deleting...",
}: ConfirmDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 640px)");

  return (
    <AppDialog
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      hideHeader
      className="sm:max-w-sm"
    >
      <form
        aria-busy={loading}
        className="flex flex-col items-center gap-4 text-center"
        onSubmit={(event) => {
          event.preventDefault();
          onConfirm();
        }}
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </div>

        <div aria-hidden="true" className="space-y-1">
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="grid w-full gap-2 sm:grid-cols-2">
          {isDesktop && (
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
          )}
          <Button type="submit" variant="destructive" disabled={loading}>
            {loading && <Loader className="animate-spin" aria-hidden="true" />}
            {loading ? loadingLabel : confirmLabel}
          </Button>
        </div>
      </form>
    </AppDialog>
  );
}
