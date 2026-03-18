import type { Access } from "payload";

import { getUserRole } from "./hasRole";

const readHeader = (req: { headers?: Headers | Record<string, string | string[] | undefined> }, key: string) => {
  if (!req.headers) {
    return undefined;
  }

  if (req.headers instanceof Headers) {
    return req.headers.get(key) ?? undefined;
  }

  const value = req.headers[key] ?? req.headers[key.toLowerCase()];

  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
};

export const allowInternalFormCreate: Access = ({ req }) => {
  const role = getUserRole(req.user);

  if (role === "super-admin" || role === "content-admin") {
    return true;
  }

  return readHeader(req, "x-form-secret") === process.env.FORM_SUBMISSION_SECRET;
};

export const adminSubmissionRead: Access = ({ req }) => {
  const role = getUserRole(req.user);

  return role === "super-admin" || role === "content-admin";
};
