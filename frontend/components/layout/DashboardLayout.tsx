"use client";
import { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Sidebar, SidebarItem } from "@/components/layout/Sidebar";

type DashboardLayoutProps = {
  children: ReactNode;
  items: SidebarItem[];
};

export function DashboardLayout({
  children,
  items,
}: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar items={items} />

      {/* Main Dashboard Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Dashboard Header */}
        <header className="flex h-16 items-center gap-3 border-b bg-background px-4 sm:px-6">

            {/* Mobile Navigation */}
            <div className="md:hidden">
                <Sheet>
                <SheetTrigger asChild>
                    <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open dashboard navigation"
                    >
                    <Menu className="size-5" />
                    </Button>
                </SheetTrigger>

                <SheetContent side="left" className="w-64 p-0">
                    <Sidebar items={items} mobile />
                </SheetContent>
                </Sheet>
            </div>

            {/* Dashboard Title */}
            <div>
                <p className="text-sm font-semibold">
                ResQNet Command Interface
                </p>

                <p className="hidden text-xs text-muted-foreground sm:block">
                Disaster Response & Resource Coordination
                </p>
            </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}