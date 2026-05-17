import { create } from "zustand";
import type { Goal, ExerciseType, UnitSystem, BiologicalSex, BodyDiagramType } from "@smart-calories/db";

export interface OnboardingState {
  // Step 1: Goal
  goal: Goal | null;

  // Step 3: Body Stats
  age: string;
  biological_sex: BiologicalSex | null;
  height_cm: string;
  weight_kg: string;
  unit_system: UnitSystem;

  // Step 4: Activity
  exercise_days: string;
  exercise_type: ExerciseType | null;
  session_length_minutes: string;

  // Step 5: Pace
  goal_pace_lbs_per_week: number | null;
  pace_warning_acknowledged: boolean;

  // Step 6: Results (calculated, set after macro calc)
  calories_target: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  tdee: number | null;
  deficit_kcal: number | null;
  estimated_goal_date: string | null;
  goal_weight_lbs: number | null;

  // Step 9: Measurements
  body_diagram_type: BodyDiagramType;
  weight_measurement: string;
  waist_cm: string;
  stomach_cm: string;
  chest_cm: string;
  hips_cm: string;
  arms_cm: string;
  thighs_cm: string;
  shoulders_cm: string;
  body_fat_pct: string;

  // Actions
  setGoal: (goal: Goal) => void;
  setBodyStats: (stats: Partial<Pick<OnboardingState, "age" | "biological_sex" | "height_cm" | "weight_kg" | "unit_system">>) => void;
  setActivity: (activity: Partial<Pick<OnboardingState, "exercise_days" | "exercise_type" | "session_length_minutes">>) => void;
  setPace: (pace: number | null, acknowledged: boolean) => void;
  setResults: (results: Partial<Pick<OnboardingState, "calories_target" | "protein_g" | "carbs_g" | "fat_g" | "tdee" | "deficit_kcal" | "estimated_goal_date" | "goal_weight_lbs">>) => void;
  setBodyDiagramType: (type: BodyDiagramType) => void;
  setMeasurements: (measurements: Partial<Pick<OnboardingState, "weight_measurement" | "waist_cm" | "stomach_cm" | "chest_cm" | "hips_cm" | "arms_cm" | "thighs_cm" | "shoulders_cm" | "body_fat_pct">>) => void;
  reset: () => void;
}

const initialState = {
  goal: null,
  age: "",
  biological_sex: null,
  height_cm: "",
  weight_kg: "",
  unit_system: "imperial" as UnitSystem,
  exercise_days: "",
  exercise_type: null,
  session_length_minutes: "",
  goal_pace_lbs_per_week: null,
  pace_warning_acknowledged: false,
  calories_target: null,
  protein_g: null,
  carbs_g: null,
  fat_g: null,
  tdee: null,
  deficit_kcal: null,
  estimated_goal_date: null,
  goal_weight_lbs: null,
  body_diagram_type: "neutral" as BodyDiagramType,
  weight_measurement: "",
  waist_cm: "",
  stomach_cm: "",
  chest_cm: "",
  hips_cm: "",
  arms_cm: "",
  thighs_cm: "",
  shoulders_cm: "",
  body_fat_pct: "",
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...initialState,
  setGoal: (goal) => set({ goal }),
  setBodyStats: (stats) => set(stats),
  setActivity: (activity) => set(activity),
  setPace: (goal_pace_lbs_per_week, pace_warning_acknowledged) =>
    set({ goal_pace_lbs_per_week, pace_warning_acknowledged }),
  setResults: (results) => set(results),
  setBodyDiagramType: (body_diagram_type) => set({ body_diagram_type }),
  setMeasurements: (measurements) => set(measurements),
  reset: () => set(initialState),
}));
