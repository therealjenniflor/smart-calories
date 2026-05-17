export type Goal = "cut" | "recomp" | "bulk" | "maintain";
export type ExerciseType = "lifting" | "cardio" | "mixed" | "other";
export type UnitSystem = "imperial" | "metric";
export type CalorieMode = "daily_reset" | "rollover" | "weekly_budget";
export type BodyDiagramType = "male" | "female" | "neutral";
export type BiologicalSex = "male" | "female";

export type SlotDistribution = {
  breakfast: number;
  lunch: number;
  dinner: number;
  snack: number;
};

export type UserProfile = {
  id: string;
  user_id: string;
  goal: Goal;
  goal_pace_lbs_per_week: number | null;
  goal_weight_lbs: number | null;
  estimated_goal_date: string | null;
  age: number;
  biological_sex: BiologicalSex;
  height_cm: number;
  weight_kg: number;
  exercise_days: number;
  exercise_type: ExerciseType;
  session_length_minutes: number;
  tdee: number | null;
  deficit_kcal: number | null;
  calories_target: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  unit_system: UnitSystem;
  calorie_mode: CalorieMode;
  rollover_cap: number;
  debt_cap: number;
  slot_distribution: SlotDistribution;
  body_diagram_type: BodyDiagramType;
  pace_warning_acknowledged: boolean;
  onboarding_complete: boolean;
  created_at: string;
  updated_at: string;
};

export type BodyMeasurement = {
  id: string;
  user_id: string;
  logged_at: string;
  weight_kg: number | null;
  waist_cm: number | null;
  stomach_cm: number | null;
  chest_cm: number | null;
  hips_cm: number | null;
  arms_cm: number | null;
  thighs_cm: number | null;
  shoulders_cm: number | null;
  body_fat_pct: number | null;
};

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<UserProfile, "id" | "user_id" | "created_at">>;
        Relationships: [];
      };
      body_measurements: {
        Row: BodyMeasurement;
        Insert: Omit<BodyMeasurement, "id"> & { id?: string };
        Update: Partial<Omit<BodyMeasurement, "id" | "user_id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
