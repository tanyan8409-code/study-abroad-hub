import { getDictionary, type Locale } from '@/i18n/dictionaries'
import NewsCard from '@/components/ui/NewsCard'
import { supabase } from '@/lib/supabase'

interface PageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string; country?: string }>
}

export default async function NewsPage({ params, searchParams }: PageProps) {
  const { locale } = await params
  const filters = await searchParams
  const dict = await getDictionary(locale as Locale)

  const category = filters.category
  const country = filters.country

  let newsList: any[] = []
  let countries: string[] = []

  if (supabase) {
    let query = supabase.from('news').select('*').order('published_at', { ascending: false })

    if (category) query = query.eq('category', category)
    if (country) query = query.eq('country', country)

    const { data } = await query
    newsList = data || []

    const { data: countriesData } = await supabase
      .from('news')
      .select('country')
      .order('country')

    countries = [...new Set((countriesData || []).map((c) => c.country))]
  }

  const newsCategories = [
    { value: '', label: dict.news.all },
    { value: 'policy', label: dict.news.policy },
    { value: 'application', label: dict.news.application },
    { value: 'visa', label: dict.news.visa },
    { value: 'scholarship', label: dict.news.scholarship },
    { value: 'life', label: dict.news.life },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{dict.news.title}</h1>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {newsCategories.map((cat) => (
          <a
            key={cat.value}
            href={`/${locale}/news?category=${cat.value}${country ? `&country=${country}` : ''}`}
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

      {/* Country filter */}
      {countries.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-sm text-gray-500 py-1">{dict.news.filter_country}:</span>
          <a
            href={`/${locale}/news?category=${category || ''}`}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              !country
                ? 'bg-blue-100 text-blue-800 border-blue-200'
                : 'bg-gray-50 text-gray-600 border-gray-200'
            }`}
          >
            {dict.news.all}
          </a>
          {countries.map((c) => (
            <a
              key={c}
              href={`/${locale}/news?category=${category || ''}&country=${c}`}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                country === c
                  ? 'bg-blue-100 text-blue-800 border-blue-200'
                  : 'bg-gray-50 text-gray-600 border-gray-200'
              }`}
            >
              {c}
            </a>
          ))}
        </div>
      )}

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {newsList.length > 0 ? (
          newsList.map((item) => (
            <NewsCard key={item.id} news={item} locale={locale as Locale} />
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