"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Plus,
  RotateCcw,
  Settings,
} from "lucide-react";
import { toast } from "sonner";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import { Logo } from "@/components/shared/Logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface DashboardSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function DashboardSidebar({
  onNavigate,
  className,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logoutDemoUser, resetDemoData } = useAppStore();

  const isDashboardActive = pathname === "/dashboard";
  const isStudySetsActive = pathname.startsWith("/study-sets");

  function handleLogout() {
    logoutDemoUser();
    toast.success("Logged out successfully.");
    router.push("/login");
    onNavigate?.();
  }

  function handleResetDemo() {
    resetDemoData();
    toast.success("Demo data reset to defaults.");
    onNavigate?.();
  }

  return (
    <aside
      aria-label="Dashboard sidebar"
      className={cn(
        "flex h-full w-60 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      {/* Top Brand + New Study Set */}
      <div className="flex flex-col gap-5 p-4">
        <Logo href="/dashboard" />

        <Button
          render={<Link href="/study-sets?new=true" />}
          nativeButton={false}
          onClick={onNavigate}
          className="min-h-10 w-full transition-transform active:scale-[0.98]"
        >
          <Plus data-icon="inline-start" strokeWidth={1.5} aria-hidden="true" />
          New Study Set
        </Button>
      </div>

      {/* Navigation Links */}
      <nav
        aria-label="Workspace navigation"
        className="flex flex-1 flex-col gap-1 px-3"
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className={cn(
            "flex min-h-10 items-center gap-2.5 rounded-lg border px-3 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            isDashboardActive
              ? "border-border bg-card text-foreground"
              : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          <LayoutDashboard
            className="size-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Dashboard
        </Link>

        <Link
          href="/study-sets"
          onClick={onNavigate}
          className={cn(
            "flex min-h-10 items-center gap-2.5 rounded-lg border px-3 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            isStudySetsActive
              ? "border-border bg-card text-foreground"
              : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          <FolderOpen
            className="size-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Study Sets
        </Link>
      </nav>

      {/* Bottom User Profile Dropdown */}
      <div className="border-t border-border p-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
            }
          >
            <Avatar className="size-9 border border-border">
              <AvatarFallback className="bg-muted text-xs font-semibold text-foreground">
                {user.avatarInitials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {user.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user.major}
              </p>
            </div>
            <Settings
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">
                  {user.name}
                </span>
                <span className="text-xs font-normal text-muted-foreground">
                  {user.plan}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={handleResetDemo}>
                <RotateCcw strokeWidth={1.5} aria-hidden="true" />
                Reset Demo Data
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                <LogOut strokeWidth={1.5} aria-hidden="true" />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
