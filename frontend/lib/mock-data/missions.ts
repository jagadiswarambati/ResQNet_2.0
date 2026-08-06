import type { MissionHistoryEntry, Resource, Shelter, ReportItem, TimeSeriesPoint, AnalyticsSummary } from "@/types/volunteer-ops";

export const mockMissionHistory: MissionHistoryEntry[] = [
  {
    id: "hist-201",
    missionTitle: "Cyclone shelter setup — Ameerpet",
    incidentTitle: "Cyclone warning — Ameerpet ward",
    status: "completed",
    severity: "high",
    location: { lat: 17.43, lng: 78.44, city: "Hyderabad" },
    startedAt: "2026-07-28T06:00:00Z",
    completedAt: "2026-07-28T14:30:00Z",
    hoursSpent: 8.5,
    feedback: "Handled shelter logistics smoothly under time pressure.",
    rating: 5,
  },
  {
    id: "hist-202",
    missionTitle: "Medical camp support — Malkajgiri",
    incidentTitle: "Dengue outbreak response",
    status: "completed",
    severity: "medium",
    location: { lat: 17.45, lng: 78.53, city: "Hyderabad" },
    startedAt: "2026-07-15T05:00:00Z",
    completedAt: "2026-07-15T13:00:00Z",
    hoursSpent: 8,
    feedback: "Great coordination with medical staff.",
    rating: 4.5,
  },
  {
    id: "hist-203",
    missionTitle: "Search operation — Chevella forest edge",
    incidentTitle: "Missing person report",
    status: "cancelled",
    severity: "medium",
    location: { lat: 17.28, lng: 77.94, city: "Chevella" },
    startedAt: "2026-06-30T04:00:00Z",
    completedAt: "2026-06-30T06:00:00Z",
    hoursSpent: 2,
    feedback: "Called off after person was located by local police.",
  },
  {
    id: "hist-204",
    missionTitle: "Flood relief distribution — Bapughat",
    incidentTitle: "Monsoon flooding — Bapughat",
    status: "completed",
    severity: "critical",
    location: { lat: 17.34, lng: 78.46, city: "Hyderabad" },
    startedAt: "2026-06-12T05:00:00Z",
    completedAt: "2026-06-12T19:00:00Z",
    hoursSpent: 14,
    feedback: "Exceptional stamina and coordination during a long shift.",
    rating: 5,
  },
];

export const mockResources: Resource[] = [
  { id: "res-01", name: "First-aid kits", category: "medical", status: "available", quantity: 148, unit: "kits", location: "Central Warehouse", lastUpdated: "2026-08-04T06:00:00Z", threshold: 50 },
  { id: "res-02", name: "Drinking water (20L cans)", category: "water", status: "low_stock", quantity: 40, unit: "cans", location: "Central Warehouse", lastUpdated: "2026-08-04T05:30:00Z", threshold: 60 },
  { id: "res-03", name: "Emergency food packets", category: "food", status: "available", quantity: 900, unit: "packets", location: "Ameerpet Depot", lastUpdated: "2026-08-04T04:45:00Z", threshold: 300 },
  { id: "res-04", name: "Rescue boats", category: "equipment", status: "allocated", quantity: 3, unit: "boats", location: "Musi Riverbank Depot", lastUpdated: "2026-08-04T05:00:00Z", threshold: 2 },
  { id: "res-05", name: "Shelter tents", category: "shelter_kit", status: "available", quantity: 65, unit: "tents", location: "Central Warehouse", lastUpdated: "2026-08-03T22:00:00Z", threshold: 20 },
  { id: "res-06", name: "4x4 response vehicles", category: "vehicle", status: "allocated", quantity: 5, unit: "vehicles", location: "Vehicle Yard", lastUpdated: "2026-08-04T06:15:00Z", threshold: 3 },
  { id: "res-07", name: "Satellite phones", category: "communication", status: "out_of_stock", quantity: 0, unit: "units", location: "Central Warehouse", lastUpdated: "2026-08-03T19:00:00Z", threshold: 5 },
];

export const mockShelters: Shelter[] = [
  {
    id: "shl-01",
    name: "Ameerpet Community Hall",
    status: "open",
    location: { lat: 17.435, lng: 78.448, city: "Hyderabad" },
    capacity: 300,
    occupancy: 210,
    managerName: "S. Lakshmi",
    contactPhone: "+91 90111 22334",
    resourcesAvailable: ["Food", "Water", "Medical aid"],
    lastUpdated: "2026-08-04T06:00:00Z",
  },
  {
    id: "shl-02",
    name: "Government High School, Bapughat",
    status: "full",
    location: { lat: 17.34, lng: 78.46, city: "Hyderabad" },
    capacity: 150,
    occupancy: 150,
    managerName: "M. Ramesh",
    contactPhone: "+91 90222 33445",
    resourcesAvailable: ["Food", "Water"],
    lastUpdated: "2026-08-04T05:45:00Z",
  },
  {
    id: "shl-03",
    name: "Secunderabad Sports Complex",
    status: "open",
    location: { lat: 17.44, lng: 78.5, city: "Secunderabad" },
    capacity: 500,
    occupancy: 120,
    managerName: "A. Fatima",
    contactPhone: "+91 90333 44556",
    resourcesAvailable: ["Food", "Water", "Medical aid", "Childcare"],
    lastUpdated: "2026-08-04T06:20:00Z",
  },
  {
    id: "shl-04",
    name: "Vikarabad Town Hall",
    status: "closing",
    location: { lat: 17.33, lng: 77.9, city: "Vikarabad" },
    capacity: 100,
    occupancy: 8,
    managerName: "K. Prasad",
    contactPhone: "+91 90444 55667",
    resourcesAvailable: ["Water"],
    lastUpdated: "2026-08-03T21:00:00Z",
  },
];

export const mockReports: ReportItem[] = [
  { id: "rpt-01", title: "Daily Situation Report — Aug 3, 2026", type: "daily", generatedAt: "2026-08-04T00:05:00Z", generatedBy: "Ops Control", fileSizeKb: 812, format: "pdf" },
  { id: "rpt-02", title: "Weekly Volunteer Utilization Report", type: "weekly", generatedAt: "2026-08-03T23:30:00Z", generatedBy: "Ops Control", fileSizeKb: 1420, format: "xlsx" },
  { id: "rpt-03", title: "Incident Log — Flash Flooding (inc-1001)", type: "incident", generatedAt: "2026-08-04T06:50:00Z", generatedBy: "System", fileSizeKb: 340, format: "pdf" },
  { id: "rpt-04", title: "Monthly Shelter Occupancy Summary", type: "monthly", generatedAt: "2026-08-01T09:00:00Z", generatedBy: "Ops Control", fileSizeKb: 980, format: "csv" },
];

export const mockAnalyticsSummary: AnalyticsSummary = {
  totalIncidents: 186,
  activeIncidents: 12,
  resolvedIncidents: 174,
  totalVolunteers: 642,
  activeVolunteers: 118,
  totalMissions: 401,
  avgResponseTimeMinutes: 17,
  sheltersOpen: 3,
  shelterOccupancyRate: 0.63,
};

export const mockIncidentTrend: TimeSeriesPoint[] = [
  { label: "Mon", value: 14 },
  { label: "Tue", value: 22 },
  { label: "Wed", value: 18 },
  { label: "Thu", value: 27 },
  { label: "Fri", value: 21 },
  { label: "Sat", value: 30 },
  { label: "Sun", value: 12 },
];

export const mockVolunteerUtilization: TimeSeriesPoint[] = [
  { label: "Available", value: 2 },
  { label: "On mission", value: 2 },
  { label: "Off duty", value: 1 },
  { label: "Suspended", value: 1 },
];
