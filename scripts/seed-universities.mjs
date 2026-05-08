import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars')
  process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

const universities = [
  // === US Ivy League (8) ===
  { name_zh: '哈佛大学', name_en: 'Harvard University', country: 'USA', category: 'qs_comprehensive', qs_rank: 4, tags: ['ivy_league'], website_url: 'https://www.harvard.edu' },
  { name_zh: '耶鲁大学', name_en: 'Yale University', country: 'USA', category: 'qs_comprehensive', qs_rank: 23, tags: ['ivy_league'], website_url: 'https://www.yale.edu' },
  { name_zh: '普林斯顿大学', name_en: 'Princeton University', country: 'USA', category: 'qs_comprehensive', qs_rank: 17, tags: ['ivy_league'], website_url: 'https://www.princeton.edu' },
  { name_zh: '哥伦比亚大学', name_en: 'Columbia University', country: 'USA', category: 'qs_comprehensive', qs_rank: 34, tags: ['ivy_league'], website_url: 'https://www.columbia.edu' },
  { name_zh: '宾夕法尼亚大学', name_en: 'University of Pennsylvania', country: 'USA', category: 'qs_comprehensive', qs_rank: 12, tags: ['ivy_league'], website_url: 'https://www.upenn.edu' },
  { name_zh: '布朗大学', name_en: 'Brown University', country: 'USA', category: 'qs_comprehensive', qs_rank: 79, tags: ['ivy_league'], website_url: 'https://www.brown.edu' },
  { name_zh: '达特茅斯学院', name_en: 'Dartmouth College', country: 'USA', category: 'qs_comprehensive', qs_rank: 243, tags: ['ivy_league'], website_url: 'https://home.dartmouth.edu' },
  { name_zh: '康奈尔大学', name_en: 'Cornell University', country: 'USA', category: 'qs_comprehensive', qs_rank: 20, tags: ['ivy_league'], website_url: 'https://www.cornell.edu' },

  // === Hong Kong TOP8 (8) ===
  { name_zh: '香港大学', name_en: 'The University of Hong Kong', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 26, tags: [], website_url: 'https://www.hku.hk' },
  { name_zh: '香港科技大学', name_en: 'Hong Kong University of Science and Technology', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 47, tags: [], website_url: 'https://www.ust.hk' },
  { name_zh: '香港中文大学', name_en: 'Chinese University of Hong Kong', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 36, tags: [], website_url: 'https://www.cuhk.edu.hk' },
  { name_zh: '香港城市大学', name_en: 'City University of Hong Kong', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 62, tags: [], website_url: 'https://www.cityu.edu.hk' },
  { name_zh: '香港理工大学', name_en: 'Hong Kong Polytechnic University', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 57, tags: [], website_url: 'https://www.polyu.edu.hk' },
  { name_zh: '香港浸会大学', name_en: 'Hong Kong Baptist University', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 295, tags: [], website_url: 'https://www.hkbu.edu.hk' },
  { name_zh: '岭南大学', name_en: 'Lingnan University', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: 641, tags: [], website_url: 'https://www.ln.edu.hk' },
  { name_zh: '香港教育大学', name_en: 'Education University of Hong Kong', country: 'Hong Kong', category: 'qs_comprehensive', qs_rank: null, tags: [], website_url: 'https://www.eduhk.hk' },

  // === UK TOP30 (30) ===
  { name_zh: '牛津大学', name_en: 'University of Oxford', country: 'UK', category: 'qs_comprehensive', qs_rank: 3, tags: [], website_url: 'https://www.ox.ac.uk' },
  { name_zh: '剑桥大学', name_en: 'University of Cambridge', country: 'UK', category: 'qs_comprehensive', qs_rank: 2, tags: [], website_url: 'https://www.cam.ac.uk' },
  { name_zh: '帝国理工学院', name_en: 'Imperial College London', country: 'UK', category: 'qs_comprehensive', qs_rank: 6, tags: [], website_url: 'https://www.imperial.ac.uk' },
  { name_zh: '伦敦大学学院', name_en: 'University College London', country: 'UK', category: 'qs_comprehensive', qs_rank: 9, tags: [], website_url: 'https://www.ucl.ac.uk' },
  { name_zh: '爱丁堡大学', name_en: 'University of Edinburgh', country: 'UK', category: 'qs_comprehensive', qs_rank: 22, tags: [], website_url: 'https://www.ed.ac.uk' },
  { name_zh: '曼彻斯特大学', name_en: 'University of Manchester', country: 'UK', category: 'qs_comprehensive', qs_rank: 32, tags: [], website_url: 'https://www.manchester.ac.uk' },
  { name_zh: '伦敦国王学院', name_en: "King's College London", country: 'UK', category: 'qs_comprehensive', qs_rank: 40, tags: [], website_url: 'https://www.kcl.ac.uk' },
  { name_zh: '伦敦政治经济学院', name_en: 'London School of Economics and Political Science', country: 'UK', category: 'qs_comprehensive', qs_rank: 56, tags: [], website_url: 'https://www.lse.ac.uk' },
  { name_zh: '布里斯托大学', name_en: 'University of Bristol', country: 'UK', category: 'qs_comprehensive', qs_rank: 55, tags: [], website_url: 'https://www.bristol.ac.uk' },
  { name_zh: '华威大学', name_en: 'University of Warwick', country: 'UK', category: 'qs_comprehensive', qs_rank: 67, tags: [], website_url: 'https://warwick.ac.uk' },
  { name_zh: '格拉斯哥大学', name_en: 'University of Glasgow', country: 'UK', category: 'qs_comprehensive', qs_rank: 78, tags: [], website_url: 'https://www.gla.ac.uk' },
  { name_zh: '杜伦大学', name_en: 'Durham University', country: 'UK', category: 'qs_comprehensive', qs_rank: 89, tags: [], website_url: 'https://www.durham.ac.uk' },
  { name_zh: '谢菲尔德大学', name_en: 'University of Sheffield', country: 'UK', category: 'qs_comprehensive', qs_rank: 105, tags: [], website_url: 'https://www.sheffield.ac.uk' },
  { name_zh: '诺丁汉大学', name_en: 'University of Nottingham', country: 'UK', category: 'qs_comprehensive', qs_rank: 108, tags: [], website_url: 'https://www.nottingham.ac.uk' },
  { name_zh: '伯明翰大学', name_en: 'University of Birmingham', country: 'UK', category: 'qs_comprehensive', qs_rank: 84, tags: [], website_url: 'https://www.birmingham.ac.uk' },
  { name_zh: '利兹大学', name_en: 'University of Leeds', country: 'UK', category: 'qs_comprehensive', qs_rank: 82, tags: [], website_url: 'https://www.leeds.ac.uk' },
  { name_zh: '南安普顿大学', name_en: 'University of Southampton', country: 'UK', category: 'qs_comprehensive', qs_rank: 80, tags: [], website_url: 'https://www.southampton.ac.uk' },
  { name_zh: '圣安德鲁斯大学', name_en: 'University of St Andrews', country: 'UK', category: 'qs_comprehensive', qs_rank: 95, tags: [], website_url: 'https://www.st-andrews.ac.uk' },
  { name_zh: '约克大学', name_en: 'University of York', country: 'UK', category: 'qs_comprehensive', qs_rank: 167, tags: [], website_url: 'https://www.york.ac.uk' },
  { name_zh: '利物浦大学', name_en: 'University of Liverpool', country: 'UK', category: 'qs_comprehensive', qs_rank: 176, tags: [], website_url: 'https://www.liverpool.ac.uk' },
  { name_zh: '纽卡斯尔大学', name_en: 'Newcastle University', country: 'UK', category: 'qs_comprehensive', qs_rank: 110, tags: [], website_url: 'https://www.ncl.ac.uk' },
  { name_zh: '埃克塞特大学', name_en: 'University of Exeter', country: 'UK', category: 'qs_comprehensive', qs_rank: 153, tags: [], website_url: 'https://www.exeter.ac.uk' },
  { name_zh: '阿伯丁大学', name_en: 'University of Aberdeen', country: 'UK', category: 'qs_comprehensive', qs_rank: 236, tags: [], website_url: 'https://www.abdn.ac.uk' },
  { name_zh: '伦敦大学玛丽女王学院', name_en: "Queen Mary University of London", country: 'UK', category: 'qs_comprehensive', qs_rank: 145, tags: [], website_url: 'https://www.qmul.ac.uk' },
  { name_zh: '兰卡斯特大学', name_en: 'Lancaster University', country: 'UK', category: 'qs_comprehensive', qs_rank: 141, tags: [], website_url: 'https://www.lancaster.ac.uk' },
  { name_zh: '巴斯大学', name_en: 'University of Bath', country: 'UK', category: 'qs_comprehensive', qs_rank: 150, tags: [], website_url: 'https://www.bath.ac.uk' },
  { name_zh: '雷丁大学', name_en: 'University of Reading', country: 'UK', category: 'qs_comprehensive', qs_rank: 196, tags: [], website_url: 'https://www.reading.ac.uk' },
  { name_zh: '伦敦大学皇家霍洛威学院', name_en: 'Royal Holloway, University of London', country: 'UK', category: 'qs_comprehensive', qs_rank: 313, tags: [], website_url: 'https://www.royalholloway.ac.uk' },
  { name_zh: '萨塞克斯大学', name_en: 'University of Sussex', country: 'UK', category: 'qs_comprehensive', qs_rank: 227, tags: [], website_url: 'https://www.sussex.ac.uk' },
  { name_zh: '东安格利亚大学', name_en: 'University of East Anglia', country: 'UK', category: 'qs_comprehensive', qs_rank: 280, tags: [], website_url: 'https://www.uea.ac.uk' },

  // === Australia TOP3 (3) ===
  { name_zh: '墨尔本大学', name_en: 'University of Melbourne', country: 'Australia', category: 'qs_comprehensive', qs_rank: 13, tags: [], website_url: 'https://www.unimelb.edu.au' },
  { name_zh: '悉尼大学', name_en: 'University of Sydney', country: 'Australia', category: 'qs_comprehensive', qs_rank: 18, tags: [], website_url: 'https://www.sydney.edu.au' },
  { name_zh: '澳大利亚国立大学', name_en: 'Australian National University', country: 'Australia', category: 'qs_comprehensive', qs_rank: 30, tags: [], website_url: 'https://www.anu.edu.au' },

  // === Canada TOP3 (3) ===
  { name_zh: '多伦多大学', name_en: 'University of Toronto', country: 'Canada', category: 'qs_comprehensive', qs_rank: 25, tags: [], website_url: 'https://www.utoronto.ca' },
  { name_zh: '不列颠哥伦比亚大学', name_en: 'University of British Columbia', country: 'Canada', category: 'qs_comprehensive', qs_rank: 38, tags: [], website_url: 'https://www.ubc.ca' },
  { name_zh: '麦吉尔大学', name_en: 'McGill University', country: 'Canada', category: 'qs_comprehensive', qs_rank: 29, tags: [], website_url: 'https://www.mcgill.ca' },

  // === Japan TOP5 (5) ===
  { name_zh: '东京大学', name_en: 'The University of Tokyo', country: 'Japan', category: 'qs_comprehensive', qs_rank: 28, tags: [], website_url: 'https://www.u-tokyo.ac.jp' },
  { name_zh: '京都大学', name_en: 'Kyoto University', country: 'Japan', category: 'qs_comprehensive', qs_rank: 50, tags: [], website_url: 'https://www.kyoto-u.ac.jp' },
  { name_zh: '大阪大学', name_en: 'Osaka University', country: 'Japan', category: 'qs_comprehensive', qs_rank: 86, tags: [], website_url: 'https://www.osaka-u.ac.jp' },
  { name_zh: '东京工业大学', name_en: 'Tokyo Institute of Technology', country: 'Japan', category: 'qs_comprehensive', qs_rank: 110, tags: [], website_url: 'https://www.titech.ac.jp' },
  { name_zh: '东北大学', name_en: 'Tohoku University', country: 'Japan', category: 'qs_comprehensive', qs_rank: 107, tags: [], website_url: 'https://www.tohoku.ac.jp' },

  // === Macau TOP3 (3) ===
  { name_zh: '澳门大学', name_en: 'University of Macau', country: 'Macau', category: 'qs_comprehensive', qs_rank: 245, tags: [], website_url: 'https://www.um.edu.mo' },
  { name_zh: '澳门科技大学', name_en: 'Macau University of Science and Technology', country: 'Macau', category: 'qs_comprehensive', qs_rank: 464, tags: [], website_url: 'https://www.must.edu.mo' },
  { name_zh: '澳门理工大学', name_en: 'Macao Polytechnic University', country: 'Macau', category: 'qs_comprehensive', qs_rank: null, tags: [], website_url: 'https://www.mpu.edu.mo' },
]

async function seed() {
  console.log(`Seeding ${universities.length} universities...`)

  let inserted = 0
  let errors = 0

  for (const uni of universities) {
    const { error } = await supabaseAdmin
      .from('universities')
      .upsert(uni, { onConflict: 'name_en' })

    if (error) {
      console.error(`Failed to upsert ${uni.name_en}:`, error.message)
      errors++
    } else {
      inserted++
    }
  }

  console.log(`Done! Inserted/updated: ${inserted}, Errors: ${errors}`)
}

seed()