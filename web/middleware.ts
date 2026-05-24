import { type NextRequest, NextResponse } from "next/server";
import { UI_ONLY } from "@/lib/ui-mode";

export async function middleware(request: NextRequest) {
  if (UI_ONLY) {
    return NextResponse.next({ request });
  }

  const { updateSession } = await import("@/lib/supabase/middleware");
  return updateSession(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
