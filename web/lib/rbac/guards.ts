import { createClient } from "@/lib/supabase/server";
import type { Profile, Store } from "@/types/database";
import type { SessionContext } from "@/lib/auth/session";

export type StoreAccessLevel = "read" | "manage" | "billing";

const PLATFORM_ADMIN_ROLES = new Set(["admin", "super_admin"]);

export function isPlatformAdmin(profile: Profile) {
  return PLATFORM_ADMIN_ROLES.has(profile.role);
}

export async function getStoreForUser(userId: string): Promise<Store | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("stores")
    .select("*")
    .eq("owner_id", userId)
    .maybeSingle();
  return data;
}

export async function assertStoreAccess(
  session: SessionContext,
  storeId: string,
  level: StoreAccessLevel = "read"
): Promise<{ store: Store; memberRole?: string }> {
  if (isPlatformAdmin(session.profile)) {
    const supabase = await createClient();
    const { data: store, error } = await supabase.from("stores").select("*").eq("id", storeId).single();
    if (error || !store) throw new ApiError("Store not found", 404);
    return { store };
  }

  const supabase = await createClient();

  const { data: owned } = await supabase.from("stores").select("*").eq("id", storeId).eq("owner_id", session.userId).maybeSingle();
  if (owned) {
    if (level === "billing" && owned.owner_id !== session.userId) {
      throw new ApiError("Billing access denied", 403);
    }
    return { store: owned, memberRole: "owner" };
  }

  const { data: membership } = await supabase
    .from("store_members")
    .select("role, store_id")
    .eq("store_id", storeId)
    .eq("user_id", session.userId)
    .maybeSingle();

  if (!membership) throw new ApiError("Forbidden", 403);

  const { data: memberStore, error: storeErr } = await supabase
    .from("stores")
    .select("*")
    .eq("id", membership.store_id)
    .single();

  if (storeErr || !memberStore) throw new ApiError("Store not found", 404);

  const store = memberStore as Store;
  const role = membership.role as string;

  if (level === "manage" && role === "staff") {
    throw new ApiError("Manager access required", 403);
  }
  if (level === "billing") {
    throw new ApiError("Only store owners can manage billing", 403);
  }

  return { store, memberRole: role };
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number = 400,
    public code?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}
