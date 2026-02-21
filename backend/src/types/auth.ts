export type UserRole = "WORKER" | "EMPLOYER" | "NGO" | "ADMIN";

export type AuthUser = {
  userId: string;
  role: UserRole;
};
