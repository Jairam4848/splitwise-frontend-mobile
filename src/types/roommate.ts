import type { DashboardSummary } from "@/features/dashboard/calculations";

export type Roommate = DashboardSummary["members"][number];
export type RoommateFilter = "all" | "covered" | "pending";
