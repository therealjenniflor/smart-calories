import { getActivityMultiplier } from "./activity-multiplier";
import type { ActivityInput } from "./activity-multiplier";

export type Goal = "cut" | "recomp" | "bulk" | "maintain";
export type Sex = "male" | "female";

export interface MacroTargets {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  tdee: number;
  deficit_kcal: number; // negative for bulk (surplus), 0 for maintain/recomp
}

export interface UserStats {
  age: number;
  sex: Sex;
  weight_kg: number;
  height_cm: number;
  goal: Goal;
  activity: ActivityInput;
  goal_pace_lbs_per_week?: number; // only for cut/bulk
}

export function calculateMacros(stats: UserStats): MacroTargets {
  const { age, sex, weight_kg, height_cm, goal, activity, goal_pace_lbs_per_week } = stats;

  // Mifflin-St Jeor BMR
  let bmr: number;
  if (sex === "male") {
    bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + 5;
  } else {
    bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age - 161;
  }

  // TDEE
  const multiplier = getActivityMultiplier(activity);
  const tdee = Math.round(bmr * multiplier);

  // Calorie target based on goal
  let calories: number;
  let deficit_kcal: number;

  switch (goal) {
    case "cut": {
      const pace = goal_pace_lbs_per_week ?? 1.0;
      // 1 lb of fat ≈ 3500 kcal deficit → 500 kcal/day per lb/week
      const daily_deficit = Math.round(pace * 500);
      deficit_kcal = daily_deficit;
      calories = Math.max(tdee - daily_deficit, 1200); // floor at 1200
      break;
    }
    case "bulk": {
      const pace = goal_pace_lbs_per_week ?? 0.5;
      const daily_surplus = Math.round(pace * 500);
      deficit_kcal = -daily_surplus; // negative = surplus
      calories = tdee + daily_surplus;
      break;
    }
    case "recomp":
      deficit_kcal = 0;
      calories = tdee;
      break;
    case "maintain":
      deficit_kcal = 0;
      calories = tdee;
      break;
    default:
      deficit_kcal = 0;
      calories = tdee;
  }

  calories = Math.round(calories);

  // Macro split by goal
  let protein_pct: number, carbs_pct: number, fat_pct: number;
  switch (goal) {
    case "cut":
      protein_pct = 0.40; carbs_pct = 0.35; fat_pct = 0.25;
      break;
    case "recomp": {
      // Protein anchored at 1g/lb bodyweight, rest split
      const protein_g_recomp = Math.round(weight_kg * 2.20462); // 1g per lb
      const remaining_kcal = calories - protein_g_recomp * 4;
      const carbs_g_recomp = Math.round((remaining_kcal * 0.55) / 4);
      const fat_g_recomp = Math.round((remaining_kcal * 0.45) / 9);
      return {
        calories,
        protein_g: protein_g_recomp,
        carbs_g: carbs_g_recomp,
        fat_g: fat_g_recomp,
        tdee,
        deficit_kcal,
      };
    }
    case "bulk":
      protein_pct = 0.30; carbs_pct = 0.45; fat_pct = 0.25;
      break;
    case "maintain":
      protein_pct = 0.30; carbs_pct = 0.40; fat_pct = 0.30;
      break;
    default:
      protein_pct = 0.30; carbs_pct = 0.40; fat_pct = 0.30;
  }

  const protein_g = Math.round((calories * protein_pct) / 4);
  const carbs_g = Math.round((calories * carbs_pct) / 4);
  const fat_g = Math.round((calories * fat_pct) / 9);

  return { calories, protein_g, carbs_g, fat_g, tdee, deficit_kcal };
}

// Calculate estimated goal date
// pace: lbs/week (positive for cut, positive for bulk)
// current_weight_lbs and goal_weight_lbs in lbs
export function estimateGoalDate(
  pace_lbs_per_week: number,
  current_weight_lbs: number,
  goal_weight_lbs: number
): Date {
  const delta = Math.abs(goal_weight_lbs - current_weight_lbs);
  const weeks = delta / pace_lbs_per_week;
  const date = new Date();
  date.setDate(date.getDate() + Math.round(weeks * 7));
  return date;
}

// Format a Date as "Month YYYY" e.g. "October 2026"
export function formatGoalDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}
