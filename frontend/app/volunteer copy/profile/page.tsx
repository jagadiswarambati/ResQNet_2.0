"use client";

import { Award, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { VolunteerStatusBadge } from "@/components/volunteer-ops/badges";
import { VolunteerProfileForm } from "@/components/volunteer-ops/volunteer-form";
import { LoadingState, ErrorState } from "@/components/volunteer-ops/states";
import { useVolunteerProfile } from "@/hooks/use-volunteer-data";

export default function VolunteerProfilePage() {
  const { data: profile, isLoading, error, refetch, save } = useVolunteerProfile();

  if (isLoading) return <LoadingState label="Loading your profile…" />;
  if (error || !profile) return <ErrorState description={error ?? "Profile not found."} onRetry={refetch} />;

  const initials = profile.name.split(" ").map((p) => p[0]).slice(0, 2).join("");

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Your profile</h1>
        <p className="text-sm text-muted-foreground">Manage your details, certifications, and availability.</p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <Avatar className="h-20 w-20 text-xl">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h2 className="text-lg font-semibold">{profile.name}</h2>
              <VolunteerStatusBadge status={profile.status} />
            </div>
            <p className="text-sm text-muted-foreground">{profile.bio}</p>
            <div className="flex flex-wrap justify-center gap-4 pt-1 text-sm sm:justify-start">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {profile.rating.toFixed(1)} rating
              </span>
              <span className="text-muted-foreground">{profile.missionsCompleted} missions</span>
              <span className="text-muted-foreground">{profile.hoursLogged} hours logged</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-6">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Certifications</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.certifications.map((cert) => (
              <Badge key={cert} variant="secondary">
                {cert}
              </Badge>
            ))}
          </div>
          <div className="flex items-center gap-2 pt-2">
            <h3 className="text-sm font-medium">Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <Badge key={skill} variant="outline">
                {skill.replace("_", " ")}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <VolunteerProfileForm profile={profile} onSave={save} />
    </div>
  );
}
