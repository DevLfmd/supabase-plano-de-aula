import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface LessonPlan {
  id?: string;
  title: string;
  subject: string;
  grade_level: string;
  duration: string;
  student_count: number;
  ludic_introduction: string;
  bncc_objective: string;
  activity_steps: ActivityStep[];
  evaluation_rubric: EvaluationCriterion[];
  additional_notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ActivityStep {
  step_number: number;
  description: string;
  duration: string;
  materials?: string[];
}

export interface EvaluationCriterion {
  criterion: string;
  levels: {
    insufficient: string;
    developing: string;
    proficient: string;
    advanced: string;
  };
}
