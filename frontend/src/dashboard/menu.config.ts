import type  { Role } from "../types/auth.types";

export const menuConfig: Record<Role, string[]> = {
  ADMIN: ["Create User", "Manage Users"],
  MANAGER: ["View Reports"],
  USER: ["My Profile"],
};
