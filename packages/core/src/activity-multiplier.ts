// Mirror of ExerciseType from @smart-calories/db — kept local to avoid rootDir constraint
export type ExerciseType = "lifting" | "cardio" | "mixed" | "other";

export interface ActivityInput {
  exercise_days: number;
  exercise_type: ExerciseType;
  session_length_minutes: number;
}

export function getActivityMultiplier(input: ActivityInput): number {
  const { exercise_days, exercise_type, session_length_minutes } = input;

  if (exercise_days === 0) return 1.2; // Sedentary

  // Calculate weekly training minutes
  const weekly_minutes = exercise_days * session_length_minutes;

  // Base multiplier from days
  let base: number;
  if (exercise_days <= 1) base = 1.375;
  else if (exercise_days <= 3) base = 1.55;
  else if (exercise_days <= 5) base = 1.725;
  else base = 1.9;

  // Adjust for session length and type
  let adjustment = 0;
  if (weekly_minutes > 300) adjustment += 0.05; // Long weekly volume
  if (exercise_type === "cardio" || exercise_type === "mixed") {
    if (weekly_minutes > 200) adjustment += 0.05;
  }

  return Math.min(base + adjustment, 1.9); // Cap at very active
}
