import { useState, useMemo } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import { calculateMacros, estimateGoalDate, formatGoalDate } from "@smart-calories/core";
import type { Goal, Sex } from "@smart-calories/core";
import type { ExerciseType } from "@smart-calories/db";

const PACE_OPTIONS: Array<{
  pace: number;
  label: string;
  badge?: string;
  warning?: "moderate" | "strong";
}> = [
  { pace: 0.5, label: "Slow" },
  { pace: 1.0, label: "Recommended", badge: "★" },
  { pace: 1.5, label: "Fast", warning: "moderate" },
  { pace: 2.0, label: "Very Fast", warning: "strong" },
];

export default function GoalPaceScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [selectedPace, setSelectedPace] = useState<number>(
    store.goal_pace_lbs_per_week ?? 1.0
  );
  const [warningAcknowledged, setWarningAcknowledged] = useState(false);

  const goal = store.goal as Goal;
  const weight_kg = parseFloat(store.weight_kg) || 70;
  const weight_lbs = weight_kg * 2.20462;

  const goalWeightLbs = store.goal_weight_lbs ??
    (goal === "cut" ? weight_lbs - 20 : weight_lbs + 15);

  // Pre-calculate targets for each pace option
  const paceCalcs = useMemo(() => {
    return PACE_OPTIONS.map(({ pace }) => {
      const macros = calculateMacros({
        age: parseInt(store.age) || 30,
        sex: (store.biological_sex as Sex) ?? "male",
        weight_kg,
        height_cm: parseFloat(store.height_cm) || 170,
        goal,
        activity: {
          exercise_days: parseInt(store.exercise_days) || 0,
          exercise_type: (store.exercise_type as ExerciseType) ?? "other",
          session_length_minutes: parseInt(store.session_length_minutes) || 0,
        },
        goal_pace_lbs_per_week: pace,
      });
      const goalDate = estimateGoalDate(pace, weight_lbs, goalWeightLbs);
      return { macros, goalDate };
    });
  }, [store.age, store.biological_sex, weight_kg, store.height_cm, goal, store.exercise_days, store.exercise_type, store.session_length_minutes, goalWeightLbs]);

  const actionWord = goal === "cut" ? "lose" : "gain";

  function handleContinue() {
    const selected = PACE_OPTIONS.find((p) => p.pace === selectedPace)!;
    const needsAck = selected.warning === "strong";
    if (needsAck && !warningAcknowledged) {
      setWarningAcknowledged(true);
      return;
    }
    store.setPace(selectedPace, warningAcknowledged);
    router.push("/(onboarding)/results");
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerClassName="px-6 py-8" showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} className="mb-4">
          <Text className="text-gray-500">← Back</Text>
        </Pressable>
        <View className="flex-row gap-1.5 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <View key={step} className={`h-1 flex-1 rounded-full ${step <= 4 ? "bg-green-500" : "bg-gray-100"}`} />
          ))}
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">
          How fast do you want to {actionWord} weight?
        </Text>
        <Text className="text-gray-500 mb-8">
          Slower is more sustainable. Faster takes more discipline.
        </Text>

        <View className="gap-3 mb-8">
          {PACE_OPTIONS.map(({ pace, label, badge, warning }, idx) => {
            const calc = paceCalcs[idx];
            const isSelected = selectedPace === pace;

            return (
              <Pressable
                key={pace}
                className={`border-2 rounded-2xl p-5 active:opacity-80 ${
                  isSelected
                    ? "border-green-500 bg-green-50"
                    : "border-gray-100 bg-white"
                }`}
                onPress={() => {
                  setSelectedPace(pace);
                  setWarningAcknowledged(false);
                }}
              >
                {/* Header row */}
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-2">
                    <Text className={`text-base font-bold ${isSelected ? "text-green-700" : "text-gray-900"}`}>
                      {label}
                    </Text>
                    {badge ? (
                      <View className="bg-green-100 px-2 py-0.5 rounded-full">
                        <Text className="text-green-700 text-xs font-semibold">{badge} Best</Text>
                      </View>
                    ) : null}
                    {warning === "moderate" ? <Text className="text-lg">⚠️</Text> : null}
                    {warning === "strong" ? <Text className="text-lg">🚨</Text> : null}
                  </View>
                  {isSelected ? (
                    <View className="w-5 h-5 rounded-full bg-green-500 items-center justify-center">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                  ) : null}
                </View>

                {/* Details */}
                <View className="flex-row gap-6">
                  <View>
                    <Text className="text-xs text-gray-400 mb-0.5">You'll {actionWord}</Text>
                    <Text className="text-sm font-semibold text-gray-700">{pace} lbs/week</Text>
                  </View>
                  <View>
                    <Text className="text-xs text-gray-400 mb-0.5">Daily target</Text>
                    <Text className="text-sm font-semibold text-gray-700">{calc.macros.calories.toLocaleString()} kcal</Text>
                  </View>
                  <View>
                    <Text className="text-xs text-gray-400 mb-0.5">Est. goal</Text>
                    <Text className="text-sm font-semibold text-gray-700">{formatGoalDate(calc.goalDate)}</Text>
                  </View>
                </View>

                {/* Warning message */}
                {isSelected && warning === "moderate" ? (
                  <View className="mt-3 bg-amber-50 rounded-xl p-3">
                    <Text className="text-xs text-amber-700 leading-4">
                      Expect more hunger and some muscle loss at this pace. Make sure your protein stays high.
                    </Text>
                  </View>
                ) : null}
                {isSelected && warning === "strong" ? (
                  <View className="mt-3 bg-red-50 rounded-xl p-3">
                    <Text className="text-xs text-red-700 leading-4">
                      {warningAcknowledged
                        ? "You've chosen a very aggressive pace. We strongly recommend starting at Recommended instead."
                        : "This pace is very aggressive and increases risk of muscle loss and burnout. Most people do better starting at Recommended."}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <Pressable
          className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
          onPress={handleContinue}
        >
          <Text className="text-white text-base font-semibold">
            {selectedPace === 2.0 && !warningAcknowledged
              ? "I understand the risks, continue"
              : "Continue"}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
