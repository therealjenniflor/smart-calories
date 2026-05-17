// Macro calculator will be implemented in Task 7
export type Goal = "cut" | "recomp" | "bulk" | "maintain";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";
export type Sex = "male" | "female";

export interface MacroTargets {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  tdee: number;
  deficit_kcal: number;
}

export interface UserStats {
  age: number;
  sex: Sex;
  weight_kg: number;
  height_cm: number;
  goal: Goal;
  activity_level: ActivityLevel;
  goal_pace_lbs_per_week?: number;
}

export function calculateMacros(_stats: UserStats): MacroTargets {
  throw new Error("calculateMacros not yet implemented — implement in Task 7");
}
