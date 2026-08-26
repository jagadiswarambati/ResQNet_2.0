"use client";

import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { DataTable, type DataTableColumn } from "@/components/volunteer-ops/data-table";
import { VolunteerStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { useOperationsVolunteers } from "@/hooks/use-operations-data";
import { operationsService } from "@/lib/services/operations-service";
import { useToast } from "@/hooks/use-toast";
import type { Volunteer, VolunteerStatus } from "@/types/volunteer-ops";

const statusOptions: VolunteerStatus[] = ["available", "on_mission", "off_duty", "suspended"];

export default function VolunteerManagementPage() {
  const { data: volunteers, isLoading, error, refetch } = useOperationsVolunteers();
  const { toast } = useToast();

  async function changeStatus(id: string, status: VolunteerStatus) {
    try {
      await operationsService.updateVolunteerStatus(id, status);
      toast({ title: "Status updated" });
      refetch();
    } catch {
      toast({ title: "Couldn't update status", variant: "destructive" });
    }
  }

  const columns: DataTableColumn<Volunteer>[] = [
    {
      key: "name",
      header: "Volunteer",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 text-xs">
            <AvatarFallback>
              {row.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{row.name}</p>
            <p className="text-xs text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
      sortValue: (row) => row.name,
    },
    {
      key: "skills",
      header: "Skills",
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.skills.slice(0, 2).map((s) => (
            <Badge key={s} variant="outline" className="text-xs">
              {s.replace("_", " ")}
            </Badge>
          ))}
          {row.skills.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{row.skills.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <div className="flex items-center gap-2">
          <VolunteerStatusBadge status={row.status} />
          <Select value={row.status} onValueChange={(v) => changeStatus(row.id, v as VolunteerStatus)}>
            <SelectTrigger className="h-7 w-8 border-none bg-transparent p-0 shadow-none [&>svg]:opacity-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ),
      sortValue: (row) => row.status,
    },
    {
      key: "rating",
      header: "Rating",
      render: (row) => (
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {row.rating.toFixed(1)}
        </span>
      ),
      sortValue: (row) => row.rating,
    },
    {
      key: "missions",
      header: "Missions",
      render: (row) => row.missionsCompleted,
      sortValue: (row) => row.missionsCompleted,
    },
    {
      key: "location",
      header: "Location",
      render: (row) => row.location?.city ?? "—",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Volunteer management</h1>
        <p className="text-sm text-muted-foreground">Review volunteer availability, skills, and performance.</p>
      </div>

      {isLoading ? (
        <LoadingState label="Loading volunteers…" />
      ) : error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          rows={volunteers ?? []}
          getRowId={(row) => row.id}
          searchPlaceholder="Search volunteers…"
          searchFilter={(row, q) => row.name.toLowerCase().includes(q) || row.email.toLowerCase().includes(q)}
          emptyTitle="No volunteers found"
          emptyDescription="Volunteers will appear here once they register on the platform."
        />
      )}
    </div>
  );
}
