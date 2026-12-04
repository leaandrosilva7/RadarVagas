import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface DemoUser {
  name: string;
  email: string;
  initials: string;
}

const AUTH_STORAGE_KEY = "infnet-demo-auth";

const AUTHORIZED_USERS: DemoUser[] = [
  { name: "Ana Curi", email: "ana.curi@infnet.edu.br", initials: "AC" },
  { name: "AK", email: "ak@infnet.edu.br", initials: "AK" },
  {
    name: "Equipe Carreiras",
    email: "carreiras@infnet.edu.br",
    initials: "EC",
  },
];

interface AuthContextValue {
  user: DemoUser | null;
  ready: boolean;
  /**
   * Entrada com Google. Ainda sem backend: ao integrar o Firebase Authentication,
   * basta trocar o corpo desta função por signInWithPopup(auth, new GoogleAuthProvider()).
   */
  loginWithGoogle: () => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedEmail = window.localStorage.getItem(AUTH_STORAGE_KEY);
    const savedUser = AUTHORIZED_USERS.find((candidate) => candidate.email === savedEmail);
    if (savedUser) {
      setUser({ name: savedUser.name, email: savedUser.email, initials: savedUser.initials });
    }
    setReady(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      loginWithGoogle: async () => {
        await new Promise((resolve) => window.setTimeout(resolve, 700));
        // Simulação: usa a primeira conta institucional autorizada.
        const authorizedUser = AUTHORIZED_USERS[0];

        if (!authorizedUser) {
          return { ok: false, message: "Esta conta Google não tem acesso autorizado." };
        }

        window.localStorage.setItem(AUTH_STORAGE_KEY, authorizedUser.email);
        setUser({ ...authorizedUser });
        return { ok: true };
      },
      logout: () => {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        setUser(null);
      },
    }),
    [ready, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return context;
}
