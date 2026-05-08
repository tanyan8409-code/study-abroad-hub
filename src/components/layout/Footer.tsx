import Link from 'next/link'
import type { Locale } from '@/i18n/dictionaries'

interface FooterProps {
  dict: {
    nav: Record<string, string>
    site: { title: string; description: string }
  }
  locale: Locale
}

export default function Footer({ dict, locale }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SA</span>
              </div>
              <span className="font-bold text-xl text-white">{dict.site.title}</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">{dict.site.description}</p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">{locale === 'zh' ? '热门地区' : 'Popular Regions'}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/universities?country=USA&tag=ivy_league`} className="hover:text-white transition-colors">{locale === 'zh' ? '美国 · 常春藤' : 'US · Ivy League'}</Link></li>
              <li><Link href={`/${locale}/universities?country=Hong Kong`} className="hover:text-white transition-colors">{locale === 'zh' ? '中国香港' : 'Hong Kong'}</Link></li>
              <li><Link href={`/${locale}/universities?country=UK`} className="hover:text-white transition-colors">{locale === 'zh' ? '英国' : 'United Kingdom'}</Link></li>
              <li><Link href={`/${locale}/universities?country=Australia`} className="hover:text-white transition-colors">{locale === 'zh' ? '澳大利亚' : 'Australia'}</Link></li>
              <li><Link href={`/${locale}/universities?country=Canada`} className="hover:text-white transition-colors">{locale === 'zh' ? '加拿大' : 'Canada'}</Link></li>
              <li><Link href={`/${locale}/universities?country=Japan`} className="hover:text-white transition-colors">{locale === 'zh' ? '日本' : 'Japan'}</Link></li>
              <li><Link href={`/${locale}/universities?country=Macau`} className="hover:text-white transition-colors">{locale === 'zh' ? '中国澳门' : 'Macau'}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">{locale === 'zh' ? '快速链接' : 'Quick Links'}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/news`} className="hover:text-white transition-colors">{dict.nav.news}</Link></li>
              <li><Link href={`/${locale}/statistics`} className="hover:text-white transition-colors">{dict.nav.statistics}</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">{dict.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {dict.site.title}. {locale === 'zh' ? '保留所有权利。' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  )
}