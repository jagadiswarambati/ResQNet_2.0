import axios from "axios";
import type { Assignment, MissionHistoryEntry, VolunteerProfile } from "@/types/volunteer-ops";
import { mockAssignments, getAssignmentsForVolunteer, getAssignmentById } from "@/lib/mock-data/assignments";
import { mockMissionHistory } from "@/lib/mock-data/missions";
import { mockCurrentVolunteerProfile } from "@/lib/mock-data/volunteers";

// Central Axios instance. Swap NEXT_PUBLIC_API_BASE_URL once the backend is live.
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

// Toggle to false once real endpoints exist. Kept centralized so every
// service function flips over to live data in one place.
const USE_MOCK_DATA = true;

function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const volunteerService = {
  async getDashboardAssignments(volunteerId: string): Promise<Assignment[]> {
    if (USE_MOCK_DATA) return delay(getAssignmentsForVolunteer(volunteerId));
    const { data } = await apiClient.get<Assignment[]>(`/volunteers/${volunteerId}/assignments`);
    return data;
  },

  async getAllAssignments(volunteerId: string): Promise<Assignment[]> {
    if (USE_MOCK_DATA) return delay(getAssignmentsForVolunteer(volunteerId));
    const { data } = await apiClient.get<Assignment[]>(`/volunteers/${volunteerId}/assignments/all`);
    return data;
  },

  async getAssignmentById(assignmentId: string): Promise<Assignment | undefined> {
    if (USE_MOCK_DATA) return delay(getAssignmentById(assignmentId));
    const { data } = await apiClient.get<Assignment>(`/assignments/${assignmentId}`);
    return data;
  },

  async respondToAssignment(
    assignmentId: string,
    action: "accept" | "decline"
  ): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) return delay({ success: true }, 400);
    const { data } = await apiClient.post(`/assignments/${assignmentId}/respond`, { action });
    return data;
  },

  async updateChecklistItem(
    assignmentId: string,
    checklistItemId: string,
    done: boolean
  ): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) return delay({ success: true }, 300);
    const { data } = await apiClient.patch(`/assignments/${assignmentId}/checklist/${checklistItemId}`, { done });
    return data;
  },

  async getMissionHistory(volunteerId: string): Promise<MissionHistoryEntry[]> {
    if (USE_MOCK_DATA) return delay(mockMissionHistory);
    const { data } = await apiClient.get<MissionHistoryEntry[]>(`/volunteers/${volunteerId}/history`);
    return data;
  },

  async getProfile(volunteerId: string): Promise<VolunteerProfile> {
    if (USE_MOCK_DATA) return delay(mockCurrentVolunteerProfile);
    const { data } = await apiClient.get<VolunteerProfile>(`/volunteers/${volunteerId}/profile`);
    return data;
  },

  async updateProfile(volunteerId: string, updates: Partial<VolunteerProfile>): Promise<VolunteerProfile> {
    if (USE_MOCK_DATA) return delay({ ...mockCurrentVolunteerProfile, ...updates });
    const { data } = await apiClient.put<VolunteerProfile>(`/volunteers/${volunteerId}/profile`, updates);
    return data;
  },
};

// Re-exported for convenience where only raw arrays are needed (e.g. SSR mock fallback)
export { mockAssignments };
