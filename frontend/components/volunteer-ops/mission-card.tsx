import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PriorityBadge, AssignmentStatusBadge } from "@/components/volunteer-ops/badges";
import type { Assignment } from "@/types/volunteer-ops";

function formatDueIn(dueAt?: string) {
  if (!dueAt) return null;
  const diffMs = new Date(dueAt).getTime() - Date.now();
  const diffMin = Math.round(diffMs / 60000);
  if (diffMin <= 0) return "Due now";
  if (diffMin < 60) return `Due in ${diffMin}m`;
  return `Due in ${Math.round(diffMin / 60)}h`;
}

export function MissionCard({ assignment }: { assignment: Assignment }) {
  const dueLabel = formatDueIn(assignment.dueAt);

  return (
    <Card className="transition-colors hover:border-primary/40">
      <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 pb-3">
        <div className="space-y-1">
          <CardTitle className="text-base leading-snug">{assignment.missionTitle}</CardTitle>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {assignment.location.address ?? assignment.location.city ?? "Location pending"}
          </p>
        </div>
        <PriorityBadge severity={assignment.severity} />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <AssignmentStatusBadge status={assignment.status} />
          {dueLabel && (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {dueLabel}
            </span>
          )}
        </div>
        {assignment.instructions && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{assignment.instructions}</p>
        )}
        <div className="flex items-center justify-between pt-1">
          {assignment.checklist && assignment.checklist.length > 0 && (
            <span className="text-xs text-muted-foreground">
              {assignment.checklist.filter((c) => c.done).length}/{assignment.checklist.length} checklist items
            </span>
          )}
          <Button asChild size="sm" variant="secondary" className="ml-auto">
            <Link href={`/volunteer/missions/${assignment.id}`}>View mission</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
