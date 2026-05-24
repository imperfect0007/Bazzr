import { createClient } from "@/lib/supabase/client";
import type { Profile, UserRole } from "@/types/database";

type ProfileUpdate = {
  role?: UserRole;
  full_name?: string | null;
  phone?: string | null;
  city?: string | null;
  area?: string | null;
  avatar_url?: string | null;
  alert_preferences?: Profile["alert_preferences"];
};

export async function signInWithEmail(email: string, password: string) {
  const supabase = createClient();
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(
  email: string,
  password: string,
  meta: { full_name?: string; role?: UserRole }
) {
  const supabase = createClient();
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: meta.full_name,
        role: meta.role ?? "shopper",
      },
    },
  });
}

export async function signInWithGoogle() {
  const supabase = createClient();
  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
}

export async function signInWithPhone(phone: string) {
  const supabase = createClient();
  return supabase.auth.signInWithOtp({ phone });
}

export async function verifyPhoneOtp(phone: string, token: string) {
  const supabase = createClient();
  return supabase.auth.verifyOtp({ phone, token, type: "sms" });
}

export async function signOut() {
  const supabase = createClient();
  return supabase.auth.signOut();
}

export async function fetchProfile(userId: string): Promise<Profile | null> {
  const supabase = createClient();
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, patch: ProfileUpdate) {
  const supabase = createClient();
  return supabase.from("profiles").update(patch).eq("id", userId);
}
