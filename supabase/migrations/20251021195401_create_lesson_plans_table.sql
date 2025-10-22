/*
  # Create Lesson Plans System

  ## Overview
  This migration creates the database schema for an AI-powered lesson plan generator
  that generates personalized lesson plans aligned with BNCC (Base Nacional Comum Curricular).

  ## New Tables
  
  ### `lesson_plans`
  Main table storing generated lesson plans with all components:
  - `id` (uuid, primary key) - Unique identifier for each lesson plan
  - `title` (text) - Title/theme of the lesson plan
  - `subject` (text) - Subject area (e.g., Mathematics, Portuguese, Science)
  - `grade_level` (text) - Target grade level (e.g., "1º ano", "5º ano")
  - `duration` (text) - Estimated duration of the lesson
  - `student_count` (integer) - Number of students in the class
  - `ludic_introduction` (text) - Creative and engaging way to introduce the topic
  - `bncc_objective` (text) - Learning objective aligned with BNCC
  - `activity_steps` (jsonb) - Detailed step-by-step activity instructions (array of steps)
  - `evaluation_rubric` (jsonb) - Assessment criteria for teachers (array of criteria)
  - `additional_notes` (text) - Optional additional information or notes
  - `created_at` (timestamptz) - Timestamp of lesson plan creation
  - `updated_at` (timestamptz) - Timestamp of last update

  ## Security
  - Enable Row Level Security (RLS) on `lesson_plans` table
  - Add policy allowing anyone to insert new lesson plans (public access for MVP)
  - Add policy allowing anyone to read lesson plans (public access for MVP)
  
  ## Notes
  - Uses JSONB for flexible storage of activity steps and evaluation criteria
  - Timestamps automatically track creation and updates
  - Grade level stored as text for flexibility with Brazilian education system
  - All text fields use appropriate types for storing AI-generated content
*/

-- Create lesson_plans table
CREATE TABLE IF NOT EXISTS lesson_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subject text NOT NULL,
  grade_level text NOT NULL,
  duration text NOT NULL,
  student_count integer DEFAULT 30,
  ludic_introduction text NOT NULL,
  bncc_objective text NOT NULL,
  activity_steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  evaluation_rubric jsonb NOT NULL DEFAULT '[]'::jsonb,
  additional_notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE lesson_plans ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert lesson plans (public access for MVP)
CREATE POLICY "Allow public insert on lesson plans"
  ON lesson_plans
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Policy: Allow anyone to read lesson plans (public access for MVP)
CREATE POLICY "Allow public read on lesson plans"
  ON lesson_plans
  FOR SELECT
  TO public
  USING (true);

-- Create index for faster queries by subject and grade level
CREATE INDEX IF NOT EXISTS idx_lesson_plans_subject ON lesson_plans(subject);
CREATE INDEX IF NOT EXISTS idx_lesson_plans_grade_level ON lesson_plans(grade_level);
CREATE INDEX IF NOT EXISTS idx_lesson_plans_created_at ON lesson_plans(created_at DESC);