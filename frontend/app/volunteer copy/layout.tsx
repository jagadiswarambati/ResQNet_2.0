import type { Metadata } from "next";
import { LayoutDashboard, ClipboardList, History, UserCircle } from "lucide-react";
import { ModuleShell, type ModuleNavItem } from "@/components/volunteer-ops/module-shell";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Volunteer Portal — ResQNet",
  description: "Manage your assignments, missions, and profile.",
};

const navItems: ModuleNavItem[] = [
  { label: "Dashboard", href: "/volunteer", icon: LayoutDashboard },
  { label: "Assignments", href: "/volunteer/assignments", icon: ClipboardList },
  { label: "Mission history", href: "/volunteer/history", icon: History },
  { label: "Profile", href: "/volunteer/profile", icon: UserCircle },
];

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleShell moduleName="Volunteer Portal" navItems={navItems} userName="Ananya Rao" userRole="Field Volunteer">
      {children}
      <Toaster />
    </ModuleShell>
  );
}
