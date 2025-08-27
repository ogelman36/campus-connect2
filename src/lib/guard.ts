import { redirect } from 'next/navigation';
import { getSessionUser } from './auth-server';
import type { RoleKey } from './roles';

export async function requireAuth() {
  const user = await getSessionUser();
  if (!user) redirect('/auth/signin');
  if (!user.role) redirect('/onboarding/role');
  return user;
}

export async function requireRole(allowed: RoleKey[]) {
  const user = await requireAuth();
  if (!allowed.includes(user.role!)) redirect('/403');
  return user;
}

export async function requireUserRole() {
  return requireRole(['user']);
}

export async function requireProviderRole() {
  return requireRole(['provider']);
}
