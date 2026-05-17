import { useEffect, useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useOnboardingStore } from "../../stores/onboarding";
import { useAuthStore } from "../../stores/auth";
import { saveOnboardingData } from "../../lib/save-onboarding";

export default function OnboardingCompleteScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const { user } = useAuthStore();
  const [saving, setSaving] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    saveOnboardingData(user.id, store)
      .then(() => {
        store.reset();
        setSaving(false);
      })
      .catch((err) => {
        console.error("Failed to save onboarding:", err);
        setError("Failed to save your data. Please try again.");
        setSaving(false);
      });
  }, []);

  if (saving) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center gap-4">
          <ActivityIndicator size="large" color="#22c55e" />
          <Text className="text-gray-500">Saving your profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center px-6 gap-4">
          <Text className="text-2xl">⚠️</Text>
          <Text className="text-gray-900 font-semibold text-center">{error}</Text>
          <Pressable
            className="bg-green-500 rounded-2xl py-4 px-8 active:opacity-80"
            onPress={() => router.back()}
          >
            <Text className="text-white font-semibold">Go back and try again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-20 h-20 rounded-full bg-green-100 items-center justify-center mb-6">
          <Text className="text-4xl">🎉</Text>
        </View>
        <Text className="text-2xl font-bold text-gray-900 text-center mb-3">You're all set!</Text>
        <Text className="text-gray-500 text-center mb-10">
          Your targets are ready. Let's start building your meal plan.
        </Text>
        <Pressable
          className="bg-green-500 rounded-2xl py-4 px-8 items-center w-full active:opacity-80"
          onPress={() => router.replace("/(app)")}
        >
          <Text className="text-white text-base font-semibold">Go to my dashboard</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
