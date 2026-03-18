import type { UserRole } from "@bank-dptaspen/shared";
import type { Access } from "payload";

const asRole = (value: unknown): UserRole | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }

  return value as UserRole;
};

export const getUserRole = (user: unknown): UserRole | undefined => {
  if (!user || typeof user !== "object") {
    return undefined;
  }

  return asRole((user as { role?: unknown }).role);
};

export const hasRole = (roles: UserRole[]): Access => {
  return ({ req }) => {
    const role = getUserRole(req.user);

    return Boolean(role && roles.includes(role));
  };
};

export const canManageContent = hasRole([
  "super-admin",
  "content-admin",
  "editor",
]);

export const canPublishContent = hasRole([
  "super-admin",
  "content-admin",
]);

export const canAdministrate = hasRole([
  "super-admin",
  "content-admin",
]);
