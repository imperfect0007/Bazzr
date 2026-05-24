"use client";

import { create } from "zustand";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { fetchProfile } from "@/services/auth.service";
import { isSupabaseConfigured } from "@/lib/config";

type AuthState = {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
  initialize: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  initialized: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),

  initialize: async () => {
    if (get().initialized) return;
    if (!isSupabaseConfigured()) {
      set({ loading: false, initialized: true });
      return;
    }
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    let profile: Profile | null = null;
    if (user) profile = await fetchProfile(user.id);
    set({ user, profile, loading: false, initialized: true });

    supabase.auth.onAuthStateChange(async (_event, session) => {
      const u = session?.user ?? null;
      let p: Profile | null = null;
      if (u) p = await fetchProfile(u.id);
      set({ user: u, profile: p, loading: false });
    });
  },

  refreshProfile: async () => {
    const { user } = get();
    if (!user) return;
    const profile = await fetchProfile(user.id);
    set({ profile });
  },
}));
