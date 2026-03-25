export type Role = "user" | "affiliate" | "admin" | "founder";

export type AuthedUser = {
  id: string;
  role: Role;
};

/**
 * MVP placeholder for role resolution.
 * Production: map Supabase JWT claims + profiles/roles tables.
 */
export async function resolveRoleFromRequest(): Promise<AuthedUser | null> {
  // Skeleton: chưa tích hợp auth middleware.
  return null;
}

export function hasRole(user: AuthedUser | null, role: Role) {
  if (!user) return false;
  if (role === "user") return true;
  return user.role === role;
}

