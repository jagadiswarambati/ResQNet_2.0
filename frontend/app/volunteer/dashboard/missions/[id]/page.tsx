"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PriorityBadge, AssignmentStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { MapView } from "@/components/volunteer-ops/map-view";
import { useAssignmentDetails } from "@/hooks/use-volunteer-data";
import { volunteerService } from "@/lib/services/volunteer-service";
import { useToast } from "@/hooks/use-toast";

export default function MissionDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const { data: assignment, isLoading, error, refetch } = useAssignmentDetails(params.id);
  const [updatingItem, setUpdatingItem] = useState<string | null>(null);

  async function toggleChecklistItem(itemId: string, currentlyDone: boolean) {
    if (!assignment) return;
    setUpdatingItem(itemId);
    try {
      await volunteerService.updateChecklistItem(assignment.id, itemId, !currentlyDone);
      await refetch();
    } catch {
      toast({ title: "Couldn't update checklist", description: "Please try again.", variant: "destructive" });
    } finally {
      setUpdatingItem(null);
    }
  }

  if (isLoading) return <LoadingState label="Loading mission details…" />;
  if (error || !assignment) {
    return <ErrorState description={error ?? "Mission not found."} onRetry={refetch} />;
  }

  const completed = assignment.checklist?.filter((c) => c.done).length ?? 0;
  const total = assignment.checklist?.length ?? 0;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button variant="ghost" size="sm" className="-ml-2 gap-1.5" onClick={() => router.push("/volunteer/assignments")}>
        <ArrowLeft className="h-4 w-4" />
        Back to assignments
      </Button>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{assignment.missionTitle}</h1>
          <p className="text-sm text-muted-foreground">{assignment.incidentTitle}</p>
        </div>
        <div className="flex gap-2">
          <PriorityBadge severity={assignment.severity} />
          <AssignmentStatusBadge status={assignment.status} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {assignment.location.address ?? assignment.location.city ?? "Location pending"}
          </p>
          <MapView
            markers={[
              {
                id: assignment.id,
                position: assignment.location,
                label: assignment.missionTitle,
                description: assignment.location.address,
                tone: assignment.severity,
              },
            ]}
            height={280}
          />
        </CardContent>
      </Card>

      {assignment.instructions && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">{assignment.instructions}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-base">Checklist</CardTitle>
            <CardDescription>
              {total > 0 ? `${completed} of ${total} complete` : "No checklist items for this mission"}
            </CardDescription>
          </div>
        </CardHeader>
        {total > 0 && (
          <CardContent className="space-y-1">
            {assignment.checklist!.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id, item.done)}
                disabled={updatingItem === item.id}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm hover:bg-muted disabled:opacity-60"
              >
                {item.done ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
                )}
                <span className={item.done ? "text-muted-foreground line-through" : ""}>{item.label}</span>
              </button>
            ))}
          </CardContent>
        )}
      </Card>

      {assignment.notes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Field notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{assignment.notes}</p>
          </CardContent>
        </Card>
      )}

      <Separator />

      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4" />
          Need support? Call control room dispatch.
        </div>
        <Button variant="outline" size="sm">
          Call dispatch
        </Button>
      </div>
    </div>
  );
}
