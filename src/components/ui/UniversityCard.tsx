import Link from 'next/link'
import { MapPin, Trophy } from 'lucide-react'
import type { University } from '@/types'
import type { Locale } from '@/i18n/dictionaries'

interface UniversityCardProps {
  university: University
  locale: Locale
}

const categoryColors: Record<string, string> = {
  qs_comprehensive: 'bg-blue-100 text-blue-800',
  art: 'bg-purple-100 text-purple-800',
  stem: 'bg-green-100 text-green-800',
  management: 'bg-amber-100 text-amber-800',
}

const categoryLabels: Record<string, Record<Locale, string>> = {
  qs_comprehensive: { zh: 'QS综合', en: 'QS Comp.' },
  art: { zh: '艺术类', en: 'Art' },
  stem: { zh: '理工类', en: 'STEM' },
  management: { zh: '管理类', en: 'Mgmt.' },
}

const tagLabels: Record<string, Record<Locale, string>> = {
  ivy_league: { zh: '常春藤', en: 'Ivy League' },
}

export default function UniversityCard({ university, locale }: UniversityCardProps) {
  const name = locale === 'zh' ? university.name_zh : university.name_en

  return (
    <Link
      href={`/${locale}/universities/${university.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {university.qs_rank && (
            <div className="flex items-center gap-1 text-sm font-semibold text-gray-500">
              <Trophy className="w-4 h-4 text-amber-500" />
              #{university.qs_rank}
            </div>
          )}
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[university.category]}`}>
            {categoryLabels[university.category]?.[locale]}
          </span>
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
        {name}
      </h3>

      <div className="flex items-center gap-1 text-sm text-gray-500">
        <MapPin className="w-3.5 h-3.5" />
        {university.country}
      </div>

      {university.tags && university.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {university.tags.map((tag) => (
            <span key={tag} className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {tagLabels[tag]?.[locale] || tag.replace(/_/g, ' ')}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}