export type BottomTab = "Home" | "Rooms" | "Expenses" | "Settle" | "You";

export type DashboardNavigationActions = {
  onHome: () => void;
  onSettle: () => void;
};
