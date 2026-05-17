import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";

export default function CardioWarningScreen() {
  const router = useRouter();
  const { setGoal } = useOnboardingStore();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="px-6 py-8"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} className="mb-6">
          <Text className="text-gray-500">← Back</Text>
        </Pressable>

        <View className="w-16 h-16 rounded-2xl bg-amber-100 items-center justify-center mb-6">
          <Text className="text-3xl">⚠️</Text>
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-3">
          Recomp needs resistance training
        </Text>

        <Text className="text-gray-600 leading-6 mb-6">
          Cardio alone burns calories but doesn't build the muscle needed to
          replace fat. Body recomposition requires resistance training — even 2
          days of weight training per week makes a significant difference.
        </Text>

        <Text className="text-gray-600 leading-6 mb-8">
          If you're not lifting yet, consider starting with a Cut goal instead.
          You'll still lose fat, and you can switch to recomp once you're
          training regularly.
        </Text>

        <View className="gap-3">
          <Pressable
            className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
            onPress={() => router.back()}
          >
            <Text className="text-white text-base font-semibold">
              I'll add weight training
            </Text>
          </Pressable>

          <Pressable
            className="border border-gray-200 rounded-2xl py-4 items-center active:opacity-80"
            onPress={() => {
              setGoal("cut");
              router.replace("/(onboarding)");
            }}
          >
            <Text className="text-gray-700 text-base font-medium">
              Switch to Lose Weight instead
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
