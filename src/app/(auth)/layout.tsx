import { redirect } from "next/navigation";

import { getCurrentSession } from "@/server/lib/session";

export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const session = await getCurrentSession();

  if (session) redirect("/dashboard");

  return children;
}
