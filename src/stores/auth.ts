import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type User = {
  name: string;
  avatarUrl?: string;
};

type AuthState = {
  user: User | null;
  login: (name: string, password: string) => boolean;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
};

// Demo-only users (do NOT use in production)
const USERS: Array<{ name: string; password: string; avatarUrl?: string }> = [
  { name: "dima", password: "1234", avatarUrl: "https://i.pravatar.cc/100?img=1" },
  { name: "sara", password: "abcd", avatarUrl: "https://i.pravatar.cc/100?img=2" },
];

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,

      login: (name, password) => {
        const u = USERS.find(
          (x) => x.name.toLowerCase() === name.trim().toLowerCase() && x.password === password
        );
        if (!u) return false;
        set({ user: { name: u.name, avatarUrl: u.avatarUrl } });
        return true;
      },

      logout: () => set({ user: null }),

      updateUser: (partial) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...partial } });
      },
    }),
    {
      name: "auth_state_v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user }),
    }
  )
);

