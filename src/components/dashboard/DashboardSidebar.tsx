"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useQueryClient } from "@tanstack/react-query";
import {
  FolderOpen,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Settings,
  UserPen,
} from "lucide-react";
import { toast } from "sonner";

import { PasswordForm } from "@/components/dashboard/forms/password-form";
import { ProfileForm } from "@/components/dashboard/forms/profile-form";
import { AppDialog } from "@/components/shared/app-dialog";
import { Logo } from "@/components/shared/Logo";
import { CreateStudySetButton } from "@/components/study-sets/create-study-set-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { getAvatarUrl } from "@/lib/avatar-options";
import { cn } from "@/lib/utils";

import { ConfirmDialog } from "../shared/confirm-dialog";

export interface DashboardSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/study-sets", label: "Study Sets", icon: FolderOpen },
];

export function DashboardSidebar({
  onNavigate,
  className,
}: DashboardSidebarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, error } = useCurrentUser();

  async function handleLogout() {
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
      <div className="flex flex-col gap-5 p-4 pb-2">
        <Logo href="/dashboard" />

        <CreateStudySetButton className="w-full" />
      </div>

      <nav
        aria-label="Workspace navigation"
        className="flex flex-1 flex-col gap-2 p-4"
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;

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
            <>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      size={"lg"}
                      variant={"outline"}
                      className="min-h-13 w-full gap-3 rounded-lg px-2 text-left"
                    />
                  }
                >
                  <Avatar className="size-9 border border-border">
                    <AvatarImage
                      src={
                        user.image ?? getAvatarUrl(user.avatarStyle, user.id)
                      }
                      alt=""
                    />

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
                <DropdownMenuContent
                  side="top"
                  align="start"
                  className="lg:w-54"
                  sideOffset={10}
                >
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
                    <DropdownMenuItem onClick={() => setIsProfileOpen(true)}>
                      <UserPen strokeWidth={1.5} aria-hidden="true" />
                      Edit profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setIsPasswordOpen(true)}>
                      <KeyRound strokeWidth={1.5} aria-hidden="true" />
                      Change password
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      variant="destructive"
                      closeOnClick={false}
                      onClick={() => setIsLogoutOpen(true)}
                    >
                      <LogOut
                        data-icon="inline-start"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <AppDialog
                title="Edit profile"
                icon={UserPen}
                open={isProfileOpen}
                onOpenChange={setIsProfileOpen}
              >
                <ProfileForm
                  userId={user.id}
                  name={user.name}
                  fieldOfStudy={user.major ?? ""}
                  avatarStyle={user.avatarStyle}
                  onSuccess={() => setIsProfileOpen(false)}
                />
              </AppDialog>
              <AppDialog
                title="Change password"
                icon={KeyRound}
                open={isPasswordOpen}
                onOpenChange={setIsPasswordOpen}
              >
                <PasswordForm onSuccess={() => setIsPasswordOpen(false)} />
              </AppDialog>
              <ConfirmDialog
                open={isLogoutOpen}
                onOpenChange={setIsLogoutOpen}
                loading={isLoggingOut}
                onConfirm={handleLogout}
                title="Log out?"
                description="You'll need to sign in again to access your study sets."
                icon={LogOut}
                confirmLabel="Log out"
                loadingLabel="Logging out..."
              />
            </>
          )
        )}
      </div>
    </aside>
  );
}
