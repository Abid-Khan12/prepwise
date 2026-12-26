"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useQueryClient } from "@tanstack/react-query";
import {
  FolderOpen,
  LayoutDashboard,
  Loader,
  LogOut,
  Plus,
  Settings,
} from "lucide-react";
import { toast } from "sonner";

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
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-current-user";
import { signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export interface DashboardSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/study-sets", label: "Study Sets", icon: FolderOpen },
];

export function DashboardSidebar({
  onNavigate,
  className,
}: DashboardSidebarProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, error } = useCurrentUser();

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        toast.error(error.message ?? "Logout failed. Try again.");
        return;
      }

      toast.success("Logged out successfully");
      queryClient.clear();
      onNavigate?.();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Network error. Check your connection.");
    } finally {
      setIsLoggingOut(false);
    }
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
          render={<Link href="/study-sets" />}
          nativeButton={false}
          onClick={onNavigate}
          className="min-h-10 w-full transition-transform active:scale-[0.98]"
        >
          <Plus data-icon="inline-start" strokeWidth={1.5} aria-hidden="true" />
          New Study Set
        </Button>
      </div>

      <nav
        aria-label="Workspace navigation"
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3"
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-10 items-center gap-2.5 rounded-lg border px-3 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isActive
                  ? "border-border bg-card text-foreground"
                  : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon
                className="size-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom User Profile Dropdown */}
      <div className="border-t border-border p-3">
        {isLoading ? (
          <Skeleton className="h-13 w-full" />
        ) : (
          user && (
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
                    {error
                      ? "Profile unavailable"
                      : user.major || "Add your field of study"}
                  </p>
                </div>
                <Settings
                  className="size-4 shrink-0 text-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="lg:w-54">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-foreground">
                      {user.name}
                    </span>

                    <span className="truncate text-xs font-normal text-muted-foreground">
                      {user.email}
                    </span>

                    <span className="truncate text-xs font-normal text-muted-foreground">
                      {user.major || "No field of study added"}
                    </span>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    variant="destructive"
                    closeOnClick={false}
                    disabled={isLoggingOut}
                    onClick={handleLogout}
                  >
                    {isLoggingOut ? (
                      <Loader
                        data-icon="inline-start"
                        className="animate-spin"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : (
                      <LogOut
                        data-icon="inline-start"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        )}
      </div>
    </aside>
  );
}
