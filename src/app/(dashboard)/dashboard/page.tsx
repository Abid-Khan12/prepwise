import type { Metadata } from "next";

import { DashboardOverviewClient } from "@/components/dashboard/DashboardOverviewClient";

export const metadata: Metadata = {
  title: "Dashboard — PrepWise",
  description:
    "Track your exam readiness, review weak topics, and jump back into your study sets.",
};

export default function DashboardPage() {
  return <DashboardOverviewClient />;
}
