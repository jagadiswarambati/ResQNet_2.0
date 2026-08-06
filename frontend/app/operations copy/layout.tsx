import type { Metadata } from "next";
import {
  LayoutDashboard,
  Siren,
  Users,
  ClipboardList,
  Boxes,
  Home,
  BarChart3,
  FileText,
} from "lucide-react";
import { ModuleShell, type ModuleNavItem } from "@/components/volunteer-ops/module-shell";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Operations Console — ResQNet",
  description: "Coordinate incidents, volunteers, resources, and shelters.",
};

const navItems: ModuleNavItem[] = [
  { label: "Dashboard", href: "/operations", icon: LayoutDashboard },
  { label: "Incident queue", href: "/operations/incidents", icon: Siren },
  { label: "Volunteers", href: "/operations/volunteers", icon: Users },
  { label: "Assignments", href: "/operations/assignments", icon: ClipboardList },
  { label: "Resources", href: "/operations/resources", icon: Boxes },
  { label: "Shelters", href: "/operations/shelters", icon: Home },
  { label: "Analytics", href: "/operations/analytics", icon: BarChart3 },
  { label: "Reports", href: "/operations/reports", icon: FileText },
];

export default function OperationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleShell moduleName="Operations Console" navItems={navItems} userName="Ops Control" userRole="Operations Coordinator">
      {children}
      <Toaster />
    </ModuleShell>
  );
}
