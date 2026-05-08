import { getDictionary, type Locale } from '@/i18n/dictionaries'
import { supabase } from '@/lib/supabase'
import StatisticsCharts from './StatisticsCharts'

interface PageProps {
  params: Promise<{ locale: string }>
}

export default async function StatisticsPage({ params }: PageProps) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  let studentCountData: any[] = []
  let acceptanceRateData: any[] = []
  let popularMajorData: any[] = []
  let scholarshipData: any[] = []
  let costData: any[] = []

  if (supabase) {
    const [studentCountRes, acceptanceRateRes, popularMajorRes, scholarshipRes, costsRes] =
      await Promise.all([
        supabase.from('statistics').select('*').eq('category', 'student_count').order('year'),
        supabase.from('statistics').select('*').eq('category', 'acceptance_rate').order('year'),
        supabase.from('statistics').select('*').eq('category', 'popular_major').order('year', { ascending: false }).limit(1),
        supabase.from('statistics').select('*').eq('category', 'scholarship_coverage').order('year', { ascending: false }).limit(10),
        supabase.from('cost_records').select('*, universities(name_zh, name_en, country)').order('amount').limit(100),
      ])

    studentCountData = studentCountRes.data || []
    acceptanceRateData = acceptanceRateRes.data || []
    popularMajorData = popularMajorRes.data || []
    scholarshipData = scholarshipRes.data || []
    costData = costsRes.data || []
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{dict.statistics.title}</h1>
      <p className="text-gray-500 mb-8">
        {locale === 'zh'
          ? '基于公开数据的留学趋势分析与成本对比'
          : 'Data-driven study abroad trend analysis and cost comparison'}
      </p>

      <StatisticsCharts
        studentCountData={studentCountData}
        acceptanceRateData={acceptanceRateData}
        popularMajorData={popularMajorData}
        scholarshipData={scholarshipData}
        costData={costData}
        dict={dict}
        locale={locale as Locale}
      />
    </div>
  )
}