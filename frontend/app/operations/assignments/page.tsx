"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/volunteer-ops/data-table";
import { PriorityBadge, AssignmentStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { AssignmentDialog } from "@/components/volunteer-ops/assignment-dialog";
import { useOperationsAssignments, useIncidents, useOperationsVolunteers } from "@/hooks/use-operations-data";
import type { Assignment } from "@/types/volunteer-ops";

const columns: DataTableColumn<Assignment>[] = [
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
    key: "volunteer",
    header: "Volunteer",
    render: (row) => row.volunteerName,
    sortValue: (row) => row.volunteerName,
  },
  {
    key: "severity",
    header: "Severity",
    render: (row) => <PriorityBadge severity={row.severity} />,
    sortValue: (row) => ({ critical: 3, high: 2, medium: 1, low: 0 }[row.severity]),
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <AssignmentStatusBadge status={row.status} />,
    sortValue: (row) => row.status,
  },
  {
    key: "assignedAt",
    header: "Assigned",
    render: (row) => new Date(row.assignedAt).toLocaleString(),
    sortValue: (row) => row.assignedAt,
  },
  {
    key: "due",
    header: "Due",
    render: (row) => (row.dueAt ? new Date(row.dueAt).toLocaleString() : "—"),
    sortValue: (row) => row.dueAt ?? "",
  },
];

export default function AssignmentManagementPage() {
  const { data: assignments, isLoading, error, refetch } = useOperationsAssignments();
  const { data: incidents } = useIncidents();
  const { data: volunteers } = useOperationsVolunteers();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Assignment management</h1>
          <p className="text-sm text-muted-foreground">Track every mission dispatched to volunteers.</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-1.5 h-4 w-4" />
          New assignment
        </Button>
      </div>

      {isLoading ? (
        <LoadingState label="Loading assignments…" />
      ) : error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          rows={assignments ?? []}
          getRowId={(row) => row.id}
          searchPlaceholder="Search assignments…"
          searchFilter={(row, q) =>
            row.missionTitle.toLowerCase().includes(q) || row.volunteerName.toLowerCase().includes(q)
          }
          emptyTitle="No assignments yet"
          emptyDescription="Create your first assignment to dispatch a volunteer to an incident."
        />
      )}

      <AssignmentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        incidents={incidents ?? []}
        volunteers={volunteers ?? []}
        onCreated={refetch}
      />
    </div>
  );
}
