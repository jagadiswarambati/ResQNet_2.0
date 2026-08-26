"use client";

import { useCallback, useEffect, useState } from "react";
import type { Assignment, MissionHistoryEntry, VolunteerProfile, AsyncState } from "@/types/volunteer-ops";
import { volunteerService } from "@/lib/services/volunteer-service";

// In a real app this would come from an auth/session context.
export const CURRENT_VOLUNTEER_ID = "vol-001";

export function useVolunteerAssignments(mode: "active" | "all" = "active") {
  const [state, setState] = useState<AsyncState<Assignment[]>>({ data: null, isLoading: true, error: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const data =
        mode === "active"
          ? await volunteerService.getDashboardAssignments(CURRENT_VOLUNTEER_ID)
          : await volunteerService.getAllAssignments(CURRENT_VOLUNTEER_ID);
      setState({ data, isLoading: false, error: null });
    } catch (err) {
      setState({ data: null, isLoading: false, error: "Couldn't load assignments. Please try again." });
    }
  }, [mode]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refetch: load };
}

export function useAssignmentDetails(assignmentId: string) {
  const [state, setState] = useState<AsyncState<Assignment>>({ data: null, isLoading: true, error: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const data = await volunteerService.getAssignmentById(assignmentId);
      if (!data) {
        setState({ data: null, isLoading: false, error: "Mission not found." });
        return;
      }
      setState({ data, isLoading: false, error: null });
    } catch (err) {
      setState({ data: null, isLoading: false, error: "Couldn't load mission details. Please try again." });
    }
  }, [assignmentId]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refetch: load };
}

export function useMissionHistory() {
  const [state, setState] = useState<AsyncState<MissionHistoryEntry[]>>({ data: null, isLoading: true, error: null });

  useEffect(() => {
    let mounted = true;
    volunteerService
      .getMissionHistory(CURRENT_VOLUNTEER_ID)
      .then((data) => mounted && setState({ data, isLoading: false, error: null }))
      .catch(() => mounted && setState({ data: null, isLoading: false, error: "Couldn't load mission history." }));
    return () => {
      mounted = false;
    };
  }, []);

  return state;
}

export function useVolunteerProfile() {
  const [state, setState] = useState<AsyncState<VolunteerProfile>>({ data: null, isLoading: true, error: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const data = await volunteerService.getProfile(CURRENT_VOLUNTEER_ID);
      setState({ data, isLoading: false, error: null });
    } catch {
      setState({ data: null, isLoading: false, error: "Couldn't load your profile." });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (updates: Partial<VolunteerProfile>) => {
      const data = await volunteerService.updateProfile(CURRENT_VOLUNTEER_ID, updates);
      setState({ data, isLoading: false, error: null });
      return data;
    },
    []
  );

  return { ...state, refetch: load, save };
}
