import "../global.css";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { supabase } from "../lib/supabase";
import { useAuthStore } from "../stores/auth";
import { getUserProfile } from "@smart-calories/db";

export default function RootLayout() {
  const { session, isLoading, setSession, setLoading } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        try {
          const profile = await getUserProfile(supabase, session.user.id);
          setOnboardingComplete(profile?.onboarding_complete ?? false);
        } catch {
          setOnboardingComplete(false);
        }
      } else {
        setOnboardingComplete(null);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      if (session?.user) {
        try {
          const profile = await getUserProfile(supabase, session.user.id);
          setOnboardingComplete(profile?.onboarding_complete ?? false);
        } catch {
          setOnboardingComplete(false);
        }
      } else {
        setOnboardingComplete(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    // If authenticated but we haven't resolved onboarding status yet, wait
    if (session && onboardingComplete === null) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inOnboardingGroup = segments[0] === "(onboarding)";

    if (!session) {
      if (!inAuthGroup) router.replace("/(auth)");
    } else if (!onboardingComplete && !inOnboardingGroup) {
      router.replace("/(onboarding)");
    } else if (onboardingComplete && (inAuthGroup || inOnboardingGroup)) {
      router.replace("/(app)");
    }
  }, [session, isLoading, segments, onboardingComplete]);

  // Show loading spinner while initial auth + onboarding check is in flight
  if (isLoading || (session && onboardingComplete === null)) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#ffffff" }}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="(app)" />
    </Stack>
  );
}
