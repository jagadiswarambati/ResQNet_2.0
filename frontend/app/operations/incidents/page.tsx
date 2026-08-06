"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { DataTable, type DataTableColumn } from "@/components/volunteer-ops/data-table";
import { PriorityBadge, IncidentStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { AssignmentDialog } from "@/components/volunteer-ops/assignment-dialog";
import { useIncidents, useOperationsVolunteers } from "@/hooks/use-operations-data";
import type { Incident, Severity } from "@/types/volunteer-ops";

const severityOptions: { value: Severity | "all"; label: string }[] = [
  { value: "all", label: "All severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function IncidentQueuePage() {
  const { data: incidents, isLoading, error, refetch } = useIncidents();
  const { data: volunteers } = useOperationsVolunteers();
  const [severityFilter, setSeverityFilter] = useState<Severity | "all">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | undefined>();

  const filtered = (incidents ?? []).filter((i) => severityFilter === "all" || i.severity === severityFilter);

  const columns: DataTableColumn<Incident>[] = [
    {
      key: "title",
      header: "Incident",
      render: (row) => (
        <div>
          <p className="font-medium">{row.title}</p>
          <p className="text-xs text-muted-foreground">{row.category}</p>
        </div>
      ),
      sortValue: (row) => row.title,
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
      render: (row) => <IncidentStatusBadge status={row.status} />,
      sortValue: (row) => row.status,
    },
    {
      key: "location",
      header: "Location",
      render: (row) => row.location.address ?? row.location.city ?? "—",
    },
    {
      key: "affected",
      header: "Affected",
      render: (row) => row.affectedCount ?? "—",
      sortValue: (row) => row.affectedCount ?? 0,
    },
    {
      key: "reported",
      header: "Reported",
      render: (row) => new Date(row.reportedAt).toLocaleString(),
      sortValue: (row) => row.reportedAt,
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedIncidentId(row.id);
            setDialogOpen(true);
          }}
        >
          Assign
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Incident queue</h1>
          <p className="text-sm text-muted-foreground">Triage and dispatch responses to reported incidents.</p>
        </div>
        <Button
          onClick={() => {
            setSelectedIncidentId(undefined);
            setDialogOpen(true);
          }}
        >
          <Plus className="mr-1.5 h-4 w-4" />
          New assignment
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Select value={severityFilter} onValueChange={(v) => setSeverityFilter(v as Severity | "all")}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {severityOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <LoadingState label="Loading incidents…" />
      ) : error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          rows={filtered}
          getRowId={(row) => row.id}
          searchPlaceholder="Search incidents…"
          searchFilter={(row, q) => row.title.toLowerCase().includes(q) || row.category.toLowerCase().includes(q)}
          emptyTitle="No incidents match this filter"
          emptyDescription="Try a different severity filter, or check back once new incidents are reported."
        />
      )}

      <AssignmentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        incidents={incidents ?? []}
        volunteers={volunteers ?? []}
        defaultIncidentId={selectedIncidentId}
        onCreated={refetch}
      />
    </div>
  );
}
