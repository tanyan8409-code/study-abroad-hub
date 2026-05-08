import Link from 'next/link'
import type { Locale } from '@/i18n/dictionaries'

interface CategoryCardProps {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  color: string
  count?: number
  locale: Locale
}

export default function CategoryCard({ title, description, href, icon, color, count, locale }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-blue-200 transition-all group"
    >
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${color}`}>
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
        {title}
      </h3>
      <p className="text-sm text-gray-500">{description}</p>
      {count !== undefined && (
        <p className="text-xs text-gray-400 mt-2">
          {locale === 'zh' ? `${count} 所院校` : `${count} institutions`}
        </p>
      )}
    </Link>
  )
}