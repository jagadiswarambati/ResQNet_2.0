"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { operationsService } from "@/lib/services/operations-service";
import type { Incident, Volunteer } from "@/types/volunteer-ops";

const assignmentFormSchema = z.object({
  missionTitle: z.string().min(4, "Give the mission a short, descriptive title."),
  incidentId: z.string().min(1, "Select the incident this mission responds to."),
  volunteerId: z.string().min(1, "Select a volunteer to assign."),
  instructions: z.string().max(500, "Keep instructions under 500 characters.").optional(),
  dueAt: z.string().optional(),
});

type AssignmentFormValues = z.infer<typeof assignmentFormSchema>;

interface AssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  incidents: Incident[];
  volunteers: Volunteer[];
  defaultIncidentId?: string;
  onCreated?: () => void;
}

export function AssignmentDialog({
  open,
  onOpenChange,
  incidents,
  volunteers,
  defaultIncidentId,
  onCreated,
}: AssignmentDialogProps) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentFormSchema),
    defaultValues: {
      missionTitle: "",
      incidentId: defaultIncidentId ?? "",
      volunteerId: "",
      instructions: "",
      dueAt: "",
    },
  });

  const availableVolunteers = volunteers.filter((v) => v.status === "available");

  async function onSubmit(values: AssignmentFormValues) {
    setSubmitting(true);
    try {
      await operationsService.createAssignment(values);
      toast({ title: "Assignment created", description: "The volunteer has been notified." });
      form.reset();
      onOpenChange(false);
      onCreated?.();
    } catch {
      toast({
        title: "Couldn't create assignment",
        description: "Please check the details and try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New assignment</DialogTitle>
          <DialogDescription>Assign a volunteer to respond to an active incident.</DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="missionTitle">Mission title</Label>
            <Input
              id="missionTitle"
              placeholder="e.g. Evacuation support — Block C"
              {...form.register("missionTitle")}
            />
            {form.formState.errors.missionTitle && (
              <p className="text-xs text-destructive">{form.formState.errors.missionTitle.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Incident</Label>
            <Select
              value={form.watch("incidentId")}
              onValueChange={(value) => form.setValue("incidentId", value, { shouldValidate: true })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an incident" />
              </SelectTrigger>
              <SelectContent>
                {incidents.map((incident) => (
                  <SelectItem key={incident.id} value={incident.id}>
                    {incident.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.incidentId && (
              <p className="text-xs text-destructive">{form.formState.errors.incidentId.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Volunteer</Label>
            <Select
              value={form.watch("volunteerId")}
              onValueChange={(value) => form.setValue("volunteerId", value, { shouldValidate: true })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an available volunteer" />
              </SelectTrigger>
              <SelectContent>
                {availableVolunteers.length === 0 && (
                  <div className="px-2 py-1.5 text-sm text-muted-foreground">No volunteers currently available</div>
                )}
                {availableVolunteers.map((v) => (
                  <SelectItem key={v.id} value={v.id}>
                    {v.name} · {v.skills.slice(0, 2).join(", ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.volunteerId && (
              <p className="text-xs text-destructive">{form.formState.errors.volunteerId.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dueAt">Due by</Label>
            <Input id="dueAt" type="datetime-local" {...form.register("dueAt")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="instructions">Instructions (optional)</Label>
            <Textarea
              id="instructions"
              rows={3}
              placeholder="Any specific instructions for the volunteer…"
              {...form.register("instructions")}
            />
            {form.formState.errors.instructions && (
              <p className="text-xs text-destructive">{form.formState.errors.instructions.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create assignment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
