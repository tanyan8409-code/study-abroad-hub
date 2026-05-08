import { getDictionary, type Locale } from '@/i18n/dictionaries'
import CategoryCard from '@/components/ui/CategoryCard'
import UniversityCard from '@/components/ui/UniversityCard'
import NewsCard from '@/components/ui/NewsCard'
import { Flag, Building2, Landmark, Sun, MapPin, Mountain, Church, TrendingUp, DollarSign, Users, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  // Fetch data from Supabase (or use empty arrays if not configured)
  let universities: any[] = []
  let newsList: any[] = []

  if (supabase) {
    const [universitiesRes, newsRes] = await Promise.all([
      supabase.from('universities').select('*').order('qs_rank', { nullsFirst: false }).limit(8),
      supabase.from('news').select('*').order('published_at', { ascending: false }).limit(6),
    ])
    universities = universitiesRes.data || []
    newsList = newsRes.data || []
  }

  const regions = [
    {
      title: dict.home.region_usa,
      description: locale === 'zh' ? '常春藤盟校，顶尖学府' : 'Ivy League elite institutions',
      href: `/${locale}/universities?country=USA&tag=ivy_league`,
      icon: <Flag className="w-6 h-6 text-blue-600" />,
      color: 'bg-blue-50',
    },
    {
      title: dict.home.region_hk,
      description: locale === 'zh' ? '亚洲国际教育枢纽' : 'Asia\'s international education hub',
      href: `/${locale}/universities?country=Hong Kong`,
      icon: <Building2 className="w-6 h-6 text-red-600" />,
      color: 'bg-red-50',
    },
    {
      title: dict.home.region_uk,
      description: locale === 'zh' ? '历史悠久的学术殿堂' : 'Historic academic institutions',
      href: `/${locale}/universities?country=UK`,
      icon: <Landmark className="w-6 h-6 text-indigo-600" />,
      color: 'bg-indigo-50',
    },
    {
      title: dict.home.region_australia,
      description: locale === 'zh' ? '阳光国度优质教育' : 'Quality education in the sunshine',
      href: `/${locale}/universities?country=Australia`,
      icon: <Sun className="w-6 h-6 text-amber-600" />,
      color: 'bg-amber-50',
    },
    {
      title: dict.home.region_canada,
      description: locale === 'zh' ? '多元文化留学胜地' : 'Multicultural study destination',
      href: `/${locale}/universities?country=Canada`,
      icon: <MapPin className="w-6 h-6 text-red-600" />,
      color: 'bg-red-50',
    },
    {
      title: dict.home.region_japan,
      description: locale === 'zh' ? '科技与传统的融合' : 'Where technology meets tradition',
      href: `/${locale}/universities?country=Japan`,
      icon: <Mountain className="w-6 h-6 text-pink-600" />,
      color: 'bg-pink-50',
    },
    {
      title: dict.home.region_macau,
      description: locale === 'zh' ? '中西文化交汇之地' : 'East meets West',
      href: `/${locale}/universities?country=Macau`,
      icon: <Church className="w-6 h-6 text-teal-600" />,
      color: 'bg-teal-50',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.home.hero_title}</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">{dict.home.hero_subtitle}</p>
        </div>
      </section>

      {/* Region Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {regions.map((region) => (
            <CategoryCard
              key={region.href}
              title={region.title}
              description={region.description}
              href={region.href}
              icon={region.icon}
              color={region.color}
              locale={locale as Locale}
            />
          ))}
        </div>
      </section>

      {/* Data Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <GraduationCap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">60+</p>
            <p className="text-sm text-gray-500">{locale === 'zh' ? '覆盖大学' : 'Universities'}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">7</p>
            <p className="text-sm text-gray-500">{locale === 'zh' ? '热门地区' : 'Popular Regions'}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{newsList.length}</p>
            <p className="text-sm text-gray-500">{locale === 'zh' ? '最新资讯' : 'Latest News'}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <DollarSign className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">7</p>
            <p className="text-sm text-gray-500">{locale === 'zh' ? '热门地区' : 'Popular Regions'}</p>
          </div>
        </div>
      </section>

      {/* Featured Universities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {locale === 'zh' ? '热门大学' : 'Featured Universities'}
          </h2>
          <Link
            href={`/${locale}/universities`}
            className="text-sm text-blue-600 hover:underline"
          >
            {dict.home.view_all} &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {universities.length > 0 ? (
            universities.map((uni) => (
              <UniversityCard key={uni.id} university={uni} locale={locale as Locale} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-400">
              {dict.common.no_data}
            </div>
          )}
        </div>
      </section>

      {/* Latest News */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{dict.home.latest_news}</h2>
            <Link
              href={`/${locale}/news`}
              className="text-sm text-blue-600 hover:underline"
            >
              {dict.home.view_all} &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {newsList.length > 0 ? (
              newsList.map((item) => (
                <NewsCard key={item.id} news={item} locale={locale as Locale} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-400">
                {dict.common.no_data}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Supabase not configured warning */}
      {!supabase && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
            <p className="text-amber-800 font-medium">
              {locale === 'zh' ? 'Supabase 未配置' : 'Supabase Not Configured'}
            </p>
            <p className="text-amber-600 text-sm mt-1">
              {locale === 'zh'
                ? '请在 .env.local 中配置 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY'
                : 'Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'}
            </p>
          </div>
        </section>
      )}
    </div>
  )
}