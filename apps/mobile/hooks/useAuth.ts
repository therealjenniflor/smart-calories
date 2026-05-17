import { useState } from "react";
import { supabase } from "../lib/supabase";
import * as AppleAuthentication from "expo-apple-authentication";

export function useEmailAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function signUp(email: string, password: string) {
    try {
      setLoading(true);
      setError(null);
      setMessage(null);
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else if (data.user && !data.session) {
        // Email confirmation required
        setMessage("Check your email to confirm your account, then sign in.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email: string, password: string) {
    try {
      setLoading(true);
      setError(null);
      setMessage(null);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return { signUp, signIn, loading, error, message };
}

export function useAppleAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signInWithApple() {
    try {
      setLoading(true);
      setError(null);
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      if (credential.identityToken) {
        const { error } = await supabase.auth.signInWithIdToken({
          provider: "apple",
          token: credential.identityToken,
        });
        if (error) setError(error.message);
      }
    } catch (e: unknown) {
      const err = e as { code?: string };
      if (err?.code !== "ERR_REQUEST_CANCELED") {
        setError("Apple sign-in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return { signInWithApple, loading, error };
}

export function useGoogleAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signInWithGoogle() {
    try {
      setLoading(true);
      setError(null);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: "smartcalories://auth/callback",
        },
      });
      if (error) setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return { signInWithGoogle, loading, error };
}
