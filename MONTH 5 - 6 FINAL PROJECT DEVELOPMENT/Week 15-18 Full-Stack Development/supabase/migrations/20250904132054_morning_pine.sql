/*
  # Create categories table for task organization

  1. New Tables
    - `categories`
      - `id` (uuid, primary key) - Unique identifier for each category
      - `name` (text, not null) - Category name
      - `color` (text) - Hex color code for visual identification
      - `user_id` (uuid, foreign key) - Links category to user
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `categories` table
    - Add policies for authenticated users to manage their own categories

  3. Relationships
    - Foreign key constraint linking categories to users
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  color text DEFAULT '#3B82F6',
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage own categories"
  ON categories
  FOR ALL
  TO authenticated
  USING (auth.uid()::text = user_id::text);

-- Create index for faster user lookups
CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id);