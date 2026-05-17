import { supabase } from "./supabase";
import { upsertUserProfile, insertBodyMeasurement } from "@smart-calories/db";
import type { OnboardingState } from "../stores/onboarding";
import type { Goal, ExerciseType, UnitSystem, BiologicalSex, BodyDiagramType } from "@smart-calories/db";

export async function saveOnboardingData(
  userId: string,
  state: OnboardingState
): Promise<void> {
  // Save user profile
  await upsertUserProfile(supabase, {
    user_id: userId,
    goal: state.goal as Goal,
    goal_pace_lbs_per_week: state.goal_pace_lbs_per_week,
    goal_weight_lbs: state.goal_weight_lbs,
    estimated_goal_date: state.estimated_goal_date,
    age: parseInt(state.age) || 0,
    biological_sex: state.biological_sex as BiologicalSex,
    height_cm: parseFloat(state.height_cm) || 0,
    weight_kg: parseFloat(state.weight_kg) || 0,
    exercise_days: parseInt(state.exercise_days) || 0,
    exercise_type: (state.exercise_type as ExerciseType) ?? "other",
    session_length_minutes: parseInt(state.session_length_minutes) || 0,
    tdee: state.tdee,
    deficit_kcal: state.deficit_kcal,
    calories_target: state.calories_target,
    protein_g: state.protein_g,
    carbs_g: state.carbs_g,
    fat_g: state.fat_g,
    unit_system: state.unit_system as UnitSystem,
    calorie_mode: "rollover",
    rollover_cap: 300,
    debt_cap: 300,
    slot_distribution: {
      breakfast: 0.22,
      lunch: 0.30,
      dinner: 0.35,
      snack: 0.13,
    },
    body_diagram_type: state.body_diagram_type as BodyDiagramType,
    pace_warning_acknowledged: state.pace_warning_acknowledged,
    onboarding_complete: true,
  });

  // Save starting measurements (only if weight was entered)
  const weightKg = parseFloat(state.weight_measurement);
  if (weightKg > 0) {
    await insertBodyMeasurement(supabase, {
      user_id: userId,
      logged_at: new Date().toISOString(),
      weight_kg: weightKg,
      waist_cm: parseFloat(state.waist_cm) || null,
      stomach_cm: parseFloat(state.stomach_cm) || null,
      chest_cm: parseFloat(state.chest_cm) || null,
      hips_cm: parseFloat(state.hips_cm) || null,
      arms_cm: parseFloat(state.arms_cm) || null,
      thighs_cm: parseFloat(state.thighs_cm) || null,
      shoulders_cm: parseFloat(state.shoulders_cm) || null,
      body_fat_pct: parseFloat(state.body_fat_pct) || null,
    });
  }
}
