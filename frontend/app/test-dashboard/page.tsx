"use client";
import {
  AlertTriangle,
  LayoutDashboard,
  MapPin,
  Settings,
} from "lucide-react";

import { DashboardLayout } from "@/components/layout/DashboardLayout";

const testNavigation = [
  {
    title: "Dashboard",
    href: "/test-dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Incidents",
    href: "/test-dashboard/incidents",
    icon: AlertTriangle,
  },
  {
    title: "Locations",
    href: "/test-dashboard/locations",
    icon: MapPin,
  },
  {
    title: "Settings",
    href: "/test-dashboard/settings",
    icon: Settings,
  },
];

export default function TestDashboardPage() {
  return (
    <DashboardLayout items={testNavigation}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Dashboard
          </h1>

          <p className="mt-2 text-muted-foreground">
            ResQNet shared dashboard layout test.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Active Incidents
            </p>
            <p className="mt-2 text-3xl font-bold">12</p>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Available Volunteers
            </p>
            <p className="mt-2 text-3xl font-bold">28</p>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Resolved Today
            </p>
            <p className="mt-2 text-3xl font-bold">7</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}