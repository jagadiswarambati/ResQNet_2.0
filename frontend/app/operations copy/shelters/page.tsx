"use client";

import { Phone, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ShelterStatusBadge } from "@/components/volunteer-ops/badges";
import { LoadingState, ErrorState, EmptyState } from "@/components/volunteer-ops/states";
import { MapView } from "@/components/volunteer-ops/map-view";
import { useShelters } from "@/hooks/use-operations-data";

export default function ShelterManagementPage() {
  const { data: shelters, isLoading, error, refetch } = useShelters();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Shelter management</h1>
        <p className="text-sm text-muted-foreground">Monitor occupancy and available resources at every shelter.</p>
      </div>

      {isLoading ? (
        <LoadingState label="Loading shelters…" />
      ) : error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : !shelters || shelters.length === 0 ? (
        <EmptyState title="No shelters registered" description="Register a shelter to start tracking capacity." />
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Shelter locations</CardTitle>
            </CardHeader>
            <CardContent>
              <MapView
                markers={shelters.map((s) => ({
                  id: s.id,
                  position: s.location,
                  label: s.name,
                  description: `${s.occupancy}/${s.capacity} occupied`,
                  tone: s.status === "full" ? "high" : s.status === "open" ? "low" : "neutral",
                }))}
                height={320}
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {shelters.map((shelter) => {
              const occupancyPct = Math.round((shelter.occupancy / shelter.capacity) * 100);
              return (
                <Card key={shelter.id}>
                  <CardHeader className="flex flex-row items-start justify-between space-y-0">
                    <div>
                      <CardTitle className="text-base">{shelter.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {shelter.location.address ?? shelter.location.city}
                      </p>
                    </div>
                    <ShelterStatusBadge status={shelter.status} />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Occupancy</span>
                        <span className="font-medium">
                          {shelter.occupancy} / {shelter.capacity} ({occupancyPct}%)
                        </span>
                      </div>
                      <Progress value={occupancyPct} />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {shelter.resourcesAvailable.map((r) => (
                        <Badge key={r} variant="outline" className="text-xs">
                          {r}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {shelter.managerName}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        {shelter.contactPhone}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
