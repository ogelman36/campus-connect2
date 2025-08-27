"use client";

import { useAuth } from "@/lib/auth";
import { BottomNavigation } from "./BottomNavigation";

export function BottomNavigationWrapper() {
  const { user, userProfile } = useAuth();

  // Don't render if no user
  if (!user) return null;

  return <BottomNavigation />;
}
