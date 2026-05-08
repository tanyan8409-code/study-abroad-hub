export type UniversityCategory = 'qs_comprehensive' | 'art' | 'stem' | 'management'

export interface University {
  id: string
  name_zh: string
  name_en: string
  country: string
  category: UniversityCategory
  qs_rank: number | null
  logo_url: string | null
  website_url: string | null
  description_zh: string
  description_en: string
  tags: string[]
  created_at: string
  updated_at: string
}

export interface UniversityDetail {
  id: string
  university_id: string
  language_req_zh: string
  language_req_en: string
  application_req_zh: string
  application_req_en: string
  gpa_requirement: string | null
  fall_deadline: string | null
  spring_deadline: string | null
  tuition_undergraduate: number | null
  tuition_postgraduate: number | null
  tuition_currency: string
  living_cost_per_year: number | null
  living_cost_currency: string
  scholarship_info_zh: string
  scholarship_info_en: string
}

export interface Employment {
  id: string
  university_id: string
  employment_rate: number | null
  avg_salary: number | null
  salary_currency: string
  top_employers_zh: string[]
  top_employers_en: string[]
  industry_distribution_zh: Record<string, number>
  industry_distribution_en: Record<string, number>
  year: number
}

export interface CostRecord {
  id: string
  university_id: string
  item: string
  amount: number
  currency: string
  period: 'year' | 'semester' | 'month' | 'one_time'
  category: 'tuition' | 'living' | 'other'
}

export interface News {
  id: string
  title_zh: string
  title_en: string
  summary_zh: string
  summary_en: string
  source: string
  source_url: string
  country: string
  category: 'policy' | 'application' | 'visa' | 'scholarship' | 'life'
  published_at: string
  created_at: string
}

export interface StatisticData {
  id: string
  category: 'student_count' | 'acceptance_rate' | 'popular_major' | 'scholarship_coverage'
  country: string
  year: number
  data: Record<string, number>
}

export interface LocaleText {
  zh: string
  en: string
}