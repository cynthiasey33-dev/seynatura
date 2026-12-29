import { useEffect, useState } from "react";

type SupabaseUser = { id: string; email?: string };
type Session = { access_token: string; refresh_token: string; expires_at?: number; user: SupabaseUser };
const SESSION_KEY = "seynatura:supabase-session";

const config = () => {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (!url || !key) throw new Error("La connexion au service de compte n'est pas configurée.");
  return { url: url.replace(/\/$/, ""), key };
};

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as Session;
    if (!session.access_token || !session.refresh_token || !session.user?.id) return null;
    return session;
  } catch { return null; }
}

function saveSession(session: Session | null) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}

async function request(path: string, body?: unknown, token?: string) {
  const { url, key } = config();
  const response = await fetch(`${url}/auth/v1/${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = result.msg || result.message || result.error_description || result.error;
    throw new Error(typeof message === "string" ? message : "Connexion impossible. Réessayez.");
  }
  return result;
}

export async function signIn(email: string, password: string) {
  const result = await request("token?grant_type=password", { email, password });
  saveSession({ ...result, expires_at: Math.floor(Date.now() / 1000) + (result.expires_in || 3600) });
  return result.user as SupabaseUser;
}

export async function signUp(email: string, password: string) {
  const result = await request("signup", { email, password });
  if (result.access_token && result.user) {
    saveSession({ ...result, expires_at: Math.floor(Date.now() / 1000) + (result.expires_in || 3600) });
  }
  return { user: result.user as SupabaseUser | undefined, needsEmailConfirmation: !result.access_token };
}

export async function signOut() {
  const session = readSession();
  try { if (session) await request("logout", undefined, session.access_token); }
  finally { saveSession(null); }
}

export function useSupabaseUser() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const restore = async () => {
      const session = readSession();
      if (!session) { if (active) { setUser(null); setLoading(false); } return; }
      try {
        const result = await request("user", undefined, session.access_token);
        if (active) setUser(result as SupabaseUser);
      } catch {
        saveSession(null);
        if (active) setUser(null);
      } finally { if (active) setLoading(false); }
    };
    void restore();
    return () => { active = false; };
  }, []);
  return { user, loading, setUser };
}
