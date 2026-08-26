"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon, ShieldPlus } from "lucide-react";

import { cn } from "@/lib/utils";

export type SidebarItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

type SidebarProps = {
  items: SidebarItem[];
  mobile?: boolean;
};

export function Sidebar({
  items,
  mobile = false,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
        className={cn(
            "min-h-screen w-64 border-r bg-sidebar",
            mobile ? "flex flex-col" : "hidden md:flex md:flex-col"
        )}
        >

      {/* Brand */}
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldPlus className="size-5" />
        </div>

        <span className="text-xl font-bold tracking-tight">
          ResQNet
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {items.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="size-4" />

              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <p className="text-xs text-muted-foreground">
          ResQNet v2.0
        </p>
      </div>

    </aside>
  );
}