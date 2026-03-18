import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const absoluteUrl = (pathname = "/") => {
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new URL(pathname, origin).toString();
};

export const formatDate = (value?: string) => {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
};

export const normalizePath = (value: string) => {
  if (!value.startsWith("/")) {
    return `/${value}`.replace(/\/+/g, "/");
  }

  return value.replace(/\/+/g, "/");
};

export const toPlainText = (value: unknown): string => {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(toPlainText).join(" ").trim();
  }

  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const text = typeof record.text === "string" ? record.text : "";
    const children = record.children ? toPlainText(record.children) : "";
    const content = record.content ? toPlainText(record.content) : "";
    return [text, children, content].filter(Boolean).join(" ").trim();
  }

  return "";
};
