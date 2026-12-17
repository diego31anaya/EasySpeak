import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  isAuthRetryableFetchError,
  isAuthSessionMissingError,
  type AuthError,
  type Session,
} from "@supabase/supabase-js";
import { supabase } from "../supabase";

type AuthContextType = {
  session: Session | null;
  loading: boolean;
  sessionError: string | null;
  restoreSession: () => Promise<void>;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ error: AuthError | null }>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<{ error: Error | null }>;
  signOut: (scope?: "local" | "global") => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const restoreSession = useCallback(async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        const sessionEnded =
          isAuthSessionMissingError(error) ||
          error.code === "session_expired" ||
          error.code === "session_not_found" ||
          error.code === "refresh_token_not_found" ||
          error.code === "refresh_token_already_used" ||
          error.code === "user_not_found";

        if (!sessionEnded) throw error;

        setSession(null);
      } else {
        setSession(data.session);
      }
      setSessionError(null);
    } catch (error) {
      setSessionError(
        isAuthRetryableFetchError(error)
          ? "Couldn’t restore your session. Check your connection and try again."
          : "Couldn’t restore your session. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      // restoreSession handles startup because it can read the error.
      if (event === 'INITIAL_SESSION') return;

      setSession(newSession);

      if (newSession || event === 'SIGNED_OUT') {
        setSessionError(null);
      }
    });

    void restoreSession();

    return () => subscription.unsubscribe();
  }, [restoreSession]);

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  }

  async function signUp(email: string, password: string, displayName: string) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } },
    });

    return { error };
  }

  async function signOut(scope: "local" | "global" = "global") {
    await supabase.auth.signOut({ scope });
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        sessionError,
        restoreSession,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
