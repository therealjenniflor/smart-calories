import { useState, useMemo } from "react";
import { View, Text, Pressable, ScrollView, TextInput, Modal, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import { calculateMacros, formatGoalDate, estimateGoalDate } from "@smart-calories/core";
import type { Goal, Sex } from "@smart-calories/core";
import type { ExerciseType } from "@smart-calories/db";

const GOAL_LABELS: Record<string, string> = {
  cut: "Lose weight",
  recomp: "Get leaner & more muscular",
  bulk: "Build muscle & size",
  maintain: "Maintain",
};

const PACE_LABELS: Record<number, string> = {
  0.5: "Slow",
  1.0: "Recommended",
  1.5: "Fast",
  2.0: "Very Fast",
};

export default function ResultsScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [adjustModalVisible, setAdjustModalVisible] = useState(false);
  const [customCalories, setCustomCalories] = useState("");
  const [customProteinPct, setCustomProteinPct] = useState(0);
  const [customCarbsPct, setCustomCarbsPct] = useState(0);
  const [customFatPct, setCustomFatPct] = useState(0);
  const [isCustomized, setIsCustomized] = useState(false);

  const goal = store.goal as Goal;
  const showGoalDate = goal === "cut" || goal === "bulk";

  // Calculate macros from store data
  const calculated = useMemo(() => {
    return calculateMacros({
      age: parseInt(store.age) || 30,
      sex: (store.biological_sex as Sex) ?? "male",
      weight_kg: parseFloat(store.weight_kg) || 70,
      height_cm: parseFloat(store.height_cm) || 170,
      goal,
      activity: {
        exercise_days: parseInt(store.exercise_days) || 0,
        exercise_type: (store.exercise_type as ExerciseType) ?? "other",
        session_length_minutes: parseInt(store.session_length_minutes) || 0,
      },
      goal_pace_lbs_per_week: store.goal_pace_lbs_per_week ?? 1.0,
    });
  }, [store]);

  // Displayed values (either calculated or customized)
  const displayed = isCustomized
    ? {
        calories: parseInt(customCalories) || calculated.calories,
        protein_g: Math.round(((parseInt(customCalories) || calculated.calories) * customProteinPct) / 100 / 4),
        carbs_g: Math.round(((parseInt(customCalories) || calculated.calories) * customCarbsPct) / 100 / 4),
        fat_g: Math.round(((parseInt(customCalories) || calculated.calories) * customFatPct) / 100 / 9),
        tdee: calculated.tdee,
        deficit_kcal: calculated.deficit_kcal,
      }
    : calculated;

  const goalDate = useMemo(() => {
    if (!showGoalDate) return null;
    const weight_lbs = (parseFloat(store.weight_kg) || 70) * 2.20462;
    const goalWeight = store.goal_weight_lbs ?? (goal === "cut" ? weight_lbs - 20 : weight_lbs + 15);
    return estimateGoalDate(store.goal_pace_lbs_per_week ?? 1.0, weight_lbs, goalWeight);
  }, [store.weight_kg, store.goal_weight_lbs, store.goal_pace_lbs_per_week, goal, showGoalDate]);

  function openAdjustModal() {
    const cals = displayed.calories;
    setCustomCalories(String(cals));
    const protPct = Math.round((displayed.protein_g * 4 / cals) * 100);
    const carbsPct = Math.round((displayed.carbs_g * 4 / cals) * 100);
    const fatPct = Math.round((displayed.fat_g * 9 / cals) * 100);
    setCustomProteinPct(protPct);
    setCustomCarbsPct(carbsPct);
    setCustomFatPct(fatPct);
    setAdjustModalVisible(true);
  }

  function handleSaveCustom() {
    const total = customProteinPct + customCarbsPct + customFatPct;
    if (Math.abs(total - 100) > 2) {
      Alert.alert("Macros must add up to 100%", `Currently: ${total}%`);
      return;
    }
    setIsCustomized(true);
    setAdjustModalVisible(false);
  }

  function handleResetDefaults() {
    setIsCustomized(false);
    setAdjustModalVisible(false);
  }

  function handleContinue() {
    store.setResults({
      calories_target: displayed.calories,
      protein_g: displayed.protein_g,
      carbs_g: displayed.carbs_g,
      fat_g: displayed.fat_g,
      tdee: calculated.tdee,
      deficit_kcal: calculated.deficit_kcal,
      estimated_goal_date: goalDate ? goalDate.toISOString().split("T")[0] : null,
    });
    router.push("/(onboarding)/measurements");
  }

  const paceLabel = store.goal_pace_lbs_per_week
    ? PACE_LABELS[store.goal_pace_lbs_per_week] ?? `${store.goal_pace_lbs_per_week} lbs/wk`
    : "Standard";

  const deficitLabel =
    goal === "bulk"
      ? `+${Math.abs(displayed.deficit_kcal)} kcal surplus`
      : goal === "cut"
      ? `−${displayed.deficit_kcal} kcal deficit`
      : "At maintenance";

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerClassName="px-6 py-8" showsVerticalScrollIndicator={false}>
        {/* Progress */}
        <View className="flex-row gap-1.5 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <View
              key={step}
              className={`h-1 flex-1 rounded-full ${step <= 5 ? "bg-green-500" : "bg-gray-100"}`}
            />
          ))}
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">Your daily targets</Text>
        <Text className="text-gray-500 mb-8">
          Based on your goal and stats. You can adjust these any time.
        </Text>

        {/* Main targets card */}
        <View className="bg-gray-50 rounded-2xl p-6 mb-6">
          {/* Calories hero */}
          <View className="items-center mb-6 pb-6 border-b border-gray-200">
            <Text className="text-5xl font-bold text-gray-900">
              {displayed.calories.toLocaleString()}
            </Text>
            <Text className="text-gray-500 mt-1">kcal / day</Text>
          </View>

          {/* Macro row */}
          <View className="flex-row justify-between">
            {[
              { label: "Protein", grams: displayed.protein_g, color: "bg-blue-500" },
              { label: "Carbs", grams: displayed.carbs_g, color: "bg-amber-500" },
              { label: "Fat", grams: displayed.fat_g, color: "bg-rose-500" },
            ].map((macro) => (
              <View key={macro.label} className="items-center gap-1">
                <View className={`w-3 h-3 rounded-full ${macro.color}`} />
                <Text className="text-xl font-bold text-gray-900">{macro.grams}g</Text>
                <Text className="text-xs text-gray-500">{macro.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Context / breakdown */}
        <View className="bg-white border border-gray-100 rounded-2xl p-5 mb-8 gap-3">
          <View className="flex-row justify-between">
            <Text className="text-sm text-gray-500">Goal</Text>
            <Text className="text-sm font-medium text-gray-900">{GOAL_LABELS[goal] ?? goal}</Text>
          </View>
          {(goal === "cut" || goal === "bulk") ? (
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Pace</Text>
              <Text className="text-sm font-medium text-gray-900">{paceLabel}</Text>
            </View>
          ) : null}
          <View className="flex-row justify-between">
            <Text className="text-sm text-gray-500">Your TDEE</Text>
            <Text className="text-sm font-medium text-gray-900">{calculated.tdee.toLocaleString()} kcal</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-sm text-gray-500">Adjustment</Text>
            <Text className="text-sm font-medium text-gray-900">{deficitLabel}</Text>
          </View>
          {showGoalDate && goalDate ? (
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Est. goal date</Text>
              <Text className="text-sm font-medium text-green-600">{formatGoalDate(goalDate)}</Text>
            </View>
          ) : null}
          {(goal === "recomp" || goal === "maintain") ? (
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Approach</Text>
              <Text className="text-sm font-medium text-gray-900">
                {goal === "recomp" ? "Body recomposition" : "Weight maintenance"}
              </Text>
            </View>
          ) : null}
        </View>

        {/* CTA buttons */}
        <View className="gap-3">
          <Pressable
            className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
            onPress={handleContinue}
          >
            <Text className="text-white text-base font-semibold">Looks good</Text>
          </Pressable>
          <Pressable
            className="border border-gray-200 rounded-2xl py-4 items-center active:opacity-80"
            onPress={openAdjustModal}
          >
            <Text className="text-gray-700 text-base font-medium">Adjust manually</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Adjust Modal */}
      <Modal
        visible={adjustModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setAdjustModalVisible(false)}
      >
        <SafeAreaView className="flex-1 bg-white">
          <ScrollView contentContainerClassName="px-6 py-6" showsVerticalScrollIndicator={false}>
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900">Adjust targets</Text>
              <Pressable onPress={() => setAdjustModalVisible(false)}>
                <Text className="text-gray-500 text-base">Cancel</Text>
              </Pressable>
            </View>

            {/* Calorie input */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-gray-700 mb-1">Daily calories</Text>
              <Text className="text-xs text-gray-400 mb-2">
                Your TDEE is {calculated.tdee.toLocaleString()} kcal. Default target: {calculated.calories.toLocaleString()} kcal.
              </Text>
              <TextInput
                className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                keyboardType="number-pad"
                value={customCalories}
                onChangeText={setCustomCalories}
                placeholder="e.g. 1800"
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* Macro percentages */}
            {[
              { label: "Protein", value: customProteinPct, setter: setCustomProteinPct, min: 20, max: 50, color: "text-blue-600", isFat: false },
              { label: "Carbs", value: customCarbsPct, setter: setCustomCarbsPct, min: 20, max: 60, color: "text-amber-600", isFat: false },
              { label: "Fat", value: customFatPct, setter: setCustomFatPct, min: 15, max: 45, color: "text-rose-600", isFat: true },
            ].map((macro) => {
              const cals = parseInt(customCalories) || calculated.calories;
              const grams = macro.isFat
                ? Math.round((cals * macro.value) / 100 / 9)
                : Math.round((cals * macro.value) / 100 / 4);
              return (
                <View key={macro.label} className="mb-5">
                  <View className="flex-row justify-between mb-2">
                    <Text className={`text-sm font-semibold ${macro.color}`}>{macro.label}</Text>
                    <Text className="text-sm text-gray-700">{macro.value}% · {grams}g</Text>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <Pressable
                      className="w-8 h-8 rounded-lg bg-gray-100 items-center justify-center"
                      onPress={() => macro.setter(Math.max(macro.min, macro.value - 1))}
                    >
                      <Text className="text-gray-700 font-bold">−</Text>
                    </Pressable>
                    <View className="flex-1 h-2 bg-gray-200 rounded-full">
                      <View
                        className="h-2 bg-green-500 rounded-full"
                        style={{ width: `${((macro.value - macro.min) / (macro.max - macro.min)) * 100}%` }}
                      />
                    </View>
                    <Pressable
                      className="w-8 h-8 rounded-lg bg-gray-100 items-center justify-center"
                      onPress={() => macro.setter(Math.min(macro.max, macro.value + 1))}
                    >
                      <Text className="text-gray-700 font-bold">+</Text>
                    </Pressable>
                  </View>
                </View>
              );
            })}

            {/* Total */}
            <View
              className={`flex-row justify-between py-3 px-4 rounded-xl mb-6 ${
                Math.abs(customProteinPct + customCarbsPct + customFatPct - 100) <= 2
                  ? "bg-green-50"
                  : "bg-red-50"
              }`}
            >
              <Text className="text-sm font-semibold text-gray-700">Total</Text>
              <Text
                className={`text-sm font-bold ${
                  Math.abs(customProteinPct + customCarbsPct + customFatPct - 100) <= 2
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {customProteinPct + customCarbsPct + customFatPct}%
              </Text>
            </View>

            <View className="gap-3">
              <Pressable
                className="bg-green-500 rounded-2xl py-4 items-center active:opacity-80"
                onPress={handleSaveCustom}
              >
                <Text className="text-white text-base font-semibold">Save changes</Text>
              </Pressable>
              <Pressable
                className="border border-gray-200 rounded-2xl py-4 items-center active:opacity-80"
                onPress={handleResetDefaults}
              >
                <Text className="text-gray-700 text-base font-medium">Reset to defaults</Text>
              </Pressable>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
