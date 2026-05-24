import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { setStoreStatus } from "@/services/admin.service";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin" && profile?.role !== "super_admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { status?: string };
  const status = body.status;
  if (status !== "approved" && status !== "rejected" && status !== "inactive") {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  try {
    await setStoreStatus(id, status);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
