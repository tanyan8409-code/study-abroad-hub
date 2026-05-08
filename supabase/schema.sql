-- Supabase Database Schema for Study Abroad Hub

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Universities table
CREATE TABLE universities (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name_zh TEXT NOT NULL,
  name_en TEXT NOT NULL,
  country TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('qs_comprehensive', 'art', 'stem', 'management')),
  qs_rank INTEGER,
  logo_url TEXT,
  website_url TEXT,
  description_zh TEXT DEFAULT '',
  description_en TEXT DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- University details table
CREATE TABLE university_details (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  university_id UUID REFERENCES universities(id) ON DELETE CASCADE UNIQUE,
  language_req_zh TEXT DEFAULT '',
  language_req_en TEXT DEFAULT '',
  application_req_zh TEXT DEFAULT '',
  application_req_en TEXT DEFAULT '',
  gpa_requirement TEXT,
  fall_deadline DATE,
  spring_deadline DATE,
  tuition_undergraduate INTEGER,
  tuition_postgraduate INTEGER,
  tuition_currency TEXT DEFAULT 'USD',
  living_cost_per_year INTEGER,
  living_cost_currency TEXT DEFAULT 'USD',
  scholarship_info_zh TEXT DEFAULT '',
  scholarship_info_en TEXT DEFAULT ''
);

-- Employment data table
CREATE TABLE employment (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
  employment_rate DECIMAL(5,2),
  avg_salary INTEGER,
  salary_currency TEXT DEFAULT 'USD',
  top_employers_zh JSONB DEFAULT '[]',
  top_employers_en JSONB DEFAULT '[]',
  industry_distribution_zh JSONB DEFAULT '{}',
  industry_distribution_en JSONB DEFAULT '{}',
  year INTEGER NOT NULL DEFAULT EXTRACT(YEAR FROM NOW()),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cost records table
CREATE TABLE cost_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  amount INTEGER NOT NULL,
  currency TEXT DEFAULT 'USD',
  period TEXT CHECK (period IN ('year', 'semester', 'month', 'one_time')) DEFAULT 'year',
  category TEXT CHECK (category IN ('tuition', 'living', 'other')) DEFAULT 'tuition'
);

-- News table
CREATE TABLE news (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title_zh TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_zh TEXT DEFAULT '',
  summary_en TEXT DEFAULT '',
  source TEXT NOT NULL,
  source_url TEXT,
  country TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('policy', 'application', 'visa', 'scholarship', 'life')),
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Statistics table
CREATE TABLE statistics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('student_count', 'acceptance_rate', 'popular_major', 'scholarship_coverage')),
  country TEXT NOT NULL,
  year INTEGER NOT NULL,
  data JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_universities_category ON universities(category);
CREATE INDEX idx_universities_country ON universities(country);
CREATE INDEX idx_universities_qs_rank ON universities(qs_rank);
CREATE INDEX idx_universities_tags ON universities USING GIN (tags);
CREATE INDEX idx_news_category ON news(category);
CREATE INDEX idx_news_country ON news(country);
CREATE INDEX idx_news_published_at ON news(published_at DESC);
CREATE INDEX idx_statistics_category_year ON statistics(category, year);
CREATE INDEX idx_employment_university_year ON employment(university_id, year);

-- Enable Row Level Security
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE university_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE employment ENABLE ROW LEVEL SECURITY;
ALTER TABLE cost_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE statistics ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Public read universities" ON universities FOR SELECT USING (true);
CREATE POLICY "Public read university_details" ON university_details FOR SELECT USING (true);
CREATE POLICY "Public read employment" ON employment FOR SELECT USING (true);
CREATE POLICY "Public read cost_records" ON cost_records FOR SELECT USING (true);
CREATE POLICY "Public read news" ON news FOR SELECT USING (true);
CREATE POLICY "Public read statistics" ON statistics FOR SELECT USING (true);

-- Service role full access policies (for admin/scrapers)
CREATE POLICY "Service role full access universities" ON universities FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access university_details" ON university_details FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access employment" ON employment FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access cost_records" ON cost_records FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access news" ON news FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access statistics" ON statistics FOR ALL USING (auth.role() = 'service_role');