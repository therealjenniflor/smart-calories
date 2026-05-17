import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 justify-between pb-8">
        {/* Logo / Hero */}
        <View className="flex-1 items-center justify-center gap-4">
          <View className="w-20 h-20 rounded-2xl bg-green-500 items-center justify-center">
            <Text className="text-white text-4xl font-bold">S</Text>
          </View>
          <Text className="text-3xl font-bold text-gray-900 text-center">
            Smart Calories
          </Text>
          <Text className="text-base text-gray-500 text-center max-w-xs">
            Know what's in your fridge. Eat toward your goal. No math required.
          </Text>
        </View>

        {/* CTA Buttons */}
        <View className="gap-3">
          <Pressable
            className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
            onPress={() => router.push("/(auth)/sign-up")}
          >
            <Text className="text-white text-base font-semibold">Get started</Text>
          </Pressable>

          <Pressable
            className="border border-gray-200 rounded-2xl py-4 items-center active:opacity-80"
            onPress={() => router.push("/(auth)/sign-in")}
          >
            <Text className="text-gray-700 text-base font-semibold">
              I already have an account
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
