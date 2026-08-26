import { apiClient } from "@/lib/services/volunteer-service";
import type {
  Incident,
  Volunteer,
  Assignment,
  Resource,
  Shelter,
  ReportItem,
  AnalyticsSummary,
  TimeSeriesPoint,
} from "@/types/volunteer-ops";
import { mockIncidents, getIncidentById } from "@/lib/mock-data/incidents";
import { mockVolunteers } from "@/lib/mock-data/volunteers";
import { mockAssignments } from "@/lib/mock-data/assignments";
import {
  mockResources,
  mockShelters,
  mockReports,
  mockAnalyticsSummary,
  mockIncidentTrend,
  mockVolunteerUtilization,
} from "@/lib/mock-data/missions";

const USE_MOCK_DATA = true;

function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const operationsService = {
  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    if (USE_MOCK_DATA) return delay(mockAnalyticsSummary);
    const { data } = await apiClient.get<AnalyticsSummary>("/operations/analytics/summary");
    return data;
  },

  async getIncidentTrend(): Promise<TimeSeriesPoint[]> {
    if (USE_MOCK_DATA) return delay(mockIncidentTrend);
    const { data } = await apiClient.get<TimeSeriesPoint[]>("/operations/analytics/incident-trend");
    return data;
  },

  async getVolunteerUtilization(): Promise<TimeSeriesPoint[]> {
    if (USE_MOCK_DATA) return delay(mockVolunteerUtilization);
    const { data } = await apiClient.get<TimeSeriesPoint[]>("/operations/analytics/volunteer-utilization");
    return data;
  },

  async getIncidents(): Promise<Incident[]> {
    if (USE_MOCK_DATA) return delay(mockIncidents);
    const { data } = await apiClient.get<Incident[]>("/operations/incidents");
    return data;
  },

  async getIncidentById(id: string): Promise<Incident | undefined> {
    if (USE_MOCK_DATA) return delay(getIncidentById(id));
    const { data } = await apiClient.get<Incident>(`/operations/incidents/${id}`);
    return data;
  },

  async updateIncidentStatus(id: string, status: Incident["status"]): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) return delay({ success: true }, 350);
    const { data } = await apiClient.patch(`/operations/incidents/${id}/status`, { status });
    return data;
  },

  async getVolunteers(): Promise<Volunteer[]> {
    if (USE_MOCK_DATA) return delay(mockVolunteers);
    const { data } = await apiClient.get<Volunteer[]>("/operations/volunteers");
    return data;
  },

  async updateVolunteerStatus(id: string, status: Volunteer["status"]): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) return delay({ success: true }, 300);
    const { data } = await apiClient.patch(`/operations/volunteers/${id}/status`, { status });
    return data;
  },

  async getAssignments(): Promise<Assignment[]> {
    if (USE_MOCK_DATA) return delay(mockAssignments);
    const { data } = await apiClient.get<Assignment[]>("/operations/assignments");
    return data;
  },

  async createAssignment(payload: {
    incidentId: string;
    volunteerId: string;
    missionTitle: string;
    instructions?: string;
    dueAt?: string;
  }): Promise<Assignment> {
    if (USE_MOCK_DATA) {
      const incident = getIncidentById(payload.incidentId);
      const volunteer = mockVolunteers.find((v) => v.id === payload.volunteerId);
      const created: Assignment = {
        id: `asn-${Math.floor(Math.random() * 9000 + 1000)}`,
        missionTitle: payload.missionTitle,
        incidentId: payload.incidentId,
        incidentTitle: incident?.title ?? "Unknown incident",
        volunteerId: payload.volunteerId,
        volunteerName: volunteer?.name ?? "Unknown volunteer",
        status: "pending",
        severity: incident?.severity ?? "medium",
        location: incident?.location ?? { lat: 0, lng: 0 },
        assignedAt: new Date().toISOString(),
        dueAt: payload.dueAt,
        instructions: payload.instructions,
        requiredSkills: [],
        checklist: [],
      };
      return delay(created, 400);
    }
    const { data } = await apiClient.post<Assignment>("/operations/assignments", payload);
    return data;
  },

  async getResources(): Promise<Resource[]> {
    if (USE_MOCK_DATA) return delay(mockResources);
    const { data } = await apiClient.get<Resource[]>("/operations/resources");
    return data;
  },

  async updateResourceQuantity(id: string, quantity: number): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) return delay({ success: true }, 300);
    const { data } = await apiClient.patch(`/operations/resources/${id}`, { quantity });
    return data;
  },

  async getShelters(): Promise<Shelter[]> {
    if (USE_MOCK_DATA) return delay(mockShelters);
    const { data } = await apiClient.get<Shelter[]>("/operations/shelters");
    return data;
  },

  async getReports(): Promise<ReportItem[]> {
    if (USE_MOCK_DATA) return delay(mockReports);
    const { data } = await apiClient.get<ReportItem[]>("/operations/reports");
    return data;
  },

  async generateReport(type: ReportItem["type"]): Promise<ReportItem> {
    if (USE_MOCK_DATA) {
      const created: ReportItem = {
        id: `rpt-${Math.floor(Math.random() * 9000 + 1000)}`,
        title: `${type[0].toUpperCase()}${type.slice(1)} report — ${new Date().toLocaleDateString()}`,
        type,
        generatedAt: new Date().toISOString(),
        generatedBy: "You",
        fileSizeKb: Math.floor(Math.random() * 1000 + 200),
        format: "pdf",
      };
      return delay(created, 800);
    }
    const { data } = await apiClient.post<ReportItem>("/operations/reports", { type });
    return data;
  },
};
