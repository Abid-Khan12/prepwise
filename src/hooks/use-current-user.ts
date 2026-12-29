"use client";

import { useSession } from "@/lib/auth-client";
import { isAvatarStyleName } from "@/lib/avatar-options";

function getInitials(name: string, email: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (initials || email[0] || "U").toUpperCase();
}

export function useCurrentUser() {
  const { data: session, isPending, error } = useSession();
  const authUser = session?.user;

  const user = authUser
    ? {
        id: authUser.id,
        name: authUser.name,
        email: authUser.email,
        major: authUser.fieldOfStudy ?? null,
        image: authUser.image ?? null,
        avatarStyle: isAvatarStyleName(authUser.avatarStyle)
          ? authUser.avatarStyle
          : ("lorelei" as const),
        avatarInitials: getInitials(authUser.name, authUser.email),
      }
    : null;

  return {
    user,
    isLoading: isPending,
    isAuthenticated: Boolean(authUser),
    error: error?.message ?? null,
  };
}
