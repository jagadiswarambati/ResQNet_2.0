import Link from "next/link";
import { ArrowRight, ShieldPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-16">

          {/* Background decoration */}
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10">
              <ShieldPlus className="size-6" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to strengthen the response network?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-primary-foreground/80">
              Report emergencies faster, support rescue missions, and help
              response teams coordinate when every second matters.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                asChild
              >
                <Link href="/register">
                  Report an Emergency
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                asChild
              >
                <Link href="/register">
                  Join as Volunteer
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}