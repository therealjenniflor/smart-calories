import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RecompEducationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="px-6 py-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Progress */}
        <View className="flex-row gap-1.5 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <View
              key={step}
              className={`h-1 flex-1 rounded-full ${step <= 1 ? "bg-green-500" : "bg-gray-100"}`}
            />
          ))}
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">
          Body recomposition
        </Text>
        <Text className="text-gray-500 mb-6">
          Getting leaner and more muscular at the same time. Here's what makes
          it different.
        </Text>

        <View className="bg-green-50 border border-green-100 rounded-2xl p-5 mb-6 gap-3">
          {[
            {
              icon: "📉",
              text: "The scale won't move much — and that's a good sign, not a bad one",
            },
            {
              icon: "📊",
              text: "Your body fat percentage will go down",
            },
            {
              icon: "💪",
              text: "Your muscle definition will increase",
            },
            {
              icon: "⏱️",
              text: "It takes longer than a pure cut or bulk, but you keep your muscle",
            },
          ].map((item, i) => (
            <View key={i} className="flex-row gap-3 items-start">
              <Text className="text-lg">{item.icon}</Text>
              <Text className="text-sm text-green-800 leading-5 flex-1">
                {item.text}
              </Text>
            </View>
          ))}
        </View>

        <View className="bg-amber-50 border border-amber-100 rounded-2xl p-5 mb-8">
          <Text className="text-sm font-semibold text-amber-800 mb-2">
            The secret ingredient
          </Text>
          <Text className="text-sm text-amber-700 leading-5">
            Progressive overload — consistently lifting a little more than last
            time. Smart Calories handles your nutrition. Your job is to make
            sure the weights keep moving up.
          </Text>
        </View>

        <Pressable
          className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
          onPress={() => router.push("/(onboarding)/body-stats")}
        >
          <Text className="text-white text-base font-semibold">
            Got it, let's go
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
