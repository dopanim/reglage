export type UserRole = "admin" | "student" | "mentor" | "club_manager" | "moderator" | "staff";

const ROLES_KEY = "uf_roles";

export function getRoles(): UserRole[] {
  const raw = localStorage.getItem(ROLES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((r): r is UserRole =>
      r === "admin" ||
      r === "student" ||
      r === "mentor" ||
      r === "club_manager" ||
      r === "moderator" ||
      r === "staff"
    );
  } catch {
    return [];
  }
}

export function setRoles(roles: UserRole[] | null) {
  if (!roles || roles.length === 0) {
    localStorage.removeItem(ROLES_KEY);
    return;
  }

  localStorage.setItem(ROLES_KEY, JSON.stringify(roles));
}

export function isAdmin(): boolean {
  return getRoles().includes("admin");
}
