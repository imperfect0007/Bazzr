import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { ApiError } from "@/lib/rbac/guards";
import type { Profile } from "@/types/database";

type AuthOptions = {
  roles?: Profile["role"][];
};

type HandlerCtx = {
  userId: string;
  profile: Profile;
};

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function errorResponse(err: unknown) {
  if (err instanceof ApiError) {
    return NextResponse.json({ error: err.message, code: err.code }, { status: err.status });
  }
  const message = err instanceof Error ? err.message : "Internal server error";
  console.error("[api]", err);
  return NextResponse.json({ error: message }, { status: 500 });
}

export function withAuth(
  handler: (ctx: HandlerCtx, req: Request) => Promise<Response>,
  opts: AuthOptions = {}
) {
  return async (req: Request) => {
    try {
      const session = await getSession();
      if (!session) return json({ error: "Unauthorized" }, 401);

      if (opts.roles?.length && !opts.roles.includes(session.profile.role)) {
        return json({ error: "Forbidden" }, 403);
      }

      return await handler({ userId: session.userId, profile: session.profile }, req);
    } catch (err) {
      return errorResponse(err);
    }
  };
}
