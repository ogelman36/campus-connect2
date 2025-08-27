"use client";
import React from "react";
import type { RoleKey } from "@/lib/roles";

export function RoleGate({
  allow,
  role,
  children,
  fallback = null,
}: {
  allow: RoleKey[];
  role?: RoleKey | null;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  if (!role) return <>{fallback}</>;
  return allow.includes(role) ? <>{children}</> : <>{fallback}</>;
}
