import Link from "next/link";
import {
  ArrowLeft,
  Home,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="rounded-3xl border bg-card p-8 text-center shadow-sm sm:p-10">

          {/* Icon */}
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <ShieldAlert className="size-8" />
          </div>

          {/* Content */}
          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-destructive">
              Access Restricted
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              You don&apos;t have access to this page
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              This area of ResQNet is restricted to specific user roles.
              Return to your dashboard or go back to the homepage.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/">
                <Home className="size-4" />
                Go to Home
              </Link>
            </Button>

            <Button variant="outline" asChild>
              <Link href="/login">
                <ArrowLeft className="size-4" />
                Back to Sign In
              </Link>
            </Button>
          </div>

          {/* Error Code */}
          <div className="mt-8 border-t pt-6">
            <p className="text-xs text-muted-foreground">
              Error 403 · Insufficient permissions
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}