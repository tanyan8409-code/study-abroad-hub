import { getDictionary, type Locale } from '@/i18n/dictionaries'
import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import { MapPin, Trophy, ExternalLink, Calendar, DollarSign, Briefcase, GraduationCap } from 'lucide-react'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ locale: string; id: string }>
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { locale, id } = await params
  const dict = await getDictionary(locale as Locale)

  if (!supabase) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
          <p className="text-amber-800 font-medium">Supabase Not Configured</p>
        </div>
      </div>
    )
  }

  const { data: university } = await supabase
    .from('universities')
    .select('*')
    .eq('id', id)
    .single()

  if (!university) notFound()

  const [detailRes, employmentRes, costsRes] = await Promise.all([
    supabase.from('university_details').select('*').eq('university_id', id).single(),
    supabase.from('employment').select('*').eq('university_id', id).order('year', { ascending: false }).limit(1),
    supabase.from('cost_records').select('*').eq('university_id', id),
  ])

  const detail = detailRes.data
  const employment = employmentRes.data?.[0]
  const costs = costsRes.data || []

  const name = locale === 'zh' ? university.name_zh : university.name_en
  const description = locale === 'zh' ? university.description_zh : university.description_en

  const formatCurrency = (amount: number | null, currency: string) => {
    if (!amount) return '-'
    return new Intl.NumberFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href={`/${locale}`} className="hover:text-gray-700">{dict.nav.home}</Link>
        <span>/</span>
        <Link href={`/${locale}/universities`} className="hover:text-gray-700">{dict.nav.universities}</Link>
        <span>/</span>
        <span className="text-gray-900">{name}</span>
      </nav>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {university.qs_rank && (
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                  <Trophy className="w-4 h-4" /> QS #{university.qs_rank}
                </span>
              )}
              <span className="text-sm text-gray-400 px-2 py-1 bg-gray-50 rounded-md">
                {university.category === 'art' ? dict.university.art :
                 university.category === 'stem' ? dict.university.stem :
                 university.category === 'management' ? dict.university.management :
                 dict.university.qs_comprehensive}
              </span>
              {university.tags && university.tags.length > 0 && university.tags.map((tag: string) => (
                <span key={tag} className="text-sm font-medium px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md">
                  {tag === 'ivy_league' ? (locale === 'zh' ? '常春藤' : 'Ivy League') : tag.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{name}</h1>
            <div className="flex items-center gap-1 text-gray-500">
              <MapPin className="w-4 h-4" />
              {university.country}
            </div>
          </div>
          {university.website_url && (
            <a
              href={university.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              {dict.university.website}
            </a>
          )}
        </div>
        {description && (
          <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Application Requirements */}
          {detail && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                {dict.university.application_req}
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">{dict.university.language_req}</h3>
                  <p className="text-gray-900">
                    {locale === 'zh' ? detail.language_req_zh : detail.language_req_en || '-'}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">{dict.university.application_req}</h3>
                  <p className="text-gray-900">
                    {locale === 'zh' ? detail.application_req_zh : detail.application_req_en || '-'}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">{dict.university.deadlines}</h3>
                  <div className="flex gap-4">
                    {detail.fall_deadline && (
                      <span className="flex items-center gap-1 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {locale === 'zh' ? '秋季' : 'Fall'}: {detail.fall_deadline}
                      </span>
                    )}
                    {detail.spring_deadline && (
                      <span className="flex items-center gap-1 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {locale === 'zh' ? '春季' : 'Spring'}: {detail.spring_deadline}
                      </span>
                    )}
                    {!detail.fall_deadline && !detail.spring_deadline && <span>-</span>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Employment */}
          {employment && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-green-600" />
                {locale === 'zh' ? '就业情况' : 'Employment'}
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">{dict.university.employment_rate}</p>
                  <p className="text-2xl font-bold text-green-700">
                    {employment.employment_rate ? `${employment.employment_rate}%` : '-'}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">{dict.university.avg_salary}</p>
                  <p className="text-2xl font-bold text-blue-700">
                    {formatCurrency(employment.avg_salary, employment.salary_currency)}
                  </p>
                </div>
              </div>
              {((locale === 'zh' ? employment.top_employers_zh : employment.top_employers_en) as string[])?.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">{dict.university.top_employers}</h3>
                  <div className="flex flex-wrap gap-2">
                    {((locale === 'zh' ? employment.top_employers_zh : employment.top_employers_en) as string[]).map(
                      (employer: string, i: number) => (
                        <span key={i} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                          {employer}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
              {((locale === 'zh' ? employment.industry_distribution_zh : employment.industry_distribution_en) as Record<string, number>) &&
                Object.keys(locale === 'zh' ? employment.industry_distribution_zh : employment.industry_distribution_en).length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">{dict.university.industry_distribution}</h3>
                  <div className="space-y-2">
                    {Object.entries(
                      (locale === 'zh' ? employment.industry_distribution_zh : employment.industry_distribution_en) as Record<string, number>
                    ).map(([industry, percent]: [string, number]) => (
                      <div key={industry} className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 w-24 shrink-0">{industry}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-2">
                          <div
                            className="bg-blue-500 rounded-full h-2"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-500">{percent}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column - Cost & Scholarship */}
        <div className="space-y-6">
          {/* Cost Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-amber-600" />
              {dict.university.cost_details}
            </h2>
            {detail ? (
              <div className="space-y-3">
                {detail.tuition_undergraduate && (
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">
                      {locale === 'zh' ? '本科学费' : 'Undergraduate Tuition'}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(detail.tuition_undergraduate, detail.tuition_currency)}
                    </span>
                  </div>
                )}
                {detail.tuition_postgraduate && (
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">
                      {locale === 'zh' ? '研究生学费' : 'Postgraduate Tuition'}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(detail.tuition_postgraduate, detail.tuition_currency)}
                    </span>
                  </div>
                )}
                {detail.living_cost_per_year && (
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">{dict.university.living_cost}</span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(detail.living_cost_per_year, detail.living_cost_currency)}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">{dict.common.no_data}</p>
            )}

            {/* Additional cost items */}
            {costs.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  {locale === 'zh' ? '其他费用' : 'Other Costs'}
                </h3>
                <div className="space-y-2">
                  {costs.map((cost) => (
                    <div key={cost.id} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{cost.item}</span>
                      <span className="font-medium text-gray-900">
                        {formatCurrency(cost.amount, cost.currency)}
                        <span className="text-gray-400 text-xs">
                          /{cost.period === 'year' ? (locale === 'zh' ? '年' : 'yr') :
                            cost.period === 'month' ? (locale === 'zh' ? '月' : 'mo') :
                            cost.period === 'semester' ? (locale === 'zh' ? '学期' : 'sem') : ''}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Scholarship */}
          {detail && (detail.scholarship_info_zh || detail.scholarship_info_en) && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{dict.university.scholarship}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {locale === 'zh' ? detail.scholarship_info_zh : detail.scholarship_info_en}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}