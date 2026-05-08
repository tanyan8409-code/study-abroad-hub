import { getDictionary, type Locale } from '@/i18n/dictionaries'
import UniversityCard from '@/components/ui/UniversityCard'
import { supabase } from '@/lib/supabase'
import type { UniversityCategory } from '@/types'
import { X } from 'lucide-react'

interface PageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string; country?: string; sort?: string; tag?: string }>
}

export default async function UniversitiesPage({ params, searchParams }: PageProps) {
  const { locale } = await params
  const filters = await searchParams
  const dict = await getDictionary(locale as Locale)

  const category = filters.category as UniversityCategory | undefined
  const country = filters.country
  const sort = filters.sort || 'ranking'
  const tag = filters.tag

  let universities: any[] = []
  let countries: string[] = []

  if (supabase) {
    let query = supabase.from('universities').select('*')

    if (category) query = query.eq('category', category)
    if (country) query = query.eq('country', country)
    if (tag) query = query.contains('tags', [tag])

    if (sort === 'ranking') query = query.order('qs_rank', { nullsFirst: false })
    else if (sort === 'tuition') query = query.order('created_at', { ascending: false })
    else if (sort === 'employment') query = query.order('created_at', { ascending: false })

    const { data } = await query
    universities = data || []

    const { data: countriesData } = await supabase
      .from('universities')
      .select('country')
      .order('country')

    countries = [...new Set((countriesData || []).map((c) => c.country))]
  }

  const categories = [
    { value: '', label: dict.university.all_types },
    { value: 'qs_comprehensive', label: dict.university.qs_comprehensive },
    { value: 'art', label: dict.university.art },
    { value: 'stem', label: dict.university.stem },
    { value: 'management', label: dict.university.management },
  ]

  const currentCategory = categories.find((c) => c.value === (category || ''))

  const buildFilterHref = (overrides: { category?: string; country?: string; tag?: string; sort?: string }) => {
    const params = new URLSearchParams()
    const c = overrides.category !== undefined ? overrides.category : (category || '')
    const co = overrides.country !== undefined ? overrides.country : country
    const s = overrides.sort !== undefined ? overrides.sort : sort
    const t = overrides.tag !== undefined ? overrides.tag : tag
    if (c) params.set('category', c)
    if (co) params.set('country', co)
    if (s && s !== 'ranking') params.set('sort', s)
    if (t) params.set('tag', t)
    return `/${locale}/universities?${params.toString()}`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{dict.nav.universities}</h1>
      <p className="text-gray-500 mb-6">
        {currentCategory && currentCategory.value
          ? currentCategory.label
          : dict.university.all_types}
      </p>

      {/* Active tag badge */}
      {tag && (
        <div className="mb-4">
          <a
            href={buildFilterHref({ tag: '' })}
            className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 border border-blue-200 hover:bg-blue-200 transition-colors"
          >
            {tag.replace(/_/g, ' ')}
            <X className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <a
              key={cat.value}
              href={buildFilterHref({ category: cat.value })}
              className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                (category || '') === cat.value
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {cat.label}
            </a>
          ))}
        </div>
      </div>

      {/* Country filter */}
      {countries.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-sm text-gray-500 py-1">{dict.university.filter_country}:</span>
          <a
            href={buildFilterHref({ country: '' })}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              !country
                ? 'bg-blue-100 text-blue-800 border-blue-200'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300'
            }`}
          >
            {dict.university.all_countries}
          </a>
          {countries.map((c) => (
            <a
              key={c}
              href={buildFilterHref({ country: c })}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                country === c
                  ? 'bg-blue-100 text-blue-800 border-blue-200'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {c}
            </a>
          ))}
        </div>
      )}

      {/* University Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {universities.length > 0 ? (
          universities.map((uni) => (
            <UniversityCard key={uni.id} university={uni} locale={locale as Locale} />
          ))
        ) : (
          <div className="col-span-full text-center py-16 text-gray-400">
            {dict.common.no_data}
          </div>
        )}
      </div>
    </div>
  )
}