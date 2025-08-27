"use client";

import { Home, MessageCircle, Briefcase, User, HelpCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { RoleGate } from "@/components/RoleGate";
import { ROLE_KEYS } from "@/lib/roles";
import type { RoleKey } from "@/lib/roles";

const navigationItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/chat", icon: MessageCircle, label: "Chat" },
  { href: "/profile", icon: User, label: "Profile" },
];

const providerNavigationItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/chat", icon: MessageCircle, label: "Chat" },
  { href: "/work", icon: Briefcase, label: "Work" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const { user, userProfile } = useAuth();

  // Don't show navigation if user is not authenticated
  if (!user) {
    return null;
  }

  // Get role from userProfile
  const role = userProfile?.role as RoleKey | null;

  // Choose navigation items based on role
  const items =
    role === ROLE_KEYS.PROVIDER ? providerNavigationItems : navigationItems;

  return (
    <nav className="demo-bottom-nav">
      <div className="demo-bottom-nav-content">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`demo-nav-item ${isActive ? "active" : ""}`}
            >
              <div className="demo-nav-icon">
                <Icon className="h-5 w-5" />
              </div>
              <span className="demo-nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
