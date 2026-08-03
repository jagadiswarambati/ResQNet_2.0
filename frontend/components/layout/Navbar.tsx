"use client";
import Link from "next/link";
import { Menu, ShieldPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldPlus className="size-5" />
          </div>

          <span className="text-xl font-bold tracking-tight">
            ResQNet
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>

          <Link
            href="/resources"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Emergency Resources
          </Link>
        </nav>
        {/* Mobile Navigation */}
        <div className="md:hidden">
        <Sheet>
            <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu className="size-5" />
            </Button>
            </SheetTrigger>

            <SheetContent side="right">
            <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <ShieldPlus className="size-4" />
                </div>
                ResQNet
                </SheetTitle>
            </SheetHeader>

            <nav className="mt-8 flex flex-col gap-2">
                <Button variant="ghost" className="justify-start" asChild>
                <Link href="/">Home</Link>
                </Button>

                <Button variant="ghost" className="justify-start" asChild>
                <Link href="/about">About</Link>
                </Button>

                <Button variant="ghost" className="justify-start" asChild>
                <Link href="/resources">Emergency Resources</Link>
                </Button>
            </nav>
            </SheetContent>
        </Sheet>
        </div>
        {/* Authentication Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/login">Login</Link>
          </Button>

          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </div>

      </div>
    </header>
  );
}