import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Radio,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">

        {/* Left: Hero Content */}
        <div className="space-y-8">
          <Badge variant="secondary" className="gap-2 px-3 py-1">
            <Activity className="size-3.5" />
            AI-Powered Disaster Response
          </Badge>

          {/* Heading */}
          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              When Every Second Matters,
              <span className="text-primary">
                {" "}
                ResQNet Connects Help Faster.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Connecting citizens, volunteers, and disaster management teams
              through AI-powered analysis, intelligent resource coordination,
              and real-time communication.
            </p>
          </div>

          {/* Platform Highlights */}
          <div className="grid gap-6 pt-4 sm:grid-cols-3">

            {/* AI Analysis */}
            <div className="space-y-3 sm:border-r sm:pr-5">
              <BrainCircuit className="size-7 text-primary" />

              <h3 className="font-semibold">
                AI-Powered Analysis
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Gemma 3 analyzes incidents to assess severity, risk, and
                resource needs.
              </p>
            </div>

            {/* Real-Time Coordination */}
            <div className="space-y-3 sm:border-r sm:px-5">
              <Radio className="size-7 text-primary" />

              <h3 className="font-semibold">
                Real-Time Coordination
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Live updates and instant communication keep every response
                team aligned.
              </p>
            </div>

            {/* Role-Based Access */}
            <div className="space-y-3 sm:pl-5">
              <ShieldCheck className="size-7 text-primary" />

              <h3 className="font-semibold">
                Role-Based Access
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Secure experiences for citizens, volunteers, and operations
                teams.
              </p>
            </div>

          </div>
        </div>

        {/* Right: Emergency Action Card */}
        <div className="relative hidden lg:block">
          {/* Glow */}
          <div className="absolute -inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />

          <div className="rounded-3xl border bg-card p-8 shadow-xl">

            {/* Card Header */}
            <div className="mb-8">
              <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <Activity className="size-7" />
              </div>

              <p className="text-sm font-semibold uppercase tracking-wider text-destructive">
                Emergency Response
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Need immediate assistance?
              </h2>

              <p className="mt-3 leading-7 text-muted-foreground">
                Report an incident and connect with ResQNet&apos;s coordinated
                disaster-response network.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button size="lg" className="w-full" asChild>
                <Link href="/register/citizen">
                  Report an Emergency
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full"
                asChild
              >
                <Link href="/register/volunteer">
                  Join as Volunteer
                </Link>
              </Button>
            </div>

            {/* Quick Indicators */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-t pt-6 text-center">
              <div>
                <p className="text-sm font-semibold">
                  AI
                </p>
                <p className="text-xs text-muted-foreground">
                  Assisted
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Live
                </p>
                <p className="text-xs text-muted-foreground">
                  Updates
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold">
                  24/7
                </p>
                <p className="text-xs text-muted-foreground">
                  Network
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}