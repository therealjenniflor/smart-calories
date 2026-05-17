import { useState } from "react";
import { View, Text, Pressable, TextInput, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboardingStore } from "../../stores/onboarding";
import type { UnitSystem, BiologicalSex } from "@smart-calories/db";
import { ftInToCm, cmToFtIn, lbsToKg, kgToLbs } from "../../lib/units";

export default function BodyStatsScreen() {
  const router = useRouter();
  const {
    age, biological_sex, height_cm, weight_kg, unit_system,
    setBodyStats,
  } = useOnboardingStore();

  // Local display state (convert store's cm/kg for display)
  const [localAge, setLocalAge] = useState(age);
  const [localSex, setLocalSex] = useState<BiologicalSex | null>(biological_sex);
  const [localUnit, setLocalUnit] = useState<UnitSystem>(unit_system);

  // Height display state
  const storedHeightCm = parseFloat(height_cm) || 0;
  const { feet: initFt, inches: initIn } = cmToFtIn(storedHeightCm || 177.8); // default ~5'10"
  const [heightFt, setHeightFt] = useState(storedHeightCm ? String(initFt) : "");
  const [heightIn, setHeightIn] = useState(storedHeightCm ? String(initIn) : "");
  const [heightCm, setHeightCm] = useState(storedHeightCm ? String(storedHeightCm) : "");

  // Weight display state
  const storedWeightKg = parseFloat(weight_kg) || 0;
  const [weightLbs, setWeightLbs] = useState(storedWeightKg ? String(kgToLbs(storedWeightKg)) : "");
  const [weightKg, setWeightKg] = useState(storedWeightKg ? String(storedWeightKg) : "");

  function switchUnit(newUnit: UnitSystem) {
    if (newUnit === localUnit) return;
    setLocalUnit(newUnit);

    if (newUnit === "metric") {
      // Convert ft/in → cm
      const ft = parseFloat(heightFt) || 0;
      const ins = parseFloat(heightIn) || 0;
      if (ft || ins) setHeightCm(String(ftInToCm(ft, ins)));
      // Convert lbs → kg
      const lbs = parseFloat(weightLbs) || 0;
      if (lbs) setWeightKg(String(lbsToKg(lbs)));
    } else {
      // Convert cm → ft/in
      const cm = parseFloat(heightCm) || 0;
      if (cm) {
        const { feet, inches } = cmToFtIn(cm);
        setHeightFt(String(feet));
        setHeightIn(String(inches));
      }
      // Convert kg → lbs
      const kg = parseFloat(weightKg) || 0;
      if (kg) setWeightLbs(String(kgToLbs(kg)));
    }
  }

  function getHeightCmValue(): number {
    if (localUnit === "metric") return parseFloat(heightCm) || 0;
    const ft = parseFloat(heightFt) || 0;
    const ins = parseFloat(heightIn) || 0;
    return ftInToCm(ft, ins);
  }

  function getWeightKgValue(): number {
    if (localUnit === "metric") return parseFloat(weightKg) || 0;
    return lbsToKg(parseFloat(weightLbs) || 0);
  }

  const isValid =
    localAge.length > 0 &&
    parseInt(localAge) >= 13 &&
    parseInt(localAge) <= 100 &&
    localSex !== null &&
    getHeightCmValue() > 0 &&
    getWeightKgValue() > 0;

  function handleNext() {
    if (!isValid || !localSex) return;
    setBodyStats({
      age: localAge,
      biological_sex: localSex,
      height_cm: String(getHeightCmValue()),
      weight_kg: String(getWeightKgValue()),
      unit_system: localUnit,
    });
    router.push("/(onboarding)/activity-level");
  }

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
          {/* Back + progress */}
          <Pressable onPress={() => router.back()} className="mb-4">
            <Text className="text-gray-500">← Back</Text>
          </Pressable>
          <View className="flex-row gap-1.5 mb-8">
            {[1, 2, 3, 4, 5, 6, 7].map((step) => (
              <View
                key={step}
                className={`h-1 flex-1 rounded-full ${step <= 2 ? "bg-green-500" : "bg-gray-100"}`}
              />
            ))}
          </View>

          <Text className="text-2xl font-bold text-gray-900 mb-2">Your body stats</Text>
          <Text className="text-gray-500 mb-8">Used to calculate your daily calorie and macro targets.</Text>

          {/* Unit picker */}
          <View className="flex-row bg-gray-100 rounded-xl p-1 mb-8">
            {(["imperial", "metric"] as UnitSystem[]).map((unit) => (
              <Pressable
                key={unit}
                className={`flex-1 py-2.5 rounded-lg items-center ${localUnit === unit ? "bg-white shadow-sm" : ""}`}
                onPress={() => switchUnit(unit)}
              >
                <Text className={`text-sm font-medium ${localUnit === unit ? "text-gray-900" : "text-gray-500"}`}>
                  {unit === "imperial" ? "Imperial (lbs, ft)" : "Metric (kg, cm)"}
                </Text>
              </Pressable>
            ))}
          </View>

          <View className="gap-6">
            {/* Age */}
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Age</Text>
              <TextInput
                className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                placeholder="Years"
                placeholderTextColor="#9ca3af"
                keyboardType="number-pad"
                value={localAge}
                onChangeText={setLocalAge}
                maxLength={3}
              />
              {localAge && (parseInt(localAge) < 13 || parseInt(localAge) > 100) ? (
                <Text className="text-red-500 text-xs mt-1">Age must be between 13 and 100</Text>
              ) : null}
            </View>

            {/* Biological Sex */}
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Biological sex</Text>
              <Text className="text-xs text-gray-400 mb-3">Used only for calorie calculations (Mifflin-St Jeor formula)</Text>
              <View className="flex-row gap-3">
                {(["male", "female"] as BiologicalSex[]).map((sex) => (
                  <Pressable
                    key={sex}
                    className={`flex-1 border-2 rounded-xl py-3 items-center ${
                      localSex === sex ? "border-green-500 bg-green-50" : "border-gray-200 bg-white"
                    }`}
                    onPress={() => setLocalSex(sex)}
                  >
                    <Text className="text-lg mb-1">{sex === "male" ? "♂" : "♀"}</Text>
                    <Text className={`text-sm font-medium ${localSex === sex ? "text-green-700" : "text-gray-700"}`}>
                      {sex === "male" ? "Male" : "Female"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Height */}
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Height</Text>
              {localUnit === "imperial" ? (
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <TextInput
                      className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                      placeholder="ft"
                      placeholderTextColor="#9ca3af"
                      keyboardType="number-pad"
                      value={heightFt}
                      onChangeText={setHeightFt}
                      maxLength={1}
                    />
                  </View>
                  <View className="flex-1">
                    <TextInput
                      className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                      placeholder="in"
                      placeholderTextColor="#9ca3af"
                      keyboardType="decimal-pad"
                      value={heightIn}
                      onChangeText={setHeightIn}
                      maxLength={4}
                    />
                  </View>
                </View>
              ) : (
                <TextInput
                  className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                  placeholder="cm"
                  placeholderTextColor="#9ca3af"
                  keyboardType="decimal-pad"
                  value={heightCm}
                  onChangeText={setHeightCm}
                />
              )}
            </View>

            {/* Weight */}
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Weight</Text>
              {localUnit === "imperial" ? (
                <TextInput
                  className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                  placeholder="lbs"
                  placeholderTextColor="#9ca3af"
                  keyboardType="decimal-pad"
                  value={weightLbs}
                  onChangeText={setWeightLbs}
                />
              ) : (
                <TextInput
                  className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
                  placeholder="kg"
                  placeholderTextColor="#9ca3af"
                  keyboardType="decimal-pad"
                  value={weightKg}
                  onChangeText={setWeightKg}
                />
              )}
            </View>
          </View>

          <Pressable
            className={`mt-10 rounded-2xl py-4 items-center ${isValid ? "bg-green-500 active:opacity-80" : "bg-gray-100"}`}
            onPress={handleNext}
            disabled={!isValid}
          >
            <Text className={`text-base font-semibold ${isValid ? "text-white" : "text-gray-400"}`}>
              Continue
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
