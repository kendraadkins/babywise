import type { User } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';

import { supabase } from '@/lib/supabase';

/**
 * Keeps track of who is signed in.
 *
 * - `user` is the signed-in Google account, or null.
 * - `isGuest` is true when someone chose "look around without an account".
 *   Guests can use the app, but nothing is saved.
 */
type AuthState = {
  user: User | null;
  isGuest: boolean;
  /** True while we check if someone is already signed in from last time. */
  loading: boolean;
  /** False until Supabase is set up (see docs/SETUP-LOGIN.md). */
  loginAvailable: boolean;
  signInWithGoogle: () => Promise<void>;
  continueAsGuest: () => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(supabase !== null);

  useEffect(() => {
    if (!supabase) return;

    // Were they already signed in last time?
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Update whenever someone signs in or out.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    if (!supabase) return;

    if (Platform.OS === 'web') {
      // On the web, the whole page goes to Google and comes back signed in.
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      if (error) throw error;
      return;
    }

    // On a phone, Google opens in a pop-up browser. When the user is done,
    // Google sends them back to this address inside the app.
    // In Expo Go it looks like exp://192.168.1.5:8081/--/auth-callback
    // In a real build it looks like babywise://auth-callback
    const redirectTo = Linking.createURL('auth-callback');

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, skipBrowserRedirect: true },
    });
    if (error) throw error;

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (result.type !== 'success') return; // they closed the pop-up

    const { queryParams } = Linking.parse(result.url);
    if (queryParams?.error_description) {
      throw new Error(String(queryParams.error_description));
    }
    const code = queryParams?.code;
    if (typeof code === 'string') {
      // Swap the one-time code for a real session. This signs them in.
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      if (exchangeError) throw exchangeError;
    }
  };

  const continueAsGuest = () => setIsGuest(true);

  const signOut = async () => {
    setIsGuest(false);
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isGuest,
        loading,
        loginAvailable: supabase !== null,
        signInWithGoogle,
        continueAsGuest,
        signOut,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

/** The user's first name from Google, for a friendly greeting. */
export function firstName(user: User | null) {
  const full = user?.user_metadata?.full_name ?? user?.user_metadata?.name;
  return typeof full === 'string' ? full.split(' ')[0] : null;
}
