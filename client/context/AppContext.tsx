import React, { createContext, useContext, useState, ReactNode } from "react";

type UserMode = "driver" | "provider";
type AuthState = "unauthenticated" | "otp_sent" | "authenticated";

interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

interface AppContextType {
  userMode: UserMode;
  setUserMode: (mode: UserMode) => void;
  authState: AuthState;
  setAuthState: (state: AuthState) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  isProviderVerified: boolean;
  setProviderVerified: (verified: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [userMode, setUserMode] = useState<UserMode>("driver");
  const [authState, setAuthState] = useState<AuthState>("unauthenticated");
  const [user, setUser] = useState<User | null>(null);
  const [isProviderVerified, setProviderVerified] = useState(false);

  return (
    <AppContext.Provider
      value={{
        userMode,
        setUserMode,
        authState,
        setAuthState,
        user,
        setUser,
        isProviderVerified,
        setProviderVerified,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
