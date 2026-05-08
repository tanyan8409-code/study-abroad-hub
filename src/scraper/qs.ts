import * as cheerio from 'cheerio'
import { supabaseAdmin } from '../lib/supabase'

/**
 * Scrape QS World University Rankings
 * Run via: npx tsx src/scraper/qs.ts
 */

const QS_URL = 'https://www.topuniversities.com/world-university-rankings'

interface QSUniversity {
  rank: number
  name: string
  country: string
}

export async function scrapeQSRankings(): Promise<QSUniversity[]> {
  try {
    const response = await fetch(QS_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    const universities: QSUniversity[] = []

    $('table tbody tr').each((_, row) => {
      const rankText = $(row).find('td').eq(0).text().trim()
      const name = $(row).find('td').eq(1).text().trim()
      const country = $(row).find('td').eq(2).text().trim()

      const rank = parseInt(rankText.replace(/[^\d]/g, ''), 10)
      if (rank && name) {
        universities.push({ rank, name, country })
      }
    })

    console.log(`Scraped ${universities.length} universities from QS`)
    return universities
  } catch (error) {
    console.error('Error scraping QS rankings:', error)
    return []
  }
}

async function saveQSRankings(universities: QSUniversity[]) {
  if (!supabaseAdmin) {
    console.error('Supabase admin client not configured')
    return
  }

  for (const uni of universities.slice(0, 100)) {
    const { error } = await supabaseAdmin.from('universities').upsert({
      name_en: uni.name,
      name_zh: uni.name,
      country: uni.country,
      category: 'qs_comprehensive',
      qs_rank: uni.rank,
      tags: [],
    }, { onConflict: 'name_en' })

    if (error) {
      console.error(`Failed to upsert ${uni.name}:`, error)
    }
  }
  console.log('QS rankings saved to Supabase')
}

async function main() {
  const universities = await scrapeQSRankings()
  console.log(JSON.stringify(universities.slice(0, 10), null, 2))
  await saveQSRankings(universities)
}

main()