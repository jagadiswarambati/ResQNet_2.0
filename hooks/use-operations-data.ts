"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  Incident,
  Volunteer,
  Assignment,
  Resource,
  Shelter,
  ReportItem,
  AnalyticsSummary,
  TimeSeriesPoint,
  AsyncState,
} from "@/types/volunteer-ops";
import { operationsService } from "@/lib/services/operations-service";

function useAsyncResource<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<AsyncState<T>>({ data: null, isLoading: true, error: null });

  const load = useCallback(() => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    fetcher()
      .then((data) => setState({ data, isLoading: false, error: null }))
      .catch(() => setState({ data: null, isLoading: false, error: "Something went wrong loading this data." }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refetch: load };
}

export function useAnalyticsSummary() {
  return useAsyncResource<AnalyticsSummary>(() => operationsService.getAnalyticsSummary());
}

export function useIncidentTrend() {
  return useAsyncResource<TimeSeriesPoint[]>(() => operationsService.getIncidentTrend());
}

export function useVolunteerUtilization() {
  return useAsyncResource<TimeSeriesPoint[]>(() => operationsService.getVolunteerUtilization());
}

export function useIncidents() {
  return useAsyncResource<Incident[]>(() => operationsService.getIncidents());
}

export function useOperationsVolunteers() {
  return useAsyncResource<Volunteer[]>(() => operationsService.getVolunteers());
}

export function useOperationsAssignments() {
  return useAsyncResource<Assignment[]>(() => operationsService.getAssignments());
}

export function useResources() {
  return useAsyncResource<Resource[]>(() => operationsService.getResources());
}

export function useShelters() {
  return useAsyncResource<Shelter[]>(() => operationsService.getShelters());
}

export function useReports() {
  return useAsyncResource<ReportItem[]>(() => operationsService.getReports());
}
