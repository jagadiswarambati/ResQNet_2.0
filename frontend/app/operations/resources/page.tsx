"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/volunteer-ops/data-table";
import { ResourceStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { useResources } from "@/hooks/use-operations-data";
import { operationsService } from "@/lib/services/operations-service";
import { useToast } from "@/hooks/use-toast";
import type { Resource, ResourceCategory } from "@/types/volunteer-ops";

const categoryLabels: Record<ResourceCategory, string> = {
  medical: "Medical",
  food: "Food",
  water: "Water",
  shelter_kit: "Shelter kit",
  vehicle: "Vehicle",
  equipment: "Equipment",
  communication: "Communication",
};

export default function ResourceManagementPage() {
  const { data: resources, isLoading, error, refetch } = useResources();
  const { toast } = useToast();
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function adjustQuantity(resource: Resource, delta: number) {
    const next = Math.max(0, resource.quantity + delta);
    setPendingId(resource.id);
    try {
      await operationsService.updateResourceQuantity(resource.id, next);
      refetch();
    } catch {
      toast({ title: "Couldn't update quantity", variant: "destructive" });
    } finally {
      setPendingId(null);
    }
  }

  const lowStockCount = (resources ?? []).filter((r) => r.status === "low_stock" || r.status === "out_of_stock").length;

  const columns: DataTableColumn<Resource>[] = [
    {
      key: "name",
      header: "Resource",
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-muted-foreground">{row.location}</p>
        </div>
      ),
      sortValue: (row) => row.name,
    },
    {
      key: "category",
      header: "Category",
      render: (row) => <Badge variant="outline">{categoryLabels[row.category]}</Badge>,
      sortValue: (row) => row.category,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <ResourceStatusBadge status={row.status} />,
      sortValue: (row) => row.status,
    },
    {
      key: "quantity",
      header: "Quantity",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7"
            disabled={pendingId === row.id}
            onClick={() => adjustQuantity(row, -10)}
          >
            <Minus className="h-3.5 w-3.5" />
          </Button>
          <span className="w-16 text-center text-sm tabular-nums">
            {row.quantity} {row.unit}
          </span>
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7"
            disabled={pendingId === row.id}
            onClick={() => adjustQuantity(row, 10)}
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
      sortValue: (row) => row.quantity,
    },
    {
      key: "updated",
      header: "Last updated",
      render: (row) => new Date(row.lastUpdated).toLocaleString(),
      sortValue: (row) => row.lastUpdated,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Resource management</h1>
        <p className="text-sm text-muted-foreground">Track inventory levels across all depots.</p>
      </div>

      {!isLoading && !error && lowStockCount > 0 && (
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardContent className="flex items-center gap-2 p-4 text-sm">
            <span className="font-medium text-amber-600 dark:text-amber-400">{lowStockCount} resource(s)</span>
            <span className="text-muted-foreground">running low and may need restocking soon.</span>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <LoadingState label="Loading resources…" />
      ) : error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          rows={resources ?? []}
          getRowId={(row) => row.id}
          searchPlaceholder="Search resources…"
          searchFilter={(row, q) => row.name.toLowerCase().includes(q) || row.location.toLowerCase().includes(q)}
          emptyTitle="No resources tracked yet"
          emptyDescription="Add inventory to start tracking availability across depots."
        />
      )}
    </div>
  );
}
