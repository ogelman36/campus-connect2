export const ROLE_KEYS = {
  USER: 'user',
  PROVIDER: 'provider',
} as const;

export type RoleKey = typeof ROLE_KEYS[keyof typeof ROLE_KEYS];

export const ROLE_LABELS: Record<RoleKey, string> = {
  [ROLE_KEYS.USER]: 'User',
  [ROLE_KEYS.PROVIDER]: 'Provider',
};

// Optional feature map (extend later)
export const PERMISSIONS = {
  [ROLE_KEYS.USER]: new Set(['create_booking', 'leave_review', 'view_providers', 'send_messages']),
  [ROLE_KEYS.PROVIDER]: new Set(['create_listing', 'view_requests', 'see_earnings', 'manage_availability', 'view_bookings']),
};

// Helper function to check if user has permission
export function hasPermission(role: RoleKey | null, permission: string): boolean {
  if (!role) return false;
  return PERMISSIONS[role]?.has(permission) || false;
}

// Helper function to get role label
export function getRoleLabel(role: RoleKey | null): string {
  if (!role) return 'Unknown';
  return ROLE_LABELS[role];
}
