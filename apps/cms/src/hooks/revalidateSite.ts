import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

const getTargetPaths = (doc: Record<string, unknown>) => {
  const paths = new Set<string>(["/"]);
  const fullPath = typeof doc.fullPath === "string" ? doc.fullPath : undefined;
  const slug = typeof doc.slug === "string" ? doc.slug : undefined;

  if (fullPath) {
    paths.add(fullPath);
  }

  if (slug) {
    paths.add(`/berita/${slug}`);
  }

  return Array.from(paths);
};

const sendRevalidate = async (paths: string[]) => {
  const endpoint = process.env.WEBHOOK_REVALIDATE_URL;
  const token = process.env.WEBHOOK_REVALIDATE_TOKEN;

  if (!endpoint || !token) {
    return;
  }

  await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-revalidate-token": token,
    },
    body: JSON.stringify({ paths }),
  });
};

export const revalidateAfterCollectionChange: CollectionAfterChangeHook = async ({
  doc,
}) => {
  await sendRevalidate(getTargetPaths(doc));
  return doc;
};

export const revalidateAfterCollectionDelete: CollectionAfterDeleteHook = async ({
  doc,
}) => {
  await sendRevalidate(getTargetPaths(doc));
  return doc;
};

export const revalidateAfterGlobalChange: GlobalAfterChangeHook = async ({
  global,
  doc,
}) => {
  if (global.slug === "homepage" || global.slug === "primary-navigation" || global.slug === "footer") {
    await sendRevalidate(["/"]);
    return doc;
  }

  await sendRevalidate(["/"]);
  return doc;
};
