import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = "hokim" | "uy_joy" | "ayollar";

interface User {
  id: string;
  ism: string;
  role: UserRole;
  telefon: string;
}

interface AuthState {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const mockUsers: Record<string, { password: string; user: User }> = {
  hokim: { password: "hokim123", user: { id: "2", ism: "Boboyev Adiz Muzafarovich", role: "hokim", telefon: "+998 90 000 00 02" } },
  uyjoy: { password: "uyjoy123", user: { id: "3", ism: "Qodirov Bobur", role: "uy_joy", telefon: "+998 90 000 00 03" } },
  ayollar: { password: "ayollar123", user: { id: "4", ism: "Murodova Zulfiya", role: "ayollar", telefon: "+998 90 000 00 04" } },
};

const roleLabels: Record<UserRole, string> = {
  hokim: "Hokim",
  uy_joy: "Uy-joy bo'limi",
  ayollar: "Ayollar bo'limi",
};

export const getRoleLabel = (role: UserRole) => roleLabels[role];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (username: string, password: string): boolean => {
        const found = mockUsers[username];
        if (found && found.password === password) {
          set({ user: found.user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
        // Redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)