import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="recomp-education" />
      <Stack.Screen name="cardio-warning" />
      <Stack.Screen name="body-stats" />
      <Stack.Screen name="activity-level" />
      <Stack.Screen name="goal-pace" />
      <Stack.Screen name="results" />
      <Stack.Screen name="measurements" />
      <Stack.Screen name="complete" />
    </Stack>
  );
}
