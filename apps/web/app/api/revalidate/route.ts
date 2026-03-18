import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  const token = request.headers.get("x-revalidate-token");

  if (!token || token !== process.env.WEBHOOK_REVALIDATE_TOKEN) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const body = (await request.json()) as { paths?: string[] };
  const paths = body.paths?.length ? body.paths : ["/"];

  await Promise.all(paths.map((path) => revalidatePath(path)));

  return Response.json({ ok: true, revalidated: paths });
}
