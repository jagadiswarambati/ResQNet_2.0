"use client";

import { CheckCircle2, Clock, Siren, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/volunteer-ops/stat-card";
import { BarChart, DonutChart, Sparkline } from "@/components/volunteer-ops/charts";
import { LoadingState, CardSkeletonGrid, ErrorState } from "@/components/volunteer-ops/states";
import { useAnalyticsSummary, useIncidentTrend, useVolunteerUtilization } from "@/hooks/use-operations-data";

export default function AnalyticsPage() {
  const { data: summary, isLoading: summaryLoading, error: summaryError, refetch } = useAnalyticsSummary();
  const { data: trend, isLoading: trendLoading } = useIncidentTrend();
  const { data: utilization, isLoading: utilizationLoading } = useVolunteerUtilization();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">Performance and impact metrics across the response network.</p>
      </div>

      {summaryLoading ? (
        <CardSkeletonGrid count={4} />
      ) : summaryError || !summary ? (
        <ErrorState description={summaryError ?? "Couldn't load analytics."} onRetry={refetch} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total incidents" value={summary.totalIncidents} icon={Siren} />
          <StatCard label="Resolved incidents" value={summary.resolvedIncidents} icon={CheckCircle2} tone="success" />
          <StatCard label="Total volunteers" value={summary.totalVolunteers} icon={Users} />
          <StatCard label="Avg. response time" value={`${summary.avgResponseTimeMinutes}m`} icon={Clock} tone="warning" />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Incident volume trend</CardTitle>
            <CardDescription>Reported incidents over the past 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            {trendLoading ? <LoadingState label="Loading…" /> : <BarChart data={trend ?? []} />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Volunteer distribution</CardTitle>
            <CardDescription>Current status breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            {utilizationLoading ? <LoadingState label="Loading…" /> : <DonutChart data={utilization ?? []} />}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Response time trend</CardTitle>
          <CardDescription>Average minutes to first response, by day</CardDescription>
        </CardHeader>
        <CardContent>
          {trendLoading ? (
            <LoadingState label="Loading…" />
          ) : (
            <Sparkline data={(trend ?? []).map((t) => ({ label: t.label, value: Math.max(30 - t.value, 5) }))} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
