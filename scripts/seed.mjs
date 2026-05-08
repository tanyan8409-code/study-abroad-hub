import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  // Universities
  const universities = [
    { id: 'a0000000-0000-0000-0000-000000000101', name_zh: '麻省理工学院', name_en: 'Massachusetts Institute of Technology (MIT)', country: 'USA', category: 'stem', qs_rank: 1, website_url: 'https://www.mit.edu', description_zh: 'MIT是全球顶尖的理工类研究型大学，在工程、计算机科学等领域世界领先。', description_en: 'MIT is a world-leading research university, particularly renowned in engineering and computer science.' },
    { id: 'a0000000-0000-0000-0000-000000000102', name_zh: '帝国理工学院', name_en: 'Imperial College London', country: 'UK', category: 'stem', qs_rank: 2, website_url: 'https://www.imperial.ac.uk', description_zh: '帝国理工学院是英国顶尖的理工类大学，专注于科学、工程、医学和商科。', description_en: 'Imperial College London is a world-leading university focused on science, engineering, medicine, and business.' },
    { id: 'a0000000-0000-0000-0000-000000000103', name_zh: '牛津大学', name_en: 'University of Oxford', country: 'UK', category: 'qs_comprehensive', qs_rank: 3, website_url: 'https://www.ox.ac.uk', description_zh: '牛津大学是英语世界最古老的大学，在学术声誉和研究方面全球领先。', description_en: 'The University of Oxford is the oldest university in the English-speaking world, leading in academic reputation and research.' },
    { id: 'a0000000-0000-0000-0000-000000000104', name_zh: '哈佛大学', name_en: 'Harvard University', country: 'USA', category: 'qs_comprehensive', qs_rank: 4, website_url: 'https://www.harvard.edu', description_zh: '哈佛大学是美国最古老的高等教育机构，在法学、商学、医学等领域世界领先。', description_en: 'Harvard University is the oldest institution of higher education in the United States, world-leading in law, business, and medicine.' },
    { id: 'a0000000-0000-0000-0000-000000000105', name_zh: '剑桥大学', name_en: 'University of Cambridge', country: 'UK', category: 'qs_comprehensive', qs_rank: 5, website_url: 'https://www.cam.ac.uk', description_zh: '剑桥大学是全球最著名的大学之一，在自然科学和人文学科领域有着卓越的学术声誉。', description_en: "The University of Cambridge is one of the world's most prestigious universities with outstanding academic reputation in natural sciences and humanities." },
    { id: 'a0000000-0000-0000-0000-000000000106', name_zh: '斯坦福大学', name_en: 'Stanford University', country: 'USA', category: 'stem', qs_rank: 6, website_url: 'https://www.stanford.edu', description_zh: '斯坦福大学位于硅谷中心，是科技创新和创业的摇篮。', description_en: 'Stanford University, located in the heart of Silicon Valley, is a cradle of technological innovation and entrepreneurship.' },
    { id: 'a0000000-0000-0000-0000-000000000107', name_zh: '苏黎世联邦理工学院', name_en: 'ETH Zurich', country: 'Switzerland', category: 'stem', qs_rank: 7, website_url: 'https://ethz.ch', description_zh: 'ETH Zurich是欧洲大陆排名最高的大学，在工程和自然科学领域享有盛誉。', description_en: 'ETH Zurich is the highest-ranked university on the European continent, renowned in engineering and natural sciences.' },
    { id: 'a0000000-0000-0000-0000-000000000108', name_zh: '新加坡国立大学', name_en: 'National University of Singapore (NUS)', country: 'Singapore', category: 'qs_comprehensive', qs_rank: 8, website_url: 'https://www.nus.edu.sg', description_zh: 'NUS是亚洲领先的综合性大学，在研究和创新方面享有国际声誉。', description_en: 'NUS is a leading comprehensive university in Asia with an international reputation for research and innovation.' },
    { id: 'a0000000-0000-0000-0000-000000000109', name_zh: '伦敦大学学院', name_en: 'University College London (UCL)', country: 'UK', category: 'qs_comprehensive', qs_rank: 9, website_url: 'https://www.ucl.ac.uk', description_zh: 'UCL是伦敦领先的综合性大学，在医学、法学和教育等领域具有优势。', description_en: "UCL is London's leading multidisciplinary university with strengths in medicine, law, and education." },
    { id: 'a0000000-0000-0000-0000-000000000110', name_zh: '加州理工学院', name_en: 'California Institute of Technology (Caltech)', country: 'USA', category: 'stem', qs_rank: 10, website_url: 'https://www.caltech.edu', description_zh: 'Caltech是一所小而精的理工类大学，在科学研究领域拥有极高的影响力。', description_en: 'Caltech is a small but prestigious science and engineering research university with extraordinary influence.' },
    // Art schools
    { id: 'a0000000-0000-0000-0000-000000000201', name_zh: '皇家艺术学院', name_en: 'Royal College of Art', country: 'UK', category: 'art', qs_rank: null, website_url: 'https://www.rca.ac.uk', description_zh: '皇家艺术学院是全球唯一全研究生制的艺术与设计大学，在QS艺术与设计排名中连续多年位居榜首。', description_en: "The Royal College of Art is the world's only entirely postgraduate art and design university, consistently ranked #1 in QS Art & Design." },
    { id: 'a0000000-0000-0000-0000-000000000202', name_zh: '罗德岛设计学院', name_en: 'Rhode Island School of Design (RISD)', country: 'USA', category: 'art', qs_rank: null, website_url: 'https://www.risd.edu', description_zh: 'RISD是美国顶尖的艺术与设计学院，被誉为"设计界的哈佛"。', description_en: 'RISD is a top US art and design school, often called the "Harvard of the design world."' },
    { id: 'a0000000-0000-0000-0000-000000000203', name_zh: '帕森斯设计学院', name_en: 'Parsons School of Design', country: 'USA', category: 'art', qs_rank: null, website_url: 'https://www.newschool.edu/parsons', description_zh: 'Parsons是全球领先的设计学院，在时尚设计领域享有极高声誉。', description_en: 'Parsons is a globally leading design school with an outstanding reputation in fashion design.' },
    { id: 'a0000000-0000-0000-0000-000000000204', name_zh: '伦敦艺术大学', name_en: 'University of the Arts London (UAL)', country: 'UK', category: 'art', qs_rank: null, website_url: 'https://www.arts.ac.uk', description_zh: 'UAL是欧洲最大的艺术与设计大学，旗下包含六所著名艺术学院。', description_en: 'UAL is Europe\'s largest art and design university, comprising six renowned colleges.' },
    { id: 'a0000000-0000-0000-0000-000000000205', name_zh: '米兰理工大学', name_en: 'Politecnico di Milano', country: 'Italy', category: 'art', qs_rank: null, website_url: 'https://www.polimi.it', description_zh: '米兰理工大学在工业设计和建筑设计领域处于世界领先地位。', description_en: 'Politecnico di Milano is a world leader in industrial and architectural design.' },
    // Business schools
    { id: 'a0000000-0000-0000-0000-000000000301', name_zh: '欧洲工商管理学院', name_en: 'INSEAD', country: 'France', category: 'management', qs_rank: null, website_url: 'https://www.insead.edu', description_zh: 'INSEAD是全球顶尖的商学院，在MBA和EMBA项目中排名领先。', description_en: 'INSEAD is a top global business school, leading in MBA and EMBA program rankings.' },
    { id: 'a0000000-0000-0000-0000-000000000302', name_zh: '伦敦商学院', name_en: 'London Business School', country: 'UK', category: 'management', qs_rank: null, website_url: 'https://www.london.edu', description_zh: '伦敦商学院是欧洲领先的商学院，在金融和管理学领域享有盛誉。', description_en: "London Business School is Europe's leading business school, renowned in finance and management." },
    { id: 'a0000000-0000-0000-0000-000000000303', name_zh: '沃顿商学院', name_en: 'Wharton School, UPenn', country: 'USA', category: 'management', qs_rank: null, website_url: 'https://www.wharton.upenn.edu', description_zh: '沃顿商学院是全球最著名的商学院之一，在金融和创业领域具有独特优势。', description_en: "The Wharton School is one of the world's most prestigious business schools with unique strengths in finance and entrepreneurship." },
    { id: 'a0000000-0000-0000-0000-000000000304', name_zh: '哈佛商学院', name_en: 'Harvard Business School', country: 'USA', category: 'management', qs_rank: null, website_url: 'https://www.hbs.edu', description_zh: '哈佛商学院是全球商业教育的标杆，培养了众多世界500强CEO。', description_en: 'Harvard Business School is the gold standard of business education, producing numerous Fortune 500 CEOs.' },
    { id: 'a0000000-0000-0000-0000-000000000305', name_zh: '新加坡管理大学', name_en: 'Singapore Management University', country: 'Singapore', category: 'management', qs_rank: null, website_url: 'https://www.smu.edu.sg', description_zh: '新加坡管理大学是亚洲领先的商学院，以互动式教学和行业连接著称。', description_en: 'SMU is a leading Asian business school known for interactive pedagogy and industry connections.' },
  ];

  const { error: uniError } = await supabase.from('universities').insert(universities);
  if (uniError) { console.error('Universities error:', uniError); process.exit(1); }
  console.log('✓ Universities inserted');

  // University Details
  const details = [
    { university_id: 'a0000000-0000-0000-0000-000000000101', language_req_zh: '托福100+，雅思7.5+', language_req_en: 'TOEFL 100+, IELTS 7.5+', application_req_zh: '需要提交SAT/ACT成绩、推荐信、个人陈述', application_req_en: 'SAT/ACT scores, recommendation letters, personal statement required', gpa_requirement: '3.9+/4.0', fall_deadline: '2025-12-15', spring_deadline: '2025-10-01', tuition_undergraduate: 57590, tuition_postgraduate: 58240, tuition_currency: 'USD', living_cost_per_year: 24000, living_cost_currency: 'USD', scholarship_info_zh: 'MIT为国际学生提供基于需求的助学金，覆盖全额学费的可能性。', scholarship_info_en: 'MIT offers need-based financial aid for international students, with the possibility of full tuition coverage.' },
    { university_id: 'a0000000-0000-0000-0000-000000000103', language_req_zh: '托福110+，雅思7.5+', language_req_en: 'TOEFL 110+, IELTS 7.5+', application_req_zh: '需要提交入学考试、书面作品、面试', application_req_en: 'Entrance exams, written work, and interview required', gpa_requirement: 'N/A', fall_deadline: '2025-10-15', spring_deadline: null, tuition_undergraduate: 38700, tuition_postgraduate: 29700, tuition_currency: 'GBP', living_cost_per_year: 18000, living_cost_currency: 'GBP', scholarship_info_zh: '牛津大学提供多种奖学金，包括Rhodes Scholarship和Clarendon Fund。', scholarship_info_en: 'Oxford offers various scholarships including Rhodes Scholarship and Clarendon Fund.' },
    { university_id: 'a0000000-0000-0000-0000-000000000106', language_req_zh: '托福100+，雅思7.0+', language_req_en: 'TOEFL 100+, IELTS 7.0+', application_req_zh: '需要提交SAT/ACT、推荐信、课外活动', application_req_en: 'SAT/ACT, recommendation letters, extracurricular activities required', gpa_requirement: '3.95+/4.0', fall_deadline: '2025-11-01', spring_deadline: '2025-10-15', tuition_undergraduate: 56169, tuition_postgraduate: 54324, tuition_currency: 'USD', living_cost_per_year: 26000, living_cost_currency: 'USD', scholarship_info_zh: '斯坦福对年收入低于10万美元的家庭免学费。', scholarship_info_en: 'Stanford offers tuition-free education for families earning under $100K/year.' },
  ];

  const { error: detError } = await supabase.from('university_details').insert(details);
  if (detError) { console.error('Details error:', detError); process.exit(1); }
  console.log('✓ University details inserted');

  // Employment
  const employment = [
    { university_id: 'a0000000-0000-0000-0000-000000000101', employment_rate: 97.5, avg_salary: 142000, salary_currency: 'USD', top_employers_zh: ['谷歌', '苹果', '亚马逊', '微软', '麦肯锡'], top_employers_en: ['Google', 'Apple', 'Amazon', 'Microsoft', 'McKinsey'], industry_distribution_zh: { '科技': 45, '金融': 20, '咨询': 15, '医疗': 10, '其他': 10 }, industry_distribution_en: { 'Tech': 45, 'Finance': 20, 'Consulting': 15, 'Healthcare': 10, 'Other': 10 }, year: 2024 },
    { university_id: 'a0000000-0000-0000-0000-000000000103', employment_rate: 95.2, avg_salary: 85000, salary_currency: 'GBP', top_employers_zh: ['高盛', '麦肯锡', '谷歌', 'BBC', '巴克莱'], top_employers_en: ['Goldman Sachs', 'McKinsey', 'Google', 'BBC', 'Barclays'], industry_distribution_zh: { '金融': 30, '科技': 25, '咨询': 15, '公共服务': 15, '其他': 15 }, industry_distribution_en: { 'Finance': 30, 'Tech': 25, 'Consulting': 15, 'Public Service': 15, 'Other': 15 }, year: 2024 },
    { university_id: 'a0000000-0000-0000-0000-000000000106', employment_rate: 96.8, avg_salary: 135000, salary_currency: 'USD', top_employers_zh: ['谷歌', '苹果', 'Meta', '斯坦福大学', '红杉资本'], top_employers_en: ['Google', 'Apple', 'Meta', 'Stanford University', 'Sequoia Capital'], industry_distribution_zh: { '科技': 50, '创业': 15, '金融': 15, '咨询': 10, '其他': 10 }, industry_distribution_en: { 'Tech': 50, 'Startup': 15, 'Finance': 15, 'Consulting': 10, 'Other': 10 }, year: 2024 },
  ];

  const { error: empError } = await supabase.from('employment').insert(employment);
  if (empError) { console.error('Employment error:', empError); process.exit(1); }
  console.log('✓ Employment data inserted');

  // Cost Records
  const costs = [
    { university_id: 'a0000000-0000-0000-0000-000000000101', item: '住宿费', amount: 16000, currency: 'USD', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000101', item: '餐饮费', amount: 6000, currency: 'USD', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000101', item: '书籍材料费', amount: 1200, currency: 'USD', period: 'year', category: 'other' },
    { university_id: 'a0000000-0000-0000-0000-000000000101', item: '健康保险', amount: 800, currency: 'USD', period: 'year', category: 'other' },
    { university_id: 'a0000000-0000-0000-0000-000000000103', item: '住宿费', amount: 10000, currency: 'GBP', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000103', item: '餐饮费', amount: 4500, currency: 'GBP', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000103', item: '书籍材料费', amount: 800, currency: 'GBP', period: 'year', category: 'other' },
    { university_id: 'a0000000-0000-0000-0000-000000000106', item: '住宿费', amount: 15000, currency: 'USD', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000106', item: '餐饮费', amount: 7000, currency: 'USD', period: 'year', category: 'living' },
    { university_id: 'a0000000-0000-0000-0000-000000000106', item: '书籍材料费', amount: 1000, currency: 'USD', period: 'year', category: 'other' },
  ];

  const { error: costError } = await supabase.from('cost_records').insert(costs);
  if (costError) { console.error('Cost records error:', costError); process.exit(1); }
  console.log('✓ Cost records inserted');

  // News
  const news = [
    { title_zh: '英国宣布延长毕业生签证有效期', title_en: 'UK Announces Extension of Graduate Visa Duration', summary_zh: '英国政府宣布将毕业生签证（Graduate Route）有效期从2年延长至3年，为国际学生提供更多在英国就业的时间。', summary_en: 'The UK government announced the extension of the Graduate Route visa from 2 to 3 years, giving international students more time to work in the UK.', source: 'UKVI', country: 'UK', category: 'visa', published_at: '2025-01-15' },
    { title_zh: '澳洲调整学生签证申请要求', title_en: 'Australia Adjusts Student Visa Requirements', summary_zh: '澳大利亚政府更新了学生签证的财务要求和英语语言标准，提高了最低存款证明金额。', summary_en: 'The Australian government updated financial requirements and English language standards for student visas, raising the minimum proof of funds.', source: 'Study Australia', country: 'Australia', category: 'visa', published_at: '2025-01-12' },
    { title_zh: 'MIT推出新的人工智能硕士项目', title_en: "MIT Launches New Master's Program in AI", summary_zh: '麻省理工学院宣布推出全新的人工智能硕士项目，2026年秋季开始招生。', summary_en: 'MIT announced a new Master\'s program in Artificial Intelligence, beginning enrollment for Fall 2026.', source: 'MIT News', country: 'USA', category: 'application', published_at: '2025-01-10' },
    { title_zh: '2025年QS世界大学排名发布', title_en: '2025 QS World University Rankings Released', summary_zh: 'QS发布了2025年世界大学排名，MIT连续第13年蝉联榜首。', summary_en: 'QS released the 2025 World University Rankings, with MIT topping the list for the 13th consecutive year.', source: 'QS', country: 'Global', category: 'application', published_at: '2025-01-08' },
    { title_zh: '加拿大新增留学生移民通道', title_en: 'Canada Introduces New Immigration Pathway for Students', summary_zh: '加拿大移民局宣布为留学生新增快速移民通道，毕业后可直接申请永久居留。', summary_en: 'IRCC announced a new fast-track immigration pathway for international students, allowing direct PR application after graduation.', source: 'IRCC', country: 'Canada', category: 'policy', published_at: '2025-01-05' },
    { title_zh: '哈佛大学扩大国际学生奖学金计划', title_en: 'Harvard Expands International Student Scholarship Program', summary_zh: '哈佛大学宣布将国际学生助学金计划扩大至覆盖年收入20万美元以下的家庭。', summary_en: 'Harvard announced the expansion of its financial aid program to cover families earning under $200K.', source: 'Harvard Gazette', country: 'USA', category: 'scholarship', published_at: '2025-01-03' },
  ];

  const { error: newsError } = await supabase.from('news').insert(news);
  if (newsError) { console.error('News error:', newsError); process.exit(1); }
  console.log('✓ News inserted');

  // Statistics
  const statistics = [
    { category: 'student_count', country: 'USA', year: 2023, data: { total: 1057000, chinese: 289500 } },
    { category: 'student_count', country: 'UK', year: 2023, data: { total: 680000, chinese: 158000 } },
    { category: 'student_count', country: 'Australia', year: 2023, data: { total: 560000, chinese: 143000 } },
    { category: 'student_count', country: 'Canada', year: 2023, data: { total: 420000, chinese: 105000 } },
    { category: 'student_count', country: 'USA', year: 2022, data: { total: 980000, chinese: 290000 } },
    { category: 'student_count', country: 'UK', year: 2022, data: { total: 620000, chinese: 151000 } },
    { category: 'student_count', country: 'Australia', year: 2022, data: { total: 510000, chinese: 138000 } },
    { category: 'student_count', country: 'Canada', year: 2022, data: { total: 380000, chinese: 100000 } },
    { category: 'student_count', country: 'USA', year: 2021, data: { total: 914000, chinese: 295000 } },
    { category: 'student_count', country: 'UK', year: 2021, data: { total: 570000, chinese: 143000 } },
    { category: 'acceptance_rate', country: 'USA', year: 2023, data: { rate: 35.5 } },
    { category: 'acceptance_rate', country: 'UK', year: 2023, data: { rate: 42.3 } },
    { category: 'acceptance_rate', country: 'Australia', year: 2023, data: { rate: 55.1 } },
    { category: 'acceptance_rate', country: 'Canada', year: 2023, data: { rate: 48.7 } },
    { category: 'acceptance_rate', country: 'USA', year: 2022, data: { rate: 37.2 } },
    { category: 'acceptance_rate', country: 'UK', year: 2022, data: { rate: 43.8 } },
    { category: 'acceptance_rate', country: 'Australia', year: 2022, data: { rate: 56.5 } },
    { category: 'popular_major', country: 'Global', year: 2023, data: { 'Computer Science': 22, 'Business': 18, 'Engineering': 15, 'Medicine': 12, 'Social Sciences': 10, 'Art & Design': 8, 'Law': 7, 'Other': 8 } },
    { category: 'scholarship_coverage', country: 'USA', year: 2023, data: { rate: 45.2 } },
    { category: 'scholarship_coverage', country: 'UK', year: 2023, data: { rate: 38.5 } },
    { category: 'scholarship_coverage', country: 'Australia', year: 2023, data: { rate: 32.1 } },
    { category: 'scholarship_coverage', country: 'Canada', year: 2023, data: { rate: 28.7 } },
    { category: 'scholarship_coverage', country: 'Germany', year: 2023, data: { rate: 52.3 } },
  ];

  const { error: statError } = await supabase.from('statistics').insert(statistics);
  if (statError) { console.error('Statistics error:', statError); process.exit(1); }
  console.log('✓ Statistics inserted');

  console.log('\nAll data seeded successfully!');
}

seed();