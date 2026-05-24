import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { json, errorResponse } from "@/lib/api/handler";
import { ingestEventSchema } from "@/lib/validators/events";
import { ingestEvent } from "@/lib/events/ingest";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ingestEventSchema.safeParse(body);
    if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

    const session = await getSession();
    const result = await ingestEvent({
      ...parsed.data,
      shopper_id: session?.userId ?? null,
    });
    return NextResponse.json(result, { status: result.skipped ? 200 : 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
