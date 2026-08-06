"use client";

import { ClipboardCheck, Clock, Flame, Star } from "lucide-react";
import { StatCard } from "@/components/volunteer-ops/stat-card";
import { MissionCard } from "@/components/volunteer-ops/mission-card";
import { LoadingState, CardSkeletonGrid, ErrorState, EmptyState } from "@/components/volunteer-ops/states";
import { useVolunteerAssignments } from "@/hooks/use-volunteer-data";
import { mockCurrentVolunteerProfile } from "@/lib/mock-data/volunteers";

export default function VolunteerDashboardPage() {
  const { data: assignments, isLoading, error, refetch } = useVolunteerAssignments("active");
  const profile = mockCurrentVolunteerProfile;

  const activeCount = assignments?.filter((a) => a.status === "in_progress" || a.status === "accepted").length ?? 0;
  const pendingCount = assignments?.filter((a) => a.status === "pending").length ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {profile.name.split(" ")[0]}</h1>
        <p className="text-sm text-muted-foreground">Here's what's happening with your missions today.</p>
      </div>

      {isLoading ? (
        <CardSkeletonGrid count={4} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active missions" value={activeCount} icon={Flame} tone="critical" />
          <StatCard label="Pending requests" value={pendingCount} icon={ClipboardCheck} tone="warning" />
          <StatCard label="Hours logged" value={profile.hoursLogged} icon={Clock} />
          <StatCard label="Your rating" value={profile.rating.toFixed(1)} icon={Star} tone="success" />
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Your active assignments</h2>
        </div>

        {isLoading ? (
          <LoadingState label="Loading your assignments…" />
        ) : error ? (
          <ErrorState description={error} onRetry={refetch} />
        ) : !assignments || assignments.length === 0 ? (
          <EmptyState
            title="No active assignments"
            description="You're all caught up. New mission assignments will show up here as soon as they're dispatched."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {assignments.map((a) => (
              <MissionCard key={a.id} assignment={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
