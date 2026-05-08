import { NextResponse } from 'next/server'
import { scrapeQSRankings } from '@/scraper/qs'
import { scrapePolicies } from '@/scraper/policy'
import { supabaseAdmin } from '@/lib/supabase'

// This API route triggers the scraper
// Called by Vercel Cron Jobs daily at 6:00 AM UTC

export async function GET(request: Request) {
  // Verify cron secret to prevent unauthorized access
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!supabaseAdmin) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
  }

  try {
    console.log('Starting scheduled scrape...')

    // Scrape QS rankings
    const qsUniversities = await scrapeQSRankings()
    let qsSaved = 0
    for (const uni of qsUniversities.slice(0, 100)) {
      const { error } = await supabaseAdmin.from('universities').upsert({
        name_en: uni.name,
        name_zh: uni.name,
        country: uni.country,
        category: 'qs_comprehensive',
        qs_rank: uni.rank,
        tags: [],
      }, { onConflict: 'name_en' })
      if (!error) qsSaved++
    }
    console.log(`QS: saved ${qsSaved} universities`)

    // Scrape policy news
    const policyNews = await scrapePolicies()
    let newsSaved = 0
    for (const item of policyNews) {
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
      if (!error) newsSaved++
    }
    console.log(`News: saved ${newsSaved} items`)

    return NextResponse.json({
      success: true,
      qs: { scraped: qsUniversities.length, saved: qsSaved },
      news: { scraped: policyNews.length, saved: newsSaved },
    })
  } catch (error) {
    console.error('Scrape failed:', error)
    return NextResponse.json({ error: 'Scrape failed' }, { status: 500 })
  }
}