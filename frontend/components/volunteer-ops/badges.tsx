import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type {
  Severity,
  IncidentStatus,
  AssignmentStatus,
  VolunteerStatus,
  ResourceStatus,
  ShelterStatus,
} from "@/types/volunteer-ops";

const severityStyles: Record<Severity, string> = {
  critical: "bg-red-600/15 text-red-600 border-red-600/30 dark:text-red-400",
  high: "bg-orange-500/15 text-orange-600 border-orange-500/30 dark:text-orange-400",
  medium: "bg-amber-400/15 text-amber-600 border-amber-400/30 dark:text-amber-400",
  low: "bg-blue-500/15 text-blue-600 border-blue-500/30 dark:text-blue-400",
};

const severityLabels: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

export function PriorityBadge({ severity, className }: { severity: Severity; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", severityStyles[severity], className)}>
      {severityLabels[severity]}
    </Badge>
  );
}

const incidentStatusStyles: Record<IncidentStatus, string> = {
  reported: "bg-slate-500/15 text-slate-600 border-slate-500/30 dark:text-slate-300",
  verified: "bg-sky-500/15 text-sky-600 border-sky-500/30 dark:text-sky-400",
  assigned: "bg-violet-500/15 text-violet-600 border-violet-500/30 dark:text-violet-400",
  in_progress: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
  resolved: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  closed: "bg-slate-400/15 text-slate-500 border-slate-400/30 dark:text-slate-400",
};

const incidentStatusLabels: Record<IncidentStatus, string> = {
  reported: "Reported",
  verified: "Verified",
  assigned: "Assigned",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

export function IncidentStatusBadge({ status, className }: { status: IncidentStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", incidentStatusStyles[status], className)}>
      {incidentStatusLabels[status]}
    </Badge>
  );
}

const assignmentStatusStyles: Record<AssignmentStatus, string> = {
  pending: "bg-slate-500/15 text-slate-600 border-slate-500/30 dark:text-slate-300",
  accepted: "bg-sky-500/15 text-sky-600 border-sky-500/30 dark:text-sky-400",
  declined: "bg-red-500/15 text-red-600 border-red-500/30 dark:text-red-400",
  in_progress: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
  completed: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  cancelled: "bg-slate-400/15 text-slate-500 border-slate-400/30 dark:text-slate-400",
};

const assignmentStatusLabels: Record<AssignmentStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function AssignmentStatusBadge({ status, className }: { status: AssignmentStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", assignmentStatusStyles[status], className)}>
      {assignmentStatusLabels[status]}
    </Badge>
  );
}

const volunteerStatusStyles: Record<VolunteerStatus, string> = {
  available: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  on_mission: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
  off_duty: "bg-slate-400/15 text-slate-500 border-slate-400/30 dark:text-slate-400",
  suspended: "bg-red-500/15 text-red-600 border-red-500/30 dark:text-red-400",
};

const volunteerStatusLabels: Record<VolunteerStatus, string> = {
  available: "Available",
  on_mission: "On mission",
  off_duty: "Off duty",
  suspended: "Suspended",
};

export function VolunteerStatusBadge({ status, className }: { status: VolunteerStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", volunteerStatusStyles[status], className)}>
      {volunteerStatusLabels[status]}
    </Badge>
  );
}

const resourceStatusStyles: Record<ResourceStatus, string> = {
  available: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  allocated: "bg-sky-500/15 text-sky-600 border-sky-500/30 dark:text-sky-400",
  low_stock: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
  out_of_stock: "bg-red-500/15 text-red-600 border-red-500/30 dark:text-red-400",
};

const resourceStatusLabels: Record<ResourceStatus, string> = {
  available: "Available",
  allocated: "Allocated",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
};

export function ResourceStatusBadge({ status, className }: { status: ResourceStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", resourceStatusStyles[status], className)}>
      {resourceStatusLabels[status]}
    </Badge>
  );
}

const shelterStatusStyles: Record<ShelterStatus, string> = {
  open: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  full: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
  closing: "bg-sky-500/15 text-sky-600 border-sky-500/30 dark:text-sky-400",
  closed: "bg-slate-400/15 text-slate-500 border-slate-400/30 dark:text-slate-400",
};

const shelterStatusLabels: Record<ShelterStatus, string> = {
  open: "Open",
  full: "Full",
  closing: "Closing",
  closed: "Closed",
};

export function ShelterStatusBadge({ status, className }: { status: ShelterStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", shelterStatusStyles[status], className)}>
      {shelterStatusLabels[status]}
    </Badge>
  );
}
