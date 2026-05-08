import 'server-only'

const dictionaries = {
  zh: () => import('../../messages/zh.json').then((module) => module.default),
  en: () => import('../../messages/en.json').then((module) => module.default),
}

export type Locale = keyof typeof dictionaries

export const locales: Locale[] = ['zh', 'en']
export const defaultLocale: Locale = 'zh'

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries

export const getDictionary = async (locale: Locale) => dictionaries[locale]()