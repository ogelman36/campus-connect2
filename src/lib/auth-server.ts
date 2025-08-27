import { supabaseServer } from './supabase/server';
import type { RoleKey } from './roles';

export type SessionUser = {
  id: string;
  email: string | null;
  role: RoleKey | null;
  name?: string | null;
  university?: string | null;
  is_provider?: boolean;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;

  const { data: profile } = await sb
    .from('users')
    .select('id, role, name, university, is_provider')
    .eq('id', user.id)
    .single();

  return {
    id: user.id,
    email: user.email ?? null,
    role: (profile?.role as RoleKey | null) ?? null,
    name: profile?.name ?? null,
    university: profile?.university ?? null,
    is_provider: profile?.is_provider ?? false,
  };
}
