export type Role = "ADMIN" | "MANAGER" | "USER";

export interface AuthUser {
  id: number;
  email: string;
  role: Role;
  token: string;
}
