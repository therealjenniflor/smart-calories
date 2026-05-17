import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import type { ExerciseType } from "@smart-calories/db";

const DAYS = [0, 1, 2, 3, 4, 5, 6, 7];

const EXERCISE_TYPES: Array<{
  id: ExerciseType;
  emoji: string;
  label: string;
  description: string;
}> = [
  { id: "lifting", emoji: "🏋️", label: "Mostly lifting", description: "Resistance training, weights, bodyweight" },
  { id: "cardio", emoji: "🏃", label: "Mostly cardio", description: "Running, cycling, swimming, classes" },
  { id: "mixed", emoji: "🔀", label: "Mix of both", description: "Some lifting, some cardio" },
  { id: "other", emoji: "🤸", label: "Other / not sure", description: "Sports, yoga, walking, or just getting started" },
];

const SESSION_LENGTHS: Array<{ label: string; description: string; value: number }> = [
  { label: "Under 30 min", description: "~20 min avg", value: 20 },
  { label: "30–45 min", description: "~37 min avg", value: 37 },
  { label: "45–60 min", description: "~52 min avg", value: 52 },
  { label: "Over 60 min", description: "~75 min avg", value: 75 },
];

export default function ActivityLevelScreen() {
  const router = useRouter();
  const {
    goal,
    exercise_days,
    exercise_type,
    session_length_minutes,
    setActivity,
  } = useOnboardingStore();

  const selectedDays = exercise_days !== "" ? parseInt(exercise_days) : null;
  const selectedType = exercise_type;
  const selectedLength = session_length_minutes !== "" ? parseInt(session_length_minutes) : null;

  // Valid when:
  // - days selected
  // - type selected (auto-set to "other" when days === 0)
  // - session length selected
  const isValid =
    selectedDays !== null &&
    selectedType !== null &&
    selectedLength !== null;

  function handleSelectDays(d: number) {
    if (d === 0) {
      setActivity({ exercise_days: "0", exercise_type: "other" });
    } else {
      setActivity({ exercise_days: String(d) });
    }
  }

  function handleSelectType(type: ExerciseType) {
    setActivity({ exercise_type: type });
    // Recomp + cardio-only → warning
    if (goal === "recomp" && type === "cardio") {
      router.push("/(onboarding)/cardio-warning");
    }
  }

  function handleNext() {
    if (!isValid) return;
    if (goal === "recomp" || goal === "maintain") {
      // Recomp and maintain skip pace screen, go directly to results
      router.push("/(onboarding)/results");
    } else {
      router.push("/(onboarding)/goal-pace");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="px-6 py-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Back + Progress */}
        <Pressable onPress={() => router.back()} className="mb-4">
          <Text className="text-gray-500">← Back</Text>
        </Pressable>
        <View className="flex-row gap-1.5 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <View
              key={step}
              className={`h-1 flex-1 rounded-full ${step <= 3 ? "bg-green-500" : "bg-gray-100"}`}
            />
          ))}
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">Your activity level</Text>
        <Text className="text-gray-500 mb-8">
          Be honest — this is the biggest factor in your calorie calculation.
        </Text>

        {/* Q1: Days per week */}
        <View className="mb-8">
          <Text className="text-base font-semibold text-gray-800 mb-4">
            How many days a week do you exercise?
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
            <View className="flex-row gap-2">
              {DAYS.map((d) => (
                <Pressable
                  key={d}
                  className={`w-12 h-12 rounded-xl items-center justify-center border-2 ${
                    selectedDays === d
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                  onPress={() => handleSelectDays(d)}
                >
                  <Text
                    className={`text-base font-semibold ${
                      selectedDays === d ? "text-green-700" : "text-gray-700"
                    }`}
                  >
                    {d}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
          {selectedDays === 0 ? (
            <Text className="text-gray-400 text-sm mt-2">
              That's okay — we'll calculate your sedentary baseline.
            </Text>
          ) : null}
        </View>

        {/* Q2: Exercise type — only show if they exercise */}
        {selectedDays !== null && selectedDays > 0 ? (
          <View className="mb-8">
            <Text className="text-base font-semibold text-gray-800 mb-4">
              What does your training look like?
            </Text>
            <View className="gap-2">
              {EXERCISE_TYPES.map((t) => (
                <Pressable
                  key={t.id}
                  className={`flex-row items-center border-2 rounded-xl p-4 ${
                    selectedType === t.id
                      ? "border-green-500 bg-green-50"
                      : "border-gray-100 bg-white"
                  }`}
                  onPress={() => handleSelectType(t.id)}
                >
                  <Text className="text-xl mr-3">{t.emoji}</Text>
                  <View className="flex-1">
                    <Text
                      className={`text-sm font-semibold ${
                        selectedType === t.id ? "text-green-700" : "text-gray-900"
                      }`}
                    >
                      {t.label}
                    </Text>
                    <Text className="text-xs text-gray-400 mt-0.5">{t.description}</Text>
                  </View>
                  {selectedType === t.id ? (
                    <View className="w-5 h-5 rounded-full bg-green-500 items-center justify-center">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                  ) : null}
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        {/* Q3: Session length — show when days=0 or type is selected */}
        {selectedDays !== null && (selectedDays === 0 || selectedType !== null) ? (
          <View className="mb-8">
            <Text className="text-base font-semibold text-gray-800 mb-4">
              {selectedDays === 0
                ? "If you do any activity, how long are your typical sessions?"
                : "How long are your typical sessions?"}
            </Text>
            <View className="gap-2">
              {SESSION_LENGTHS.map((s) => (
                <Pressable
                  key={s.value}
                  className={`flex-row items-center justify-between border-2 rounded-xl px-4 py-3.5 ${
                    selectedLength === s.value
                      ? "border-green-500 bg-green-50"
                      : "border-gray-100 bg-white"
                  }`}
                  onPress={() => setActivity({ session_length_minutes: String(s.value) })}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedLength === s.value ? "text-green-700" : "text-gray-900"
                    }`}
                  >
                    {s.label}
                  </Text>
                  <Text className="text-xs text-gray-400">{s.description}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        <Pressable
          className={`rounded-2xl py-4 items-center ${
            isValid ? "bg-green-500 active:opacity-80" : "bg-gray-100"
          }`}
          onPress={handleNext}
          disabled={!isValid}
        >
          <Text className={`text-base font-semibold ${isValid ? "text-white" : "text-gray-400"}`}>
            Continue
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
