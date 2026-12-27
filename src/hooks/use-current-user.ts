"use client";

import { useQuery } from "@tanstack/react-query";

import { authClient } from "@/lib/auth-client";
import { isAvatarStyleName } from "@/lib/avatar-options";
import { api } from "@/lib/axios-client";

type UserProfile = {
  fieldOfStudy: string | null;
};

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
  const session = authClient.useSession();
  const sessionUser = session.data?.user;

  const profileQuery = useQuery({
    queryKey: ["profile", sessionUser?.id],
    queryFn: async ({ signal }) => {
      const { data } = await api.get<{ profile: UserProfile }>("/profile", {
        signal,
      });

      return data.profile;
    },
    enabled: Boolean(sessionUser),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const profile = sessionUser ? (profileQuery.data ?? null) : null;

  const user = sessionUser
    ? {
        id: sessionUser.id,
        name: sessionUser.name,
        email: sessionUser.email,
        major: profile?.fieldOfStudy ?? null,
        avatarStyle: isAvatarStyleName(sessionUser.avatarStyle)
          ? sessionUser.avatarStyle
          : ("lorelei" as const),
        avatarInitials: getInitials(sessionUser.name, sessionUser.email),
      }
    : null;

  return {
    user,
    profile,
    isLoading: session.isPending || profileQuery.isLoading,
    isAuthenticated: Boolean(sessionUser),
    error:
      session.error?.message ??
      (profileQuery.isError ? "Unable to load your profile." : null),
  };
}
