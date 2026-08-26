"use client";

import { Star } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/volunteer-ops/data-table";
import { PriorityBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { Badge } from "@/components/ui/badge";
import { useMissionHistory } from "@/hooks/use-volunteer-data";
import type { MissionHistoryEntry } from "@/types/volunteer-ops";

const columns: DataTableColumn<MissionHistoryEntry>[] = [
  {
    key: "mission",
    header: "Mission",
    render: (row) => (
      <div>
        <p className="font-medium">{row.missionTitle}</p>
        <p className="text-xs text-muted-foreground">{row.incidentTitle}</p>
      </div>
    ),
    sortValue: (row) => row.missionTitle,
  },
  {
    key: "severity",
    header: "Severity",
    render: (row) => <PriorityBadge severity={row.severity} />,
  },
  {
    key: "status",
    header: "Outcome",
    render: (row) => (
      <Badge variant="outline" className={row.status === "completed" ? "text-emerald-600" : "text-muted-foreground"}>
        {row.status === "completed" ? "Completed" : "Cancelled"}
      </Badge>
    ),
    sortValue: (row) => row.status,
  },
  {
    key: "date",
    header: "Date",
    render: (row) => new Date(row.startedAt).toLocaleDateString(),
    sortValue: (row) => row.startedAt,
  },
  {
    key: "hours",
    header: "Hours",
    render: (row) => `${row.hoursSpent}h`,
    sortValue: (row) => row.hoursSpent,
  },
  {
    key: "rating",
    header: "Rating",
    render: (row) =>
      row.rating ? (
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {row.rating.toFixed(1)}
        </span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
    sortValue: (row) => row.rating ?? 0,
  },
];

export default function VolunteerHistoryPage() {
  const { data, isLoading, error } = useMissionHistory();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Mission history</h1>
        <p className="text-sm text-muted-foreground">A record of every mission you've responded to.</p>
      </div>

      {isLoading ? (
        <LoadingState label="Loading your mission history…" />
      ) : error ? (
        <ErrorState description={error} />
      ) : (
        <DataTable
          columns={columns}
          rows={data ?? []}
          getRowId={(row) => row.id}
          searchPlaceholder="Search mission history…"
          searchFilter={(row, q) => row.missionTitle.toLowerCase().includes(q) || row.incidentTitle.toLowerCase().includes(q)}
          emptyTitle="No missions yet"
          emptyDescription="Once you complete your first mission, it will show up here."
        />
      )}
    </div>
  );
}
