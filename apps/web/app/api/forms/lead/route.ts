import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().optional(),
  jobTitle: z.string().optional(),
  amount: z.coerce.number().optional(),
  message: z.string().optional(),
  sourcePath: z.string().min(1),
  leadType: z.enum(["credit", "deposit", "savings"]),
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const cmsUrl = process.env.CMS_API_URL ?? process.env.CMS_PUBLIC_URL ?? "http://localhost:3001";

  const response = await fetch(`${cmsUrl}/api/lead-submissions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-form-secret": process.env.FORM_SUBMISSION_SECRET ?? "",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
