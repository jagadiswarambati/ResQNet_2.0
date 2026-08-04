import Link from "next/link";
import { ShieldPlus } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldPlus className="size-5" />
              </div>

              <span className="text-xl font-bold">
                ResQNet
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              An AI-powered disaster response and resource coordination
              platform connecting citizens, volunteers, and response teams
              through one intelligent network.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold">
              Platform
            </h3>

            <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <Link
                href="/login"
                className="transition-colors hover:text-foreground"
              >
                Citizen Portal
              </Link>

              <Link
                href="/login"
                className="transition-colors hover:text-foreground"
              >
                Volunteer Portal
              </Link>

              <Link
                href="/login"
                className="transition-colors hover:text-foreground"
              >
                Operations Portal
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold">
              Resources
            </h3>

            <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <Link
                href="/#about"
                className="transition-colors hover:text-foreground"
              >
                About ResQNet
              </Link>

              <Link
                href="/#how-it-works"
                className="transition-colors hover:text-foreground"
              >
                How It Works
              </Link>

              <Link
                href="/#emergency-resources"
                className="transition-colors hover:text-foreground"
              >
                Emergency Resources
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 ResQNet. All rights reserved.
          </p>

          <p>
            Intelligent coordination for faster disaster response.
          </p>
        </div>
      </div>
    </footer>
  );
}