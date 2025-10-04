-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  github_username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create milestones table
CREATE TABLE public.milestones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('stars', 'commits', 'prs', 'issues', 'anniversary', 'custom')),
  target_value INTEGER,
  current_value INTEGER DEFAULT 0,
  achieved BOOLEAN DEFAULT FALSE,
  achieved_at TIMESTAMP WITH TIME ZONE,
  deadline TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  repository_url TEXT
);

-- Create celebrations table
CREATE TABLE public.celebrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  milestone_id UUID REFERENCES public.milestones(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create achievements table
CREATE TABLE public.achievements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  badge_type TEXT NOT NULL CHECK (badge_type IN ('first_contribution', 'milestone_creator', 'celebration_enthusiast', 'community_builder')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  icon TEXT NOT NULL
);

-- Create user_badges table for the enhanced badge system
CREATE TABLE public.user_badges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- Create github_stats table for caching GitHub data
CREATE TABLE public.github_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  total_commits INTEGER DEFAULT 0,
  total_prs INTEGER DEFAULT 0,
  total_issues INTEGER DEFAULT 0,
  total_stars INTEGER DEFAULT 0,
  top_languages JSONB,
  contribution_data JSONB,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.celebrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view all profiles" ON public.users
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for milestones table
CREATE POLICY "Users can view all milestones" ON public.milestones
  FOR SELECT USING (true);

CREATE POLICY "Users can create milestones" ON public.milestones
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own milestones" ON public.milestones
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own milestones" ON public.milestones
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for celebrations table
CREATE POLICY "Users can view all celebrations" ON public.celebrations
  FOR SELECT USING (true);

CREATE POLICY "Users can create celebrations" ON public.celebrations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for achievements table
CREATE POLICY "Users can view all achievements" ON public.achievements
  FOR SELECT USING (true);

CREATE POLICY "Users can view own achievements" ON public.achievements
  FOR SELECT USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_milestones_user_id ON public.milestones(user_id);
CREATE INDEX idx_milestones_achieved ON public.milestones(achieved);
CREATE INDEX idx_celebrations_milestone_id ON public.celebrations(milestone_id);
CREATE INDEX idx_celebrations_user_id ON public.celebrations(user_id);
CREATE INDEX idx_achievements_user_id ON public.achievements(user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_milestones_updated_at BEFORE UPDATE ON public.milestones
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some dummy data for testing
INSERT INTO public.users (id, github_username, avatar_url, full_name) VALUES
  ('00000000-0000-0000-0000-000000000001', 'johndoe', 'https://avatars.githubusercontent.com/u/1?v=4', 'John Doe'),
  ('00000000-0000-0000-0000-000000000002', 'janedoe', 'https://avatars.githubusercontent.com/u/2?v=4', 'Jane Doe'),
  ('00000000-0000-0000-0000-000000000003', 'opensourcehero', 'https://avatars.githubusercontent.com/u/3?v=4', 'Open Source Hero');

INSERT INTO public.milestones (title, description, type, target_value, current_value, achieved, user_id, repository_url) VALUES
  ('1000 Stars', 'Reach 1000 GitHub stars', 'stars', 1000, 1000, true, '00000000-0000-0000-0000-000000000001', 'https://github.com/johndoe/awesome-project'),
  ('500 Commits', 'Make 500 commits this year', 'commits', 500, 450, false, '00000000-0000-0000-0000-000000000001', 'https://github.com/johndoe/awesome-project'),
  ('50 PRs', 'Submit 50 pull requests', 'prs', 50, 50, true, '00000000-0000-0000-0000-000000000002', 'https://github.com/janedoe/cool-repo'),
  ('Project Anniversary', 'Celebrate 2 years of the project', 'anniversary', 1, 1, true, '00000000-0000-0000-0000-000000000003', 'https://github.com/opensourcehero/legacy-project');

INSERT INTO public.celebrations (milestone_id, user_id, message) VALUES
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '🎉 Amazing work reaching 1000 stars!'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'Congratulations on this incredible milestone!'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Happy anniversary! 🎂'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', 'Two years of amazing contributions!');

INSERT INTO public.achievements (user_id, badge_type, title, description, icon) VALUES
  ('00000000-0000-0000-0000-000000000001', 'milestone_creator', 'Milestone Creator', 'Created your first milestone', '🏆'),
  ('00000000-0000-0000-0000-000000000001', 'celebration_enthusiast', 'Celebration Enthusiast', 'Participated in 10+ celebrations', '🎉'),
  ('00000000-0000-0000-0000-000000000002', 'community_builder', 'Community Builder', 'Helped build the community', '🤝'),
  ('00000000-0000-0000-0000-000000000003', 'first_contribution', 'First Contribution', 'Made your first contribution', '⭐');
