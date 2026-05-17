import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import { lbsToKg, kgToLbs } from "../../lib/units";
import type { BodyDiagramType } from "@smart-calories/db";

const MEASUREMENT_INSTRUCTIONS: Record<
  string,
  { title: string; where: string; how: string; commonMistake: string }
> = {
  weight: {
    title: "Weight",
    where: "Use a scale on a hard, flat surface",
    how: "Weigh yourself first thing in the morning, after using the bathroom, before eating or drinking",
    commonMistake: "Weighing at different times of day — morning weight is most consistent",
  },
  waist: {
    title: "Waist",
    where: "The narrowest point of your torso — 1–2 inches ABOVE your belly button",
    how: "Stand tall, exhale normally (don't suck in), wrap the tape around your natural waist",
    commonMistake: "Measuring at the belly button — that's your stomach measurement, not waist",
  },
  stomach: {
    title: "Stomach (navel)",
    where: "AT your belly button — the widest part of your abdomen",
    how: "Breathe out naturally and measure at navel height",
    commonMistake: "Confusing this with waist — stomach is typically 2–4 inches larger than waist",
  },
  chest: {
    title: "Chest",
    where: "Across the fullest part of your chest, under your armpits",
    how: "Arms relaxed at sides, tape level all the way around",
    commonMistake: "Measuring with arms raised or tape at an angle",
  },
  hips: {
    title: "Hips",
    where: "The widest part of your hips and buttocks",
    how: "Stand with feet together, measure around the fullest point",
    commonMistake: "Measuring too high — hips are lower than you think",
  },
  arms: {
    title: "Arms (bicep)",
    where: "The midpoint of your upper arm, between shoulder and elbow",
    how: "Arm relaxed at side, measure the largest part of your bicep",
    commonMistake: "Flexing — measure relaxed for a consistent baseline",
  },
  thighs: {
    title: "Thighs",
    where: "The midpoint of your upper thigh",
    how: "Stand with feet slightly apart, measure the largest part of one thigh",
    commonMistake: "Switching legs between check-ins — pick one and stick with it",
  },
  shoulders: {
    title: "Shoulders",
    where: "Around the widest point of your shoulders",
    how: "Arms relaxed, tape level around both shoulders",
    commonMistake: "Slouching — stand tall for this measurement",
  },
  body_fat: {
    title: "Body Fat %",
    where: "No specific location — use a smart scale, calipers, or DEXA scan",
    how: "Smart scales measure bioelectrical impedance — weigh at the same time each day for consistency",
    commonMistake: "Using different methods each time — pick one method and stick with it",
  },
};

const SILHOUETTES: Array<{ id: BodyDiagramType; label: string; symbol: string }> = [
  { id: "male", label: "Male", symbol: "♂" },
  { id: "neutral", label: "Neutral", symbol: "⚬" },
  { id: "female", label: "Female", symbol: "♀" },
];

type MeasurementKey =
  | "weight_measurement"
  | "waist_cm"
  | "stomach_cm"
  | "chest_cm"
  | "hips_cm"
  | "arms_cm"
  | "thighs_cm"
  | "shoulders_cm";

const MEASUREMENTS: Array<{
  key: string;
  label: string;
  storeKey: MeasurementKey;
  required: boolean;
}> = [
  { key: "weight", label: "Weight", storeKey: "weight_measurement", required: true },
  { key: "waist", label: "Waist", storeKey: "waist_cm", required: false },
  { key: "stomach", label: "Stomach (navel)", storeKey: "stomach_cm", required: false },
  { key: "chest", label: "Chest", storeKey: "chest_cm", required: false },
  { key: "hips", label: "Hips", storeKey: "hips_cm", required: false },
  { key: "arms", label: "Arms (bicep)", storeKey: "arms_cm", required: false },
  { key: "thighs", label: "Thighs", storeKey: "thighs_cm", required: false },
  { key: "shoulders", label: "Shoulders", storeKey: "shoulders_cm", required: false },
];

function cmToIn(cm: number): number {
  return Math.round(cm * 0.3937 * 10) / 10;
}

function inToCm(inches: number): number {
  return Math.round((inches / 0.3937) * 10) / 10;
}

export default function MeasurementsScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [activeInstruction, setActiveInstruction] = useState<string | null>(null);

  const isImperial = store.unit_system === "imperial";
  const measurementUnit = isImperial ? "in" : "cm";
  const weightUnit = isImperial ? "lbs" : "kg";

  // Local input state — all in display units; stored in metric
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    MEASUREMENTS.forEach(({ key, storeKey }) => {
      const stored = store[storeKey] as string;
      const parsed = parseFloat(stored);
      if (stored && parsed > 0) {
        if (key === "weight") {
          init[key] = isImperial ? String(kgToLbs(parsed)) : stored;
        } else {
          init[key] = isImperial ? String(cmToIn(parsed)) : stored;
        }
      } else {
        init[key] = "";
      }
    });
    return init;
  });

  const isValid = values.weight.length > 0 && parseFloat(values.weight) > 0;

  function toMetric(key: string, displayValue: string): string {
    const val = parseFloat(displayValue);
    if (!val || isNaN(val)) return "";
    if (key === "weight") {
      return isImperial ? String(lbsToKg(val)) : String(val);
    }
    return isImperial ? String(inToCm(val)) : String(val);
  }

  function handleContinue() {
    if (!isValid) return;
    store.setMeasurements({
      weight_measurement: toMetric("weight", values.weight ?? ""),
      waist_cm: toMetric("waist", values.waist ?? ""),
      stomach_cm: toMetric("stomach", values.stomach ?? ""),
      chest_cm: toMetric("chest", values.chest ?? ""),
      hips_cm: toMetric("hips", values.hips ?? ""),
      arms_cm: toMetric("arms", values.arms ?? ""),
      thighs_cm: toMetric("thighs", values.thighs ?? ""),
      shoulders_cm: toMetric("shoulders", values.shoulders ?? ""),
    });
    router.push("/(onboarding)/complete");
  }

  const instruction = activeInstruction ? MEASUREMENT_INSTRUCTIONS[activeInstruction] : null;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="px-6 py-8"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back + Progress */}
          <Pressable onPress={() => router.back()} className="mb-4">
            <Text className="text-gray-500">← Back</Text>
          </Pressable>
          <View className="flex-row gap-1.5 mb-8">
            {[1, 2, 3, 4, 5, 6, 7].map((step) => (
              <View
                key={step}
                className={`h-1 flex-1 rounded-full ${step <= 6 ? "bg-green-500" : "bg-gray-100"}`}
              />
            ))}
          </View>

          <Text className="text-2xl font-bold text-gray-900 mb-2">Starting measurements</Text>
          <Text className="text-gray-500 mb-2">
            Before you start, let's log your baseline. You only need to do this once a week after today.
          </Text>

          {/* Waist vs Stomach callout */}
          <View className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-8">
            <Text className="text-xs font-semibold text-amber-800 mb-1">Waist vs. Stomach</Text>
            <Text className="text-xs text-amber-700 leading-4">
              <Text className="font-semibold">Waist</Text> = narrowest point, 1–2 inches ABOVE your belly button.{"\n"}
              <Text className="font-semibold">Stomach</Text> = AT your belly button. Typically 2–4 inches larger than waist.
            </Text>
          </View>

          {/* Silhouette selector */}
          <Text className="text-sm font-semibold text-gray-700 mb-3">Body diagram</Text>
          <View className="flex-row bg-gray-100 rounded-xl p-1 mb-6">
            {SILHOUETTES.map(({ id, label, symbol }) => (
              <Pressable
                key={id}
                className={`flex-1 py-2.5 rounded-lg items-center ${
                  store.body_diagram_type === id ? "bg-white shadow-sm" : ""
                }`}
                onPress={() => store.setBodyDiagramType(id)}
              >
                <Text className="text-base">{symbol}</Text>
                <Text
                  className={`text-xs mt-0.5 ${
                    store.body_diagram_type === id ? "text-gray-900 font-medium" : "text-gray-500"
                  }`}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Measurement inputs */}
          <Text className="text-sm font-semibold text-gray-700 mb-4">
            All measurements in {isImperial ? "inches" : "centimeters"} except weight
          </Text>

          <View className="gap-4">
            {MEASUREMENTS.map(({ key, label, required }) => (
              <View key={key}>
                <View className="flex-row items-center justify-between mb-1.5">
                  <View className="flex-row items-center gap-1.5">
                    <Text className="text-sm font-medium text-gray-700">{label}</Text>
                    {required ? (
                      <Text className="text-green-500 text-xs">required</Text>
                    ) : null}
                  </View>
                  <Pressable
                    className="px-2 py-1 rounded-lg bg-gray-100"
                    onPress={() => setActiveInstruction(key)}
                  >
                    <Text className="text-xs text-gray-500">How to measure</Text>
                  </Pressable>
                </View>
                <View className="flex-row items-center gap-2">
                  <TextInput
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                    placeholder={`0 ${key === "weight" ? weightUnit : measurementUnit}`}
                    placeholderTextColor="#9ca3af"
                    keyboardType="decimal-pad"
                    value={values[key] ?? ""}
                    onChangeText={(v) => setValues((prev) => ({ ...prev, [key]: v }))}
                  />
                  <Text className="text-sm text-gray-400 w-8">
                    {key === "weight" ? weightUnit : measurementUnit}
                  </Text>
                </View>
              </View>
            ))}

            {/* Body fat % — optional, managed directly in store */}
            <View>
              <View className="flex-row items-center justify-between mb-1.5">
                <Text className="text-sm font-medium text-gray-700">
                  Body Fat%{" "}
                  <Text className="text-gray-400 font-normal">(optional)</Text>
                </Text>
                <Pressable
                  className="px-2 py-1 rounded-lg bg-gray-100"
                  onPress={() => setActiveInstruction("body_fat")}
                >
                  <Text className="text-xs text-gray-500">About this</Text>
                </Pressable>
              </View>
              <View className="flex-row items-center gap-2">
                <TextInput
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                  placeholder="0 %"
                  placeholderTextColor="#9ca3af"
                  keyboardType="decimal-pad"
                  value={store.body_fat_pct}
                  onChangeText={(v) => store.setMeasurements({ body_fat_pct: v })}
                />
                <Text className="text-sm text-gray-400 w-8">%</Text>
              </View>
              <Text className="text-xs text-gray-400 mt-1">
                Use a smart scale or calipers. Skip if you don't have a way to measure.
              </Text>
            </View>
          </View>

          <Pressable
            className={`mt-10 rounded-2xl py-4 items-center ${
              isValid ? "bg-green-500 active:opacity-80" : "bg-gray-100"
            }`}
            onPress={handleContinue}
            disabled={!isValid}
          >
            <Text className={`text-base font-semibold ${isValid ? "text-white" : "text-gray-400"}`}>
              Save and continue
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Instruction Modal */}
      <Modal
        visible={activeInstruction !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setActiveInstruction(null)}
      >
        <SafeAreaView className="flex-1 bg-white">
          <View className="px-6 py-6">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900">
                {instruction?.title ?? ""}
              </Text>
              <Pressable
                onPress={() => setActiveInstruction(null)}
                className="bg-gray-100 rounded-full w-8 h-8 items-center justify-center"
              >
                <Text className="text-gray-600 font-bold">x</Text>
              </Pressable>
            </View>

            {instruction ? (
              <View className="gap-5">
                <View className="bg-blue-50 rounded-xl p-4">
                  <Text className="text-xs font-semibold text-blue-700 mb-1 uppercase tracking-wide">
                    Where
                  </Text>
                  <Text className="text-sm text-blue-800 leading-5">{instruction.where}</Text>
                </View>
                <View className="bg-green-50 rounded-xl p-4">
                  <Text className="text-xs font-semibold text-green-700 mb-1 uppercase tracking-wide">
                    How
                  </Text>
                  <Text className="text-sm text-green-800 leading-5">{instruction.how}</Text>
                </View>
                <View className="bg-amber-50 rounded-xl p-4">
                  <Text className="text-xs font-semibold text-amber-700 mb-1 uppercase tracking-wide">
                    Common mistake
                  </Text>
                  <Text className="text-sm text-amber-800 leading-5">{instruction.commonMistake}</Text>
                </View>
              </View>
            ) : null}
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
