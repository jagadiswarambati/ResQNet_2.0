"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriorityBadge, AssignmentStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, TableSkeleton, ErrorState, EmptyState } from "@/components/volunteer-ops/states";
import { useVolunteerAssignments } from "@/hooks/use-volunteer-data";
import { volunteerService } from "@/lib/services/volunteer-service";
import { useToast } from "@/hooks/use-toast";
import type { Assignment } from "@/types/volunteer-ops";

const TABS = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
] as const;

function matchesTab(a: Assignment, tab: string) {
  if (tab === "pending") return a.status === "pending";
  if (tab === "in_progress") return a.status === "in_progress" || a.status === "accepted";
  return a.status === "completed" || a.status === "cancelled" || a.status === "declined";
}

export default function VolunteerAssignmentsPage() {
  const { data: assignments, isLoading, error, refetch } = useVolunteerAssignments("all");
  const [tab, setTab] = useState<string>("pending");
  const { toast } = useToast();
  const router = useRouter();

  async function respond(id: string, action: "accept" | "decline") {
    try {
      await volunteerService.respondToAssignment(id, action);
      toast({
        title: action === "accept" ? "Assignment accepted" : "Assignment declined",
        description: action === "accept" ? "The mission has been added to your active list." : "Control room has been notified.",
      });
      refetch();
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Assignments</h1>
        <p className="text-sm text-muted-foreground">Review, accept, and track every mission assigned to you.</p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {TABS.map((t) => (
          <TabsContent key={t.value} value={t.value} className="mt-4 space-y-3">
            {isLoading ? (
              <TableSkeleton rows={4} />
            ) : error ? (
              <ErrorState description={error} onRetry={refetch} />
            ) : (
              (() => {
                const filtered = (assignments ?? []).filter((a) => matchesTab(a, t.value));
                if (filtered.length === 0) {
                  return (
                    <EmptyState
                      title={`No ${t.label.toLowerCase()} assignments`}
                      description="Check back later — new assignments appear here as soon as they're dispatched."
                    />
                  );
                }
                return filtered.map((a) => (
                  <Card key={a.id}>
                    <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                      <div className="space-y-1">
                        <CardTitle className="text-base">{a.missionTitle}</CardTitle>
                        <p className="text-sm text-muted-foreground">{a.incidentTitle}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <PriorityBadge severity={a.severity} />
                        <AssignmentStatusBadge status={a.status} />
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm text-muted-foreground">
                        {a.location.address ?? a.location.city ?? "Location pending"}
                      </p>
                      <div className="flex gap-2">
                        {a.status === "pending" && (
                          <>
                            <Button size="sm" variant="outline" onClick={() => respond(a.id, "decline")}>
                              Decline
                            </Button>
                            <Button size="sm" onClick={() => respond(a.id, "accept")}>
                              Accept
                            </Button>
                          </>
                        )}
                        <Button size="sm" variant="secondary" onClick={() => router.push(`/volunteer/missions/${a.id}`)}>
                          View details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ));
              })()
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
