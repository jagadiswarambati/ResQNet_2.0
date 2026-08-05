"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type UserRole = "citizen" | "volunteer" | "operations";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

type AuthSession = {
  user: AuthUser;
  accessToken: string;
};

type AuthContextType = {
  user: AuthUser | null;
  accessToken: string | null;

  isAuthenticated: boolean;
  isLoading: boolean;

  login: (session: AuthSession) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(
    null
  );

  const [isLoading] = useState(false);

  const isAuthenticated =
    user !== null && accessToken !== null;

  function login(session: AuthSession) {
    setUser(session.user);
    setAccessToken(session.accessToken);
  }

  function logout() {
    setUser(null);
    setAccessToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return context;
}