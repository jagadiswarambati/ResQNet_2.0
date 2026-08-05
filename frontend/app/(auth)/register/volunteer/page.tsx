import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseMedical,
  Clock3,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function VolunteerRegisterPage() {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      {/* Back */}
      <Link
        href="/register"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Choose another role
      </Link>

      {/* Heading */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-primary">
          Volunteer Registration
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Join the response network
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Create your volunteer profile to support response missions and help
          communities during emergencies.
        </p>
      </div>

      <form className="space-y-6">
        {/* Personal Details */}
        <div className="space-y-4">
          <p className="text-sm font-semibold">
            Personal details
          </p>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>

            <div className="relative">
              <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                className="pl-10"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="pl-10"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Volunteer Profile */}
        <div className="space-y-4 border-t pt-6">
          <p className="text-sm font-semibold">
            Volunteer profile
          </p>

          {/* Primary Skill */}
          <div className="space-y-2">
            <Label htmlFor="skill">Primary skill</Label>

            <div className="relative">
              <BriefcaseMedical className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <select
                id="skill"
                defaultValue=""
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="" disabled>
                  Select your primary skill
                </option>

                <option value="first-aid">
                  First Aid
                </option>

                <option value="medical">
                  Medical Support
                </option>

                <option value="search-rescue">
                  Search & Rescue
                </option>

                <option value="transport">
                  Transportation
                </option>

                <option value="food-relief">
                  Food & Relief Distribution
                </option>

                <option value="communication">
                  Communication Support
                </option>

                <option value="general">
                  General Volunteer
                </option>
              </select>
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label htmlFor="availability">Availability</Label>

            <div className="relative">
              <Clock3 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <select
                id="availability"
                defaultValue=""
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="" disabled>
                  Select availability
                </option>

                <option value="available">
                  Available Now
                </option>

                <option value="weekdays">
                  Weekdays
                </option>

                <option value="weekends">
                  Weekends
                </option>

                <option value="emergency">
                  Emergency Call Only
                </option>

                <option value="flexible">
                  Flexible
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="space-y-4 border-t pt-6">
          <p className="text-sm font-semibold">
            Account security
          </p>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                className="pl-10"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">
              Confirm password
            </Label>

            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="confirmPassword"
                type="password"
                placeholder="Enter password again"
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full">
          Create Volunteer Account
        </Button>
      </form>

      {/* Login */}
      <div className="mt-7 border-t pt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}