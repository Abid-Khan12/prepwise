"use client";

import { type ChangeEvent, useRef, useState } from "react";

import {
  FileText,
  FolderOpen,
  Loader2,
  PanelLeftClose,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

import { Checkbox } from "@/components/ui/checkbox";
import { processPdfUploadRequest } from "@/lib/services/workspace";
import { cn } from "@/lib/utils";
import type { PdfSource } from "@/types/types";

export interface SourcesPanelProps {
  sources: PdfSource[];
  highlightedSourceId: string | null;
  onToggleSource: (sourceId: string) => void;
  onUploadSource: (fileName: string, pages: number) => void;
  onCollapse?: () => void;
  className?: string;
}

export function SourcesPanel({
  sources,
  highlightedSourceId,
  onToggleSource,
  onUploadSource,
  onCollapse,
  className,
}: SourcesPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const activeCount = sources.filter((s) => s.activeInContext).length;
  const totalPages = sources.reduce((sum, s) => sum + s.pages, 0);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const res = await processPdfUploadRequest(file.name);
      if (res.success) {
        onUploadSource(file.name, Math.floor(Math.random() * 24) + 12);
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <aside
      aria-label="Study materials and PDF sources"
      className={cn(
        "flex h-full flex-col border-r border-border bg-background",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FolderOpen
            className="size-4 text-muted-foreground"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Study Materials
        </div>
        {onCollapse && (
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse sources panel"
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <PanelLeftClose
              className="size-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Upload Dropzone Button */}
      <div className="px-4 pb-4">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={(event) => void handleFileChange(event)}
          className="hidden"
          aria-label="Upload PDF file"
        />
        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-60"
        >
          {isUploading ? (
            <Loader2
              className="size-4 animate-spin text-primary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ) : (
            <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
          )}
          {isUploading ? "Indexing PDF..." : "Upload PDF"}
        </button>
      </div>

      {/* Source Checklist */}
      <div className="flex items-center justify-between px-4 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
        <span>AI Study Context</span>
        <span className="tabular-nums">
          {activeCount} of {sources.length} Active
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 pb-4">
        {sources.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card p-4 text-center">
            <FileText
              className="mx-auto size-5 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="mt-2 text-xs font-medium text-foreground">
              No PDFs yet
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Upload a lecture PDF to start chatting with citations.
            </p>
          </div>
        ) : (
          sources.map((src) => {
            const isHighlighted = highlightedSourceId === src.id;
            return (
              <label
                key={src.id}
                id={`source-${src.id}`}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors duration-200",
                  isHighlighted
                    ? "border-highlight bg-highlight/15"
                    : "border-border bg-card hover:bg-accent/50",
                )}
              >
                <Checkbox
                  checked={src.activeInContext}
                  onCheckedChange={() => onToggleSource(src.id)}
                  className="mt-0.5"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-card-foreground">
                    {src.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                    {src.pages} Pages · Analyzed
                  </p>
                </div>
              </label>
            );
          })
        )}
      </div>

      {/* Bottom Summary */}
      <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs">
        <span className="text-muted-foreground tabular-nums">
          {totalPages} Pages Total
        </span>
        <span className="font-medium text-primary">PDF Citations On</span>
      </div>
    </aside>
  );
}
