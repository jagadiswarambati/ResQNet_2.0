"use client";

import { Siren, Users, Clock, Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/volunteer-ops/stat-card";
import { BarChart, DonutChart } from "@/components/volunteer-ops/charts";
import { MapView } from "@/components/volunteer-ops/map-view";
import { PriorityBadge, IncidentStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, CardSkeletonGrid, ErrorState, EmptyState } from "@/components/volunteer-ops/states";
import {
  useAnalyticsSummary,
  useIncidentTrend,
  useVolunteerUtilization,
  useIncidents,
} from "@/hooks/use-operations-data";

export default function OperationsDashboardPage() {
  const { data: summary, isLoading: summaryLoading, error: summaryError, refetch: refetchSummary } = useAnalyticsSummary();
  const { data: trend, isLoading: trendLoading } = useIncidentTrend();
  const { data: utilization, isLoading: utilizationLoading } = useVolunteerUtilization();
  const { data: incidents, isLoading: incidentsLoading, error: incidentsError, refetch: refetchIncidents } = useIncidents();

  const activeIncidents = (incidents ?? []).filter((i) => i.status !== "resolved" && i.status !== "closed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Operations overview</h1>
        <p className="text-sm text-muted-foreground">Live status across incidents, volunteers, and shelters.</p>
      </div>

      {summaryLoading ? (
        <CardSkeletonGrid count={4} />
      ) : summaryError || !summary ? (
        <ErrorState description={summaryError ?? "Couldn't load the summary."} onRetry={refetchSummary} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active incidents" value={summary.activeIncidents} icon={Siren} tone="critical" />
          <StatCard label="Active volunteers" value={summary.activeVolunteers} icon={Users} tone="success" />
          <StatCard
            label="Avg. response time"
            value={`${summary.avgResponseTimeMinutes}m`}
            icon={Clock}
            tone="warning"
          />
          <StatCard
            label="Shelter occupancy"
            value={`${Math.round(summary.shelterOccupancyRate * 100)}%`}
            icon={Home}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Incidents this week</CardTitle>
            <CardDescription>Reported incidents by day</CardDescription>
          </CardHeader>
          <CardContent>
            {trendLoading ? <LoadingState label="Loading trend…" /> : <BarChart data={trend ?? []} />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Volunteer status</CardTitle>
            <CardDescription>Current distribution</CardDescription>
          </CardHeader>
          <CardContent>
            {utilizationLoading ? (
              <LoadingState label="Loading…" />
            ) : (
              <DonutChart data={utilization ?? []} />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active incident map</CardTitle>
          <CardDescription>Live locations of unresolved incidents</CardDescription>
        </CardHeader>
        <CardContent>
          {incidentsLoading ? (
            <LoadingState label="Loading map…" />
          ) : incidentsError ? (
            <ErrorState description={incidentsError} onRetry={refetchIncidents} />
          ) : activeIncidents.length === 0 ? (
            <EmptyState title="No active incidents" description="All clear — nothing currently needs a response." />
          ) : (
            <MapView
              markers={activeIncidents.map((i) => ({
                id: i.id,
                position: i.location,
                label: i.title,
                description: i.location.address,
                tone: i.severity,
              }))}
              height={340}
            />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Highest priority incidents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {incidentsLoading ? (
            <LoadingState label="Loading incidents…" />
          ) : incidentsError ? (
            <ErrorState description={incidentsError} onRetry={refetchIncidents} />
          ) : activeIncidents.length === 0 ? (
            <EmptyState title="No active incidents" />
          ) : (
            activeIncidents
              .slice()
              .sort((a, b) => severityRank(b.severity) - severityRank(a.severity))
              .slice(0, 5)
              .map((incident) => (
                <div key={incident.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{incident.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {incident.location.address ?? incident.location.city}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <PriorityBadge severity={incident.severity} />
                    <IncidentStatusBadge status={incident.status} />
                  </div>
                </div>
              ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function severityRank(severity: "critical" | "high" | "medium" | "low") {
  return { critical: 3, high: 2, medium: 1, low: 0 }[severity];
}
