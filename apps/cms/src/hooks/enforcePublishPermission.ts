const canPublish = (role?: string) => {
  return role === "super-admin" || role === "content-admin";
};

export const enforcePublishPermission = async ({
  data,
  req,
}: {
  data: Record<string, unknown>;
  req: {
    user?: unknown | null;
  };
}) => {
  const role =
    req.user && typeof req.user === "object"
      ? ((req.user as { role?: string | null }).role ?? undefined)
      : undefined;

  if (data?._status === "published" && !canPublish(role)) {
    throw new Error("Peran Editor hanya dapat menyimpan draft, bukan mempublikasikan konten.");
  }

  return data;
};
