const requiredFields = ["incidentType", "chronology"] as const;

export async function POST(request: Request) {
  const formData = await request.formData();

  for (const field of requiredFields) {
    if (!formData.get(field)) {
      return Response.json({ ok: false, field }, { status: 400 });
    }
  }

  const cmsUrl = process.env.CMS_API_URL ?? process.env.CMS_PUBLIC_URL ?? "http://localhost:3001";

  const response = await fetch(`${cmsUrl}/api/wbs-submissions`, {
    method: "POST",
    headers: {
      "x-form-secret": process.env.FORM_SUBMISSION_SECRET ?? "",
    },
    body: formData,
  });

  if (!response.ok) {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
