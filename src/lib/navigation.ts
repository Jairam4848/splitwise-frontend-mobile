import type { BottomTab } from "@/types/navigation";

export function activeBottomTab(pathname: string): BottomTab {
  if (pathname === "/dashboard") return "Home";
  if (pathname === "/profile" || pathname.startsWith("/profile/")) return "You";
  const section = pathname.split("/").filter(Boolean).at(-1);
  if (section === "expenses") return "Expenses";
  if (section === "settlement" || section === "payments") return "Settle";
  return "Rooms";
}
