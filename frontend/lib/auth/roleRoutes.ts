import type { UserRole } from "@/contexts/AuthContext";

export const dashboardRoutes: Record<UserRole, string> = {
  citizen: "/citizen/dashboard",
  volunteer: "/volunteer/dashboard",
  operations: "/operations/dashboard",
};

export function getDashboardRoute(role: UserRole): string {
  return dashboardRoutes[role];
}