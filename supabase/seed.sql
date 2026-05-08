-- Sample seed data for development
-- Run this after the schema.sql to populate initial data

-- QS Top 100 Universities (sample)
INSERT INTO universities (id, name_zh, name_en, country, category, qs_rank, website_url, description_zh, description_en, tags) VALUES
('a0000000-0000-0000-0000-000000000101', '麻省理工学院', 'Massachusetts Institute of Technology (MIT)', 'USA', 'stem', 1, 'https://www.mit.edu', 'MIT是全球顶尖的理工类研究型大学，在工程、计算机科学等领域世界领先。', 'MIT is a world-leading research university, particularly renowned in engineering and computer science.', '{}'),
('a0000000-0000-0000-0000-000000000102', '帝国理工学院', 'Imperial College London', 'UK', 'stem', 2, 'https://www.imperial.ac.uk', '帝国理工学院是英国顶尖的理工类大学，专注于科学、工程、医学和商科。', 'Imperial College London is a world-leading university focused on science, engineering, medicine, and business.', '{}'),
('a0000000-0000-0000-0000-000000000103', '牛津大学', 'University of Oxford', 'UK', 'qs_comprehensive', 3, 'https://www.ox.ac.uk', '牛津大学是英语世界最古老的大学，在学术声誉和研究方面全球领先。', 'The University of Oxford is the oldest university in the English-speaking world, leading in academic reputation and research.', '{}'),
('a0000000-0000-0000-0000-000000000104', '哈佛大学', 'Harvard University', 'USA', 'qs_comprehensive', 4, 'https://www.harvard.edu', '哈佛大学是美国最古老的高等教育机构，在法学、商学、医学等领域世界领先。', 'Harvard University is the oldest institution of higher education in the United States, world-leading in law, business, and medicine.', '{ivy_league}'),
('a0000000-0000-0000-0000-000000000105', '剑桥大学', 'University of Cambridge', 'UK', 'qs_comprehensive', 5, 'https://www.cam.ac.uk', '剑桥大学是全球最著名的大学之一，在自然科学和人文学科领域有着卓越的学术声誉。', 'The University of Cambridge is one of the world''s most prestigious universities with outstanding academic reputation in natural sciences and humanities.', '{}'),
('a0000000-0000-0000-0000-000000000106', '斯坦福大学', 'Stanford University', 'USA', 'stem', 6, 'https://www.stanford.edu', '斯坦福大学位于硅谷中心，是科技创新和创业的摇篮。', 'Stanford University, located in the heart of Silicon Valley, is a cradle of technological innovation and entrepreneurship.', '{}'),
('a0000000-0000-0000-0000-000000000107', '苏黎世联邦理工学院', 'ETH Zurich', 'Switzerland', 'stem', 7, 'https://ethz.ch', 'ETH Zurich是欧洲大陆排名最高的大学，在工程和自然科学领域享有盛誉。', 'ETH Zurich is the highest-ranked university on the European continent, renowned in engineering and natural sciences.', '{}'),
('a0000000-0000-0000-0000-000000000108', '新加坡国立大学', 'National University of Singapore (NUS)', 'Singapore', 'qs_comprehensive', 8, 'https://www.nus.edu.sg', 'NUS是亚洲领先的综合性大学，在研究和创新方面享有国际声誉。', 'NUS is a leading comprehensive university in Asia with an international reputation for research and innovation.', '{}'),
('a0000000-0000-0000-0000-000000000109', '伦敦大学学院', 'University College London (UCL)', 'UK', 'qs_comprehensive', 9, 'https://www.ucl.ac.uk', 'UCL是伦敦领先的综合性大学，在医学、法学和教育等领域具有优势。', 'UCL is London''s leading multidisciplinary university with strengths in medicine, law, and education.', '{}'),
('a0000000-0000-0000-0000-000000000110', '加州理工学院', 'California Institute of Technology (Caltech)', 'USA', 'stem', 10, 'https://www.caltech.edu', 'Caltech是一所小而精的理工类大学，在科学研究领域拥有极高的影响力。', 'Caltech is a small but prestigious science and engineering research university with extraordinary influence.', '{}');

-- Art & Design Schools
INSERT INTO universities (id, name_zh, name_en, country, category, qs_rank, website_url, description_zh, description_en, tags) VALUES
('a0000000-0000-0000-0000-000000000201', '皇家艺术学院', 'Royal College of Art', 'UK', 'art', NULL, 'https://www.rca.ac.uk', '皇家艺术学院是全球唯一全研究生制的艺术与设计大学，在QS艺术与设计排名中连续多年位居榜首。', 'The Royal College of Art is the world''s only entirely postgraduate art and design university, consistently ranked #1 in QS Art & Design.', '{}'),
('a0000000-0000-0000-0000-000000000202', '罗德岛设计学院', 'Rhode Island School of Design (RISD)', 'USA', 'art', NULL, 'https://www.risd.edu', 'RISD是美国顶尖的艺术与设计学院，被誉为"设计界的哈佛"。', 'RISD is a top US art and design school, often called the "Harvard of the design world."', '{}'),
('a0000000-0000-0000-0000-000000000203', '帕森斯设计学院', 'Parsons School of Design', 'USA', 'art', NULL, 'https://www.newschool.edu/parsons', 'Parsons是全球领先的设计学院，在时尚设计领域享有极高声誉。', 'Parsons is a globally leading design school with an outstanding reputation in fashion design.', '{}'),
('a0000000-0000-0000-0000-000000000204', '伦敦艺术大学', 'University of the Arts London (UAL)', 'UK', 'art', NULL, 'https://www.arts.ac.uk', 'UAL是欧洲最大的艺术与设计大学，旗下包含六所著名艺术学院。', 'UAL is Europe''s largest art and design university, comprising six renowned colleges.', '{}'),
('a0000000-0000-0000-0000-000000000205', '米兰理工大学', 'Politecnico di Milano', 'Italy', 'art', NULL, 'https://www.polimi.it', '米兰理工大学在工业设计和建筑设计领域处于世界领先地位。', 'Politecnico di Milano is a world leader in industrial and architectural design.', '{}');

-- Management & Business Schools
INSERT INTO universities (id, name_zh, name_en, country, category, qs_rank, website_url, description_zh, description_en, tags) VALUES
('a0000000-0000-0000-0000-000000000301', '欧洲工商管理学院', 'INSEAD', 'France', 'management', NULL, 'https://www.insead.edu', 'INSEAD是全球顶尖的商学院，在MBA和EMBA项目中排名领先。', 'INSEAD is a top global business school, leading in MBA and EMBA program rankings.', '{}'),
('a0000000-0000-0000-0000-000000000302', '伦敦商学院', 'London Business School', 'UK', 'management', NULL, 'https://www.london.edu', '伦敦商学院是欧洲领先的商学院，在金融和管理学领域享有盛誉。', 'London Business School is Europe''s leading business school, renowned in finance and management.', '{}'),
('a0000000-0000-0000-0000-000000000303', '沃顿商学院', 'Wharton School, UPenn', 'USA', 'management', NULL, 'https://www.wharton.upenn.edu', '沃顿商学院是全球最著名的商学院之一，在金融和创业领域具有独特优势。', 'The Wharton School is one of the world''s most prestigious business schools with unique strengths in finance and entrepreneurship.', '{}'),
('a0000000-0000-0000-0000-000000000304', '哈佛商学院', 'Harvard Business School', 'USA', 'management', NULL, 'https://www.hbs.edu', '哈佛商学院是全球商业教育的标杆，培养了众多世界500强CEO。', 'Harvard Business School is the gold standard of business education, producing numerous Fortune 500 CEOs.', '{}'),
('a0000000-0000-0000-0000-000000000305', '新加坡管理大学', 'Singapore Management University', 'Singapore', 'management', NULL, 'https://www.smu.edu.sg', '新加坡管理大学是亚洲领先的商学院，以互动式教学和行业连接著称。', 'SMU is a leading Asian business school known for interactive pedagogy and industry connections.', '{}');

-- Sample University Details
INSERT INTO university_details (university_id, language_req_zh, language_req_en, application_req_zh, application_req_en, gpa_requirement, fall_deadline, spring_deadline, tuition_undergraduate, tuition_postgraduate, tuition_currency, living_cost_per_year, living_cost_currency, scholarship_info_zh, scholarship_info_en) VALUES
('a0000000-0000-0000-0000-000000000101', '托福100+，雅思7.5+', 'TOEFL 100+, IELTS 7.5+', '需要提交SAT/ACT成绩、推荐信、个人陈述', 'SAT/ACT scores, recommendation letters, personal statement required', '3.9+/4.0', '2025-12-15', '2025-10-01', 57590, 58240, 'USD', 24000, 'USD', 'MIT为国际学生提供基于需求的助学金，覆盖全额学费的可能性。', 'MIT offers need-based financial aid for international students, with the possibility of full tuition coverage.'),
('a0000000-0000-0000-0000-000000000103', '托福110+，雅思7.5+', 'TOEFL 110+, IELTS 7.5+', '需要提交入学考试、书面作品、面试', 'Entrance exams, written work, and interview required', 'N/A', '2025-10-15', NULL, 38700, 29700, 'GBP', 18000, 'GBP', '牛津大学提供多种奖学金，包括Rhodes Scholarship和Clarendon Fund。', 'Oxford offers various scholarships including Rhodes Scholarship and Clarendon Fund.'),
('a0000000-0000-0000-0000-000000000106', '托福100+，雅思7.0+', 'TOEFL 100+, IELTS 7.0+', '需要提交SAT/ACT、推荐信、课外活动', 'SAT/ACT, recommendation letters, extracurricular activities required', '3.95+/4.0', '2025-11-01', '2025-10-15', 56169, 54324, 'USD', 26000, 'USD', '斯坦福对年收入低于10万美元的家庭免学费。', 'Stanford offers tuition-free education for families earning under $100K/year.');

-- Sample Employment Data
INSERT INTO employment (university_id, employment_rate, avg_salary, salary_currency, top_employers_zh, top_employers_en, industry_distribution_zh, industry_distribution_en, year) VALUES
('a0000000-0000-0000-0000-000000000101', 97.5, 142000, 'USD', '["谷歌", "苹果", "亚马逊", "微软", "麦肯锡"]', '["Google", "Apple", "Amazon", "Microsoft", "McKinsey"]', '{"科技": 45, "金融": 20, "咨询": 15, "医疗": 10, "其他": 10}', '{"Tech": 45, "Finance": 20, "Consulting": 15, "Healthcare": 10, "Other": 10}', 2024),
('a0000000-0000-0000-0000-000000000103', 95.2, 85000, 'GBP', '["高盛", "麦肯锡", "谷歌", "BBC", "巴克莱"]', '["Goldman Sachs", "McKinsey", "Google", "BBC", "Barclays"]', '{"金融": 30, "科技": 25, "咨询": 15, "公共服务": 15, "其他": 15}', '{"Finance": 30, "Tech": 25, "Consulting": 15, "Public Service": 15, "Other": 15}', 2024),
('a0000000-0000-0000-0000-000000000106', 96.8, 135000, 'USD', '["谷歌", "苹果", "Meta", "斯坦福大学", "红杉资本"]', '["Google", "Apple", "Meta", "Stanford University", "Sequoia Capital"]', '{"科技": 50, "创业": 15, "金融": 15, "咨询": 10, "其他": 10}', '{"Tech": 50, "Startup": 15, "Finance": 15, "Consulting": 10, "Other": 10}', 2024);

-- Sample Cost Records
INSERT INTO cost_records (university_id, item, amount, currency, period, category) VALUES
('a0000000-0000-0000-0000-000000000101', '住宿费', 16000, 'USD', 'year', 'living'),
('a0000000-0000-0000-0000-000000000101', '餐饮费', 6000, 'USD', 'year', 'living'),
('a0000000-0000-0000-0000-000000000101', '书籍材料费', 1200, 'USD', 'year', 'other'),
('a0000000-0000-0000-0000-000000000101', '健康保险', 800, 'USD', 'year', 'other'),
('a0000000-0000-0000-0000-000000000103', '住宿费', 10000, 'GBP', 'year', 'living'),
('a0000000-0000-0000-0000-000000000103', '餐饮费', 4500, 'GBP', 'year', 'living'),
('a0000000-0000-0000-0000-000000000103', '书籍材料费', 800, 'GBP', 'year', 'other'),
('a0000000-0000-0000-0000-000000000106', '住宿费', 15000, 'USD', 'year', 'living'),
('a0000000-0000-0000-0000-000000000106', '餐饮费', 7000, 'USD', 'year', 'living'),
('a0000000-0000-0000-0000-000000000106', '书籍材料费', 1000, 'USD', 'year', 'other');

-- Sample News
INSERT INTO news (title_zh, title_en, summary_zh, summary_en, source, country, category, published_at) VALUES
('英国宣布延长毕业生签证有效期', 'UK Announces Extension of Graduate Visa Duration', '英国政府宣布将毕业生签证（Graduate Route）有效期从2年延长至3年，为国际学生提供更多在英国就业的时间。', 'The UK government announced the extension of the Graduate Route visa from 2 to 3 years, giving international students more time to work in the UK.', 'UKVI', 'UK', 'visa', '2025-01-15'),
('澳洲调整学生签证申请要求', 'Australia Adjusts Student Visa Requirements', '澳大利亚政府更新了学生签证的财务要求和英语语言标准，提高了最低存款证明金额。', 'The Australian government updated financial requirements and English language standards for student visas, raising the minimum proof of funds.', 'Study Australia', 'Australia', 'visa', '2025-01-12'),
('MIT推出新的人工智能硕士项目', 'MIT Launches New Master''s Program in AI', '麻省理工学院宣布推出全新的人工智能硕士项目，2026年秋季开始招生。', 'MIT announced a new Master''s program in Artificial Intelligence, beginning enrollment for Fall 2026.', 'MIT News', 'USA', 'application', '2025-01-10'),
('2025年QS世界大学排名发布', '2025 QS World University Rankings Released', 'QS发布了2025年世界大学排名，MIT连续第13年蝉联榜首。', 'QS released the 2025 World University Rankings, with MIT topping the list for the 13th consecutive year.', 'QS', 'Global', 'application', '2025-01-08'),
('加拿大新增留学生移民通道', 'Canada Introduces New Immigration Pathway for Students', '加拿大移民局宣布为留学生新增快速移民通道，毕业后可直接申请永久居留。', 'IRCC announced a new fast-track immigration pathway for international students, allowing direct PR application after graduation.', 'IRCC', 'Canada', 'policy', '2025-01-05'),
('哈佛大学扩大国际学生奖学金计划', 'Harvard Expands International Student Scholarship Program', '哈佛大学宣布将国际学生助学金计划扩大至覆盖年收入20万美元以下的家庭。', 'Harvard announced the expansion of its financial aid program to cover families earning under $200K.', 'Harvard Gazette', 'USA', 'scholarship', '2025-01-03');

-- Sample Statistics
INSERT INTO statistics (category, country, year, data) VALUES
('student_count', 'USA', 2023, '{"total": 1057000, "chinese": 289500}'),
('student_count', 'UK', 2023, '{"total": 680000, "chinese": 158000}'),
('student_count', 'Australia', 2023, '{"total": 560000, "chinese": 143000}'),
('student_count', 'Canada', 2023, '{"total": 420000, "chinese": 105000}'),
('student_count', 'USA', 2022, '{"total": 980000, "chinese": 290000}'),
('student_count', 'UK', 2022, '{"total": 620000, "chinese": 151000}'),
('student_count', 'Australia', 2022, '{"total": 510000, "chinese": 138000}'),
('student_count', 'Canada', 2022, '{"total": 380000, "chinese": 100000}'),
('student_count', 'USA', 2021, '{"total": 914000, "chinese": 295000}'),
('student_count', 'UK', 2021, '{"total": 570000, "chinese": 143000}'),
('acceptance_rate', 'USA', 2023, '{"rate": 35.5}'),
('acceptance_rate', 'UK', 2023, '{"rate": 42.3}'),
('acceptance_rate', 'Australia', 2023, '{"rate": 55.1}'),
('acceptance_rate', 'Canada', 2023, '{"rate": 48.7}'),
('acceptance_rate', 'USA', 2022, '{"rate": 37.2}'),
('acceptance_rate', 'UK', 2022, '{"rate": 43.8}'),
('acceptance_rate', 'Australia', 2022, '{"rate": 56.5}'),
('popular_major', 'Global', 2023, '{"Computer Science": 22, "Business": 18, "Engineering": 15, "Medicine": 12, "Social Sciences": 10, "Art & Design": 8, "Law": 7, "Other": 8}'),
('scholarship_coverage', 'USA', 2023, '{"rate": 45.2}'),
('scholarship_coverage', 'UK', 2023, '{"rate": 38.5}'),
('scholarship_coverage', 'Australia', 2023, '{"rate": 32.1}'),
('scholarship_coverage', 'Canada', 2023, '{"rate": 28.7}'),
('scholarship_coverage', 'Germany', 2023, '{"rate": 52.3}');