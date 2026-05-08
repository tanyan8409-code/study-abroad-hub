import * as cheerio from 'cheerio'
import { supabaseAdmin } from '../lib/supabase'

/**
 * Scrape study abroad policy news from various government sources
 * Run via: npx tsx src/scraper/policy.ts
 */

interface PolicyNews {
  title: string
  summary: string
  source: string
  source_url: string
  country: string
  published_date: string
}

const sources = [
  {
    name: 'UKVI',
    country: 'UK',
    url: 'https://www.gov.uk/government/publications?departments%5B%5D=uk-visas-and-immigration&topics%5B%5D=student-visa',
    selector: '.gem-c-document-list__item',
    titleSelector: '.gem-c-document-list__item-title',
    linkSelector: 'a',
  },
  {
    name: 'Study Australia',
    country: 'Australia',
    url: 'https://www.studyaustralia.gov.au/news',
    selector: '.view-content .views-row',
    titleSelector: 'h3 a',
    linkSelector: 'h3 a',
  },
  {
    name: 'ICE (US)',
    country: 'USA',
    url: 'https://www.ice.gov/news/releases',
    selector: '.view-content .views-row',
    titleSelector: 'h3 a',
    linkSelector: 'h3 a',
  },
]

export async function scrapePolicies(): Promise<PolicyNews[]> {
  const allNews: PolicyNews[] = []

  for (const source of sources) {
    const news = await scrapeSource(source)
    allNews.push(...news)
  }

  console.log(`Total: ${allNews.length} news items`)
  return allNews
}

async function scrapeSource(source: typeof sources[0]): Promise<PolicyNews[]> {
  try {
    const response = await fetch(source.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    if (!response.ok) {
      console.warn(`Failed to fetch ${source.name}: HTTP ${response.status}`)
      return []
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    const news: PolicyNews[] = []

    $(source.selector).each((_, el) => {
      const titleEl = $(el).find(source.titleSelector)
      const title = titleEl.text().trim()
      const link = $(el).find(source.linkSelector).attr('href') || ''
      const summary = $(el).find('p').first().text().trim()

      if (title) {
        news.push({
          title,
          summary,
          source: source.name,
          source_url: link.startsWith('http') ? link : new URL(link, source.url).href,
          country: source.country,
          published_date: new Date().toISOString(),
        })
      }
    })

    console.log(`Scraped ${news.length} items from ${source.name}`)
    return news
  } catch (error) {
    console.error(`Error scraping ${source.name}:`, error)
    return []
  }
}

async function savePolicyNews(allNews: PolicyNews[]) {
  if (!supabaseAdmin) {
    console.error('Supabase admin client not configured')
    return
  }

  for (const item of allNews) {
    const { error } = await supabaseAdmin.from('news').upsert({
      title_en: item.title,
      title_zh: item.title,
      summary_en: item.summary,
      summary_zh: item.summary,
      source: item.source,
      source_url: item.source_url,
      country: item.country,
      category: 'policy',
      published_at: item.published_date,
    }, { onConflict: 'source_url' })

    if (error) {
      console.error(`Failed to upsert news "${item.title}":`, error)
    }
  }
  console.log('Policy news saved to Supabase')
}

async function main() {
  const allNews = await scrapePolicies()
  console.log(JSON.stringify(allNews.slice(0, 5), null, 2))
  await savePolicyNews(allNews)
}

main()