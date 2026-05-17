import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import type { Goal } from "@smart-calories/db";

const GOALS: Array<{
  id: Goal;
  emoji: string;
  label: string;
  description: string;
}> = [
  {
    id: "cut",
    emoji: "🔥",
    label: "I want to lose weight",
    description: "Eat at a calorie deficit to shed fat while keeping muscle",
  },
  {
    id: "recomp",
    emoji: "💪",
    label: "I want to look leaner and more muscular",
    description:
      "Change body composition — less fat, more muscle, without huge scale movement",
  },
  {
    id: "bulk",
    emoji: "🏋️",
    label: "I want to build muscle and size",
    description: "Eat at a calorie surplus to fuel maximum muscle growth",
  },
  {
    id: "maintain",
    emoji: "⚖️",
    label: "I want to maintain where I am",
    description: "Stay at your current weight and body composition",
  },
];

export default function GoalSelectionScreen() {
  const router = useRouter();
  const { goal, setGoal } = useOnboardingStore();

  function handleSelect(selectedGoal: Goal) {
    setGoal(selectedGoal);
    if (selectedGoal === "recomp") {
      router.push("/(onboarding)/recomp-education");
    } else {
      router.push("/(onboarding)/body-stats");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="px-6 py-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Progress indicator */}
        <View className="flex-row gap-1.5 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <View
              key={step}
              className={`h-1 flex-1 rounded-full ${step === 1 ? "bg-green-500" : "bg-gray-100"}`}
            />
          ))}
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">
          What's your goal?
        </Text>
        <Text className="text-gray-500 mb-8">
          Choose what you want to achieve. We'll build your plan around it.
        </Text>

        <View className="gap-3">
          {GOALS.map((g) => (
            <Pressable
              key={g.id}
              className={`border-2 rounded-2xl p-5 active:opacity-80 ${
                goal === g.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-100 bg-white"
              }`}
              onPress={() => handleSelect(g.id)}
            >
              <Text className="text-2xl mb-2">{g.emoji}</Text>
              <Text
                className={`text-base font-semibold mb-1 ${goal === g.id ? "text-green-700" : "text-gray-900"}`}
              >
                {g.label}
              </Text>
              <Text className="text-sm text-gray-500 leading-5">
                {g.description}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
