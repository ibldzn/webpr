import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

const shouldSkipAudit = (slug: string, context?: Record<string, unknown>) => {
  return slug === "audit-logs" || Boolean(context?.skipAudit);
};

const getActor = (user: unknown) => {
  if (!user || typeof user !== "object") {
    return undefined;
  }

  const source = user as { id?: string | number; email?: string; role?: string };

  return {
    id: source.id,
    email: source.email,
    role: source.role,
  };
};

export const createCollectionAuditLog: CollectionAfterChangeHook = async ({
  collection,
  doc,
  operation,
  previousDoc,
  req,
}) => {
  if (shouldSkipAudit(collection.slug, req.context)) {
    return doc;
  }

  await req.payload.create({
    collection: "audit-logs",
    context: {
      ...req.context,
      skipAudit: true,
    },
    data: {
      collection: collection.slug,
      operation,
      documentId: String(doc.id),
      documentSlug: doc.slug ?? doc.fullPath ?? doc.title,
      actor: getActor(req.user),
      beforeData: previousDoc ?? null,
      afterData: doc,
    },
    overrideAccess: true,
  });

  return doc;
};

export const createCollectionDeleteAuditLog: CollectionAfterDeleteHook = async ({
  collection,
  doc,
  req,
}) => {
  if (shouldSkipAudit(collection.slug, req.context)) {
    return doc;
  }

  await req.payload.create({
    collection: "audit-logs",
    context: {
      ...req.context,
      skipAudit: true,
    },
    data: {
      collection: collection.slug,
      operation: "delete",
      documentId: String(doc.id),
      documentSlug: doc.slug ?? doc.fullPath ?? doc.title,
      actor: getActor(req.user),
      beforeData: doc,
      afterData: null,
    },
    overrideAccess: true,
  });

  return doc;
};

export const createGlobalAuditLog: GlobalAfterChangeHook = async ({
  doc,
  global,
  previousDoc,
  req,
}) => {
  if (shouldSkipAudit(global.slug, req.context)) {
    return doc;
  }

  await req.payload.create({
    collection: "audit-logs",
    context: {
      ...req.context,
      skipAudit: true,
    },
    data: {
      collection: global.slug,
      operation: "update",
      documentId: global.slug,
      documentSlug: global.slug,
      actor: getActor(req.user),
      beforeData: previousDoc ?? null,
      afterData: doc,
    },
    overrideAccess: true,
  });

  return doc;
};
