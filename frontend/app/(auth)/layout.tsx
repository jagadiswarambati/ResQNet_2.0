import Link from "next/link";
import {
  ArrowRight,
  CircleCheck,
  Radio,
  ShieldPlus,
  Siren,
} from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-muted/30">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Branding Panel */}
        <section className="relative hidden overflow-hidden bg-primary p-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between">

          {/* Background decoration */}
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 size-80 rounded-full bg-primary-foreground/10 blur-3xl" />

          {/* Logo */}
          <Link
            href="/"
            className="relative flex items-center gap-3 text-xl font-bold"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground text-primary">
              <ShieldPlus className="size-5" />
            </div>

            ResQNet
          </Link>

          {/* Main Content */}
          <div className="relative max-w-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
              Coordinated Disaster Response
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              One network.
              <br />
              The right help.
              <br />
              At the right time.
            </h1>

            <p className="mt-6 max-w-md leading-7 text-primary-foreground/75">
              From the first emergency report to the final response, ResQNet
              keeps people and response teams connected throughout the mission.
            </p>

            {/* Response Journey */}
            <div className="mt-10 space-y-5">

              {/* Step 01 */}
              <div className="flex items-center gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10">
                  <Siren className="size-5" />
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-primary-foreground/60">
                    01
                  </p>
                  <p className="font-semibold">
                    Report
                  </p>
                </div>

                <ArrowRight className="size-4 text-primary-foreground/40" />
              </div>

              {/* Step 02 */}
              <div className="flex items-center gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10">
                  <Radio className="size-5" />
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-primary-foreground/60">
                    02
                  </p>
                  <p className="font-semibold">
                    Coordinate
                  </p>
                </div>

                <ArrowRight className="size-4 text-primary-foreground/40" />
              </div>

              {/* Step 03 */}
              <div className="flex items-center gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10">
                  <CircleCheck className="size-5" />
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-primary-foreground/60">
                    03
                  </p>
                  <p className="font-semibold">
                    Respond
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="relative flex items-center justify-between text-sm text-primary-foreground/60">
            <span>ResQNet v2.0</span>
            <span>Response starts with connection.</span>
          </div>

        </section>

        {/* Right Authentication Content */}
        <section className="flex min-h-screen items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link
              href="/"
              className="mb-8 flex items-center justify-center gap-3 text-xl font-bold lg:hidden"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldPlus className="size-5" />
              </div>

              ResQNet
            </Link>

            {children}

          </div>
        </section>

      </div>
    </main>
  );
}