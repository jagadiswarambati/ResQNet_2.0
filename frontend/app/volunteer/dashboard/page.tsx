"use client";

import {
  ClipboardList,
  HeartHandshake,
  MapPin,
  Radio,
} from "lucide-react";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";

export default function VolunteerDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["volunteer"]}>
      <main className="min-h-screen bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

          {/* Dashboard Header */}
          <div className="flex flex-col gap-5 border-b pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">
                Volunteer Dashboard
              </p>

              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Response Mission Center
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                View response missions, coordinate with teams, and support
                communities during emergencies.
              </p>
            </div>

            <Button variant="outline">
              <Radio className="size-4" />
              Availability
            </Button>
          </div>

          {/* Quick Overview */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* Assigned Missions */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ClipboardList className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Assigned Missions
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

            {/* Active Responses */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HeartHandshake className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Active Responses
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

            {/* Nearby Incidents */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="size-5" />
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Nearby Incidents
              </p>

              <p className="mt-1 text-2xl font-bold">
                0
              </p>
            </div>

          </div>

          {/* Placeholder */}
          <div className="mt-8 rounded-2xl border border-dashed bg-card p-8 text-center">
            <h2 className="font-semibold">
              Volunteer response workspace
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
              Mission assignments, incident information, team coordination,
              and volunteer activity will appear here as ResQNet modules are
              integrated.
            </p>
          </div>

        </div>
      </main>
    </ProtectedRoute>
  );
}