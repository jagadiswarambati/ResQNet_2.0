import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  UserRound,
} from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      {/* Heading */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-primary">
          Join the network
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Create your ResQNet account
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Choose how you&apos;ll use ResQNet. Your role determines the tools
          and dashboard available to you.
        </p>
      </div>

      {/* Role Selection */}
      <div className="space-y-4">
        {/* Citizen */}
        <Link
          href="/register/citizen"
          className="group flex items-center gap-4 rounded-2xl border p-5 transition-all hover:border-primary hover:bg-primary/5"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UserRound className="size-6" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">
              Citizen
            </h2>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Report emergencies, locate shelters, and track assistance.
            </p>
          </div>

          <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </Link>

        {/* Volunteer */}
        <Link
          href="/register/volunteer"
          className="group flex items-center gap-4 rounded-2xl border p-5 transition-all hover:border-primary hover:bg-primary/5"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <HeartHandshake className="size-6" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">
              Volunteer
            </h2>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Join response efforts, receive missions, and support communities.
            </p>
          </div>

          <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </Link>
      </div>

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