"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { VolunteerProfile } from "@/types/volunteer-ops";

const profileFormSchema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  bio: z.string().max(300, "Keep your bio under 300 characters.").optional(),
  emergencyContactName: z.string().min(2, "Enter an emergency contact name."),
  emergencyContactPhone: z.string().min(7, "Enter a valid phone number."),
  emergencyContactRelation: z.string().min(2, "Enter the relationship."),
  availableWeekdays: z.boolean(),
  availableWeekends: z.boolean(),
  availableNights: z.boolean(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export function VolunteerProfileForm({
  profile,
  onSave,
}: {
  profile: VolunteerProfile;
  onSave: (updates: Partial<VolunteerProfile>) => Promise<VolunteerProfile>;
}) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio ?? "",
      emergencyContactName: profile.emergencyContact.name,
      emergencyContactPhone: profile.emergencyContact.phone,
      emergencyContactRelation: profile.emergencyContact.relation,
      availableWeekdays: profile.availability.weekdays,
      availableWeekends: profile.availability.weekends,
      availableNights: profile.availability.nights,
    },
  });

  useEffect(() => {
    form.reset({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio ?? "",
      emergencyContactName: profile.emergencyContact.name,
      emergencyContactPhone: profile.emergencyContact.phone,
      emergencyContactRelation: profile.emergencyContact.relation,
      availableWeekdays: profile.availability.weekdays,
      availableWeekends: profile.availability.weekends,
      availableNights: profile.availability.nights,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.id]);

  async function onSubmit(values: ProfileFormValues) {
    setSubmitting(true);
    try {
      await onSave({
        name: values.name,
        email: values.email,
        phone: values.phone,
        bio: values.bio,
        emergencyContact: {
          name: values.emergencyContactName,
          phone: values.emergencyContactPhone,
          relation: values.emergencyContactRelation,
        },
        availability: {
          weekdays: values.availableWeekdays,
          weekends: values.availableWeekends,
          nights: values.availableNights,
        },
      });
      toast({ title: "Profile updated", description: "Your changes have been saved." });
    } catch {
      toast({
        title: "Couldn't save your profile",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal details</CardTitle>
          <CardDescription>Keep your contact information current so control room can reach you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register("email")} />
            {form.formState.errors.email && (
              <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...form.register("phone")} />
            {form.formState.errors.phone && (
              <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
            )}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" rows={3} {...form.register("bio")} />
            {form.formState.errors.bio && (
              <p className="text-xs text-destructive">{form.formState.errors.bio.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Emergency contact</CardTitle>
          <CardDescription>Used only if you need support while on a mission.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="emergencyContactName">Name</Label>
            <Input id="emergencyContactName" {...form.register("emergencyContactName")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="emergencyContactPhone">Phone</Label>
            <Input id="emergencyContactPhone" {...form.register("emergencyContactPhone")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="emergencyContactRelation">Relationship</Label>
            <Input id="emergencyContactRelation" {...form.register("emergencyContactRelation")} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Availability</CardTitle>
          <CardDescription>Let coordinators know when you can typically respond.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="availableWeekdays" className="font-normal">Weekdays</Label>
            <Switch
              id="availableWeekdays"
              checked={form.watch("availableWeekdays")}
              onCheckedChange={(checked) => form.setValue("availableWeekdays", checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="availableWeekends" className="font-normal">Weekends</Label>
            <Switch
              id="availableWeekends"
              checked={form.watch("availableWeekends")}
              onCheckedChange={(checked) => form.setValue("availableWeekends", checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="availableNights" className="font-normal">Nights</Label>
            <Switch
              id="availableNights"
              checked={form.watch("availableNights")}
              onCheckedChange={(checked) => form.setValue("availableNights", checked)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={submitting}>
          {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save changes
        </Button>
      </div>
    </form>
  );
}
