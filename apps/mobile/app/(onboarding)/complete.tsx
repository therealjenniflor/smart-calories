import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function OnboardingCompleteScreen() {
  const router = useRouter();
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
