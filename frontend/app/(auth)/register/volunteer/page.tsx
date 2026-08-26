"use client";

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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  volunteerRegisterSchema,
  type VolunteerRegisterFormData,
} from "@/lib/validations/auth";

export default function VolunteerRegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VolunteerRegisterFormData>({
    resolver: zodResolver(volunteerRegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      skill: "",
      availability: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: VolunteerRegisterFormData) {
    console.log("Valid volunteer registration:", data);
  }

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

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        {/* Personal Details */}
        <div className="space-y-4">
          <p className="text-sm font-semibold">Personal details</p>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>

            <div className="relative">
              <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                className="pl-10"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
            </div>

            {errors.name && (
              <p className="text-sm text-destructive">
                {errors.name.message}
              </p>
            )}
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
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </div>

            {errors.email && (
              <p className="text-sm text-destructive">
                {errors.email.message}
              </p>
            )}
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
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
            </div>

            {errors.phone && (
              <p className="text-sm text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Volunteer Profile */}
        <div className="space-y-4 border-t pt-6">
          <p className="text-sm font-semibold">Volunteer profile</p>

          {/* Skill */}
          <div className="space-y-2">
            <Label htmlFor="skill">Primary skill</Label>

            <div className="relative">
              <BriefcaseMedical className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <select
                id="skill"
                defaultValue=""
                aria-invalid={!!errors.skill}
                {...register("skill")}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="" disabled>
                  Select your primary skill
                </option>

                <option value="first-aid">First Aid</option>
                <option value="medical">Medical Support</option>
                <option value="search-rescue">Search & Rescue</option>
                <option value="transport">Transportation</option>
                <option value="food-relief">
                  Food & Relief Distribution
                </option>
                <option value="communication">
                  Communication Support
                </option>
                <option value="general">General Volunteer</option>
              </select>
            </div>

            {errors.skill && (
              <p className="text-sm text-destructive">
                {errors.skill.message}
              </p>
            )}
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label htmlFor="availability">Availability</Label>

            <div className="relative">
              <Clock3 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <select
                id="availability"
                defaultValue=""
                aria-invalid={!!errors.availability}
                {...register("availability")}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="" disabled>
                  Select availability
                </option>

                <option value="available">Available Now</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="emergency">Emergency Call Only</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            {errors.availability && (
              <p className="text-sm text-destructive">
                {errors.availability.message}
              </p>
            )}
          </div>
        </div>

        {/* Security */}
        <div className="space-y-4 border-t pt-6">
          <p className="text-sm font-semibold">Account security</p>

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
                aria-invalid={!!errors.password}
                {...register("password")}
              />
            </div>

            {errors.password && (
              <p className="text-sm text-destructive">
                {errors.password.message}
              </p>
            )}

            <p className="text-xs leading-5 text-muted-foreground">
              Use at least 8 characters with uppercase, lowercase, and a
              number.
            </p>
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
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />
            </div>

            {errors.confirmPassword && (
              <p className="text-sm text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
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