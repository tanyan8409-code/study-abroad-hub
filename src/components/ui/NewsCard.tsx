import { Calendar, Tag } from 'lucide-react'
import type { News } from '@/types'
import type { Locale } from '@/i18n/dictionaries'

interface NewsCardProps {
  news: News
  locale: Locale
}

const categoryColors: Record<string, string> = {
  policy: 'bg-red-100 text-red-800',
  application: 'bg-blue-100 text-blue-800',
  visa: 'bg-yellow-100 text-yellow-800',
  scholarship: 'bg-green-100 text-green-800',
  life: 'bg-purple-100 text-purple-800',
}

const categoryLabels: Record<string, Record<Locale, string>> = {
  policy: { zh: '政策变化', en: 'Policy' },
  application: { zh: '申请动态', en: 'Application' },
  visa: { zh: '签证信息', en: 'Visa' },
  scholarship: { zh: '奖学金', en: 'Scholarship' },
  life: { zh: '留学生活', en: 'Student Life' },
}

export default function NewsCard({ news, locale }: NewsCardProps) {
  const title = locale === 'zh' ? news.title_zh : news.title_en
  const summary = locale === 'zh' ? news.summary_zh : news.summary_en

  if (news.source_url) {
    return (
      <a
        href={news.source_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all group"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[news.category]}`}>
            <Tag className="w-3 h-3 inline mr-1" />
            {categoryLabels[news.category]?.[locale]}
          </span>
          <span className="text-xs text-gray-400">{news.country}</span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{title}</h3>
        {summary && <p className="text-sm text-gray-600 line-clamp-2 mb-3">{summary}</p>}

        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(news.published_at).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US')}
          </div>
          {news.source && <span>{news.source}</span>}
        </div>
      </a>
    )
  }

  return (
    <article className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all">
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[news.category]}`}>
          <Tag className="w-3 h-3 inline mr-1" />
          {categoryLabels[news.category]?.[locale]}
        </span>
        <span className="text-xs text-gray-400">{news.country}</span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{title}</h3>
      {summary && <p className="text-sm text-gray-600 line-clamp-2 mb-3">{summary}</p>}

      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {new Date(news.published_at).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US')}
        </div>
        {news.source && <span>{news.source}</span>}
      </div>
    </article>
  )
}