-- PULSE DATABASE SCHEMA (PostgreSQL)
-- Run this in your Supabase SQL Editor

-- 1. Profiles: Linked to Supabase Auth
CREATE TYPE user_role AS ENUM ('freelancer', 'client');

CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  bio TEXT,
  role user_role DEFAULT 'freelancer',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Projects: The core work entity
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  client_name TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  slug TEXT UNIQUE NOT NULL,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Activity Logs: The "Proof of Work"
CREATE TABLE activity_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  task_id UUID, -- Optional link to a specific task
  type TEXT NOT NULL CHECK (type IN ('commit', 'figma', 'manual', 'meeting', 'milestone', 'task_update')),
  content TEXT NOT NULL,
  details TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Tasks: Project-specific tasks
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Link activity_logs to tasks
ALTER TABLE activity_logs ADD CONSTRAINT fk_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL;

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Tasks: Users can only see/edit tasks for their own projects
CREATE POLICY "Users can manage tasks for own projects" ON tasks 
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = tasks.project_id AND projects.user_id = auth.uid()
  )
);

-- Public view for tasks
CREATE POLICY "Public view for tasks via project" ON tasks FOR SELECT USING (true);

-- 4. Clients: Passwordless access
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  email TEXT NOT NULL,
  access_token UUID DEFAULT gen_random_uuid() NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS)

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only see/edit their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Projects: Users can only see/edit their own projects
CREATE POLICY "Users can view own projects" ON projects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own projects" ON projects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own projects" ON projects FOR UPDATE USING (auth.uid() = user_id);

-- Activity Logs: Users can see/edit logs for their own projects
CREATE POLICY "Users can manage logs for own projects" ON activity_logs 
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = activity_logs.project_id AND projects.user_id = auth.uid()
  )
);

-- 6. Invoices: Automated billing
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'overdue')),
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Messages: Real-time chat
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for Invoices
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Freelancers can manage invoices for own projects" ON invoices 
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = invoices.project_id AND projects.user_id = auth.uid()
  )
);
CREATE POLICY "Clients can view invoices for their projects" ON invoices
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = invoices.project_id AND projects.client_email = (SELECT email FROM profiles WHERE id = auth.uid())
  )
);

-- RLS for Messages
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view messages for their projects" ON messages
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = messages.project_id AND (projects.user_id = auth.uid() OR projects.client_email = (SELECT email FROM profiles WHERE id = auth.uid()))
  )
);
CREATE POLICY "Users can send messages to their projects" ON messages
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM projects WHERE projects.id = messages.project_id AND (projects.user_id = auth.uid() OR projects.client_email = (SELECT email FROM profiles WHERE id = auth.uid()))
  )
);
