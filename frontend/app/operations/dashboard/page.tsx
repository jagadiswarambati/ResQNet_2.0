"use client";

import {
  Activity,
  AlertTriangle,
  Radio,
  Users,
} from "lucide-react";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";

export default function OperationsDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["operations"]}>
      <main className="min-h-screen bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

          {/* Dashboard Header */}
          <div className="flex flex-col gap-5 border-b pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">
                Operations Dashboard
              </p>

              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Disaster Operations Center
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                Monitor incidents, coordinate response resources, and manage
                emergency operations across ResQNet.
              </p>
            </div>

            <Button variant="outline">
              <Radio className="size-4" />
              Live Operations
            </Button>
          </div>

          {/* Quick Overview */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* Active Incidents */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <AlertTriangle className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Active Incidents
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

            {/* Response Teams */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Response Teams
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

            {/* System Activity */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Activity className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                System Activity
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

          </div>

          {/* Placeholder */}
          <div className="mt-8 rounded-2xl border border-dashed bg-card p-8 text-center">
            <h2 className="font-semibold">
              Operations command workspace
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
              Incident monitoring, AI analysis, resource allocation, response
              teams, and real-time operational data will appear here as
              ResQNet modules are integrated.
            </p>
          </div>

        </div>
      </main>
    </ProtectedRoute>
  );
}