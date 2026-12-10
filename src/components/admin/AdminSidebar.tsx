
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  ExternalLink,
} from "lucide-react";

import Logo from "@/components/ui/logo";
import LogoutButton from "./LogoutButton";

const menuItems = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col bg-[#143d2b] text-white lg:min-h-screen lg:w-64">

      {/* Custom Brand Logo */}

      <div className="border-b border-white/10 p-5">
        <Link href="/admin/dashboard">
          <Logo variant="dark" />
        </Link>

        <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-green-200">
          Admin Portal
        </p>
      </div>

      {/* Navigation */}

      <nav className="flex flex-1 flex-col gap-2 p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-green-300">
          Management
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-[#c5a052] text-[#143d2b]"
                  : "text-green-100 hover:bg-white/10"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}

      <div className="space-y-4 border-t border-white/10 p-4">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm hover:bg-white/10"
        >
          <ExternalLink size={16} />
          View Website
        </Link>

        <LogoutButton />
      </div>
    </aside>
  );
}
