// Education Lists for VisitBest
// Data-driven list pages for the /education/ section, following the
// same pattern as scripts/bus-timetables.mjs: the data, renderers,
// CSS and client script for a page family live in one module, and
// scripts/build.mjs only dispatches to it.
//
// Pack 533 (pilot): the India CBSE schools list and the India medical
// institutions list. Every institution carries a reader recommend
// vote plus a Rate & comment panel with six criterion ratings and a
// comment box, mirroring the bus pages' reader-rating mechanics.
// Ratings are reader ratings: percentages start from a seeded pool
// and a reader's own vote is added in their browser only. Nothing on
// these pages names or links to any outside register, ranking body
// or review platform — the lists stand on the institutions' own
// published facts and on reader judgement.
//
// Pack 536 (rollout): all fifteen education lists now live in this
// module — the remaining thirteen school and university lists join
// the pilot pair on the same template. The owner also directed that
// every list slug carry the word "Top", so all fifteen slugs use the
// top- pattern; the old URLs close without redirects, and the two
// pilot lists keep their original ids so their reader seeds and
// stored votes carry over unchanged. Ordering stays honest: each
// list keeps the order of the records it was built from (directory
// order, completions counts or research output, as its own page
// explains) and no ranking is invented.

const CBSE_SCHOOLS = [
  {"name":"Delhi Public School, R.K. Puram","location":"New Delhi, Delhi","type":"Private day-cum-boarding school","known":"India's most consistently top-ranked CBSE day school; its Class XII school topper scored 99.4% in reported results coverage.","tags":["boarding"],"figure":{"main":"Ivy League","sub":"Day-cum-boarding · national school survey"},"why":"Heads the national survey's Ivy League group of day-cum-boarding schools and tops independent CBSE compilations year after year.","fact":"The R.K. Puram campus is the flagship of the DPS Society and one of the largest CBSE schools in the country."},
  {"name":"Vasant Valley School","location":"New Delhi, Delhi","type":"Private day school","known":"Elevated to the national survey's Ivy League of day schools with a 5-star rating in 2025-26.","tags":[],"figure":{"main":"Ivy League","sub":"Day schools · 5-star · national survey"},"why":"One of a handful of day schools given the survey's Ivy League, 5-star standing in 2025-26.","fact":"Set in Vasant Kunj, the school was founded in 1990 by the India Today group."},
  {"name":"Daly College","location":"Indore, Madhya Pradesh","type":"Private day-cum-boarding school","known":"CBSE-affiliated since the board's early decades; founded 1882, among India's oldest co-educational boarding schools.","tags":["boarding","heritage"],"figure":{"main":"Ivy League","sub":"Day-cum-boarding · top score in its group"},"why":"The highest-scored school in the survey's Ivy League day-cum-boarding group.","fact":"Founded in 1882 for the princes of Central India, it now educates over two thousand pupils on a 119-acre Indore campus."},
  {"name":"Mayo College","location":"Ajmer, Rajasthan","type":"Private boarding school (boys)","known":"India's best-known boys' boarding school, in the survey's Ivy League boarding group.","tags":["boarding","heritage"],"figure":{"main":"Ivy League","sub":"Boarding schools · national survey"},"why":"The reference point for boys' boarding in India, placed in the survey's Ivy League boarding group.","fact":"Founded in 1875 for the sons of Indian princes; its main building is a landmark of Indo-Saracenic architecture."},
  {"name":"The Lawrence School, Sanawar","location":"Sanawar, Himachal Pradesh","type":"Private boarding school","known":"Founded 1847; named the No. 1 vintage-legacy co-educational boarding school in the 2025-26 national survey.","tags":["boarding","heritage"],"figure":{"main":"No. 1","sub":"Vintage legacy co-ed boarding · national survey"},"why":"The survey's top vintage-legacy co-educational boarding school, and one of the oldest boarding schools in the world.","fact":"Founded in 1847 by Sir Henry Lawrence in the Shimla hills; its motto is 'Never Give In'."},
  {"name":"Modern School, Barakhamba Road","location":"New Delhi, Delhi","type":"Private day-cum-boarding school","known":"Delhi's century-old Barakhamba Road institution, No. 1 vintage-legacy day-cum-boarding school in 2025-26.","tags":["boarding","heritage"],"figure":{"main":"No. 1","sub":"Vintage legacy day-cum-boarding"},"why":"Top of the survey's vintage-legacy day-cum-boarding category, a century after its founding.","fact":"Founded in 1920; its Barakhamba Road building was designed by the architect of much of Lutyens' Delhi's civic core."},
  {"name":"The Scindia School","location":"Gwalior, Madhya Pradesh","type":"Private boarding school (boys)","known":"Fort-campus boys' boarding school, No. 1 vintage-legacy boys' boarding school in 2025-26.","tags":["boarding","heritage"],"figure":{"main":"No. 1","sub":"Vintage legacy boys' boarding"},"why":"The survey's top vintage-legacy boys' boarding school, on a campus inside Gwalior Fort.","fact":"Founded in 1897 inside the historic Gwalior Fort, some 300 feet above the city."},
  {"name":"Emerald Heights International School","location":"Indore, Madhya Pradesh","type":"Private day-cum-boarding school","known":"Ranked India's No. 1 day-cum-boarding school in the 2025-26 national survey.","tags":["boarding"],"figure":{"main":"No. 1","sub":"Day-cum-boarding schools · 2025-26"},"why":"First in the survey's scored day-cum-boarding table for 2025-26.","fact":"Indore's Emerald Heights runs one of the largest school sports programmes in Madhya Pradesh."},
  {"name":"Delhi Public School, Vasant Kunj","location":"New Delhi, Delhi","type":"Private day-cum-boarding school","known":"DPS Society flagship in south-west Delhi, top-3 day-cum-boarding school nationally.","tags":["boarding"],"figure":{"main":"No. 3","sub":"Day-cum-boarding schools · 2025-26"},"why":"Third in the national day-cum-boarding table, behind only Emerald Heights and The Sanskaar Valley.","fact":"Established in 1991, the Vasant Kunj campus is among the largest day-cum-boarding schools in Delhi."},
  {"name":"Sanskriti School, Chanakyapuri","location":"New Delhi, Delhi","type":"Private day school","known":"Founded by the Civil Services Society in the diplomatic enclave; top-15 in three separate survey editions.","tags":[],"figure":{"main":"No. 13","sub":"Co-ed day schools · 2025-26"},"why":"A fixture of the national co-ed day top 15 across three survey editions, from Delhi's diplomatic enclave.","fact":"The school was set up in 1998 by the Civil Services Society, wives of serving civil servants, in Chanakyapuri."},
  {"name":"Shiv Nadar School, Gurugram","location":"Gurugram, Haryana","type":"Private day school","known":"Rose from No. 4 (2024-25) to No. 3 nationally in the co-ed day category.","tags":[],"figure":{"main":"No. 3","sub":"Co-ed day schools · 2025-26"},"fact":"Part of the Shiv Nadar Foundation's school group, the Gurugram campus opened in 2012."},
  {"name":"Suncity School, Sector 54","location":"Gurugram, Haryana","type":"Private day school","known":"Top-5 co-ed day school nationally two years running; No. 1 on the survey's academic-reputation parameter in its group.","tags":[],"figure":{"main":"No. 4","sub":"Co-ed day schools · 2025-26"},"fact":"Suncity's Sector 54 campus sits on Golf Course Road, Gurugram."},
  {"name":"SAI International School","location":"Bhubaneswar, Odisha","type":"Private day-cum-boarding school","known":"Odisha's flagship private school; Class XII 2025 school average 88.8% with its topper at 98.8%.","tags":["boarding"],"figure":{"main":"Ivy League","sub":"Day-cum-boarding · national survey"},"fact":"Founded in 2008 in Bhubaneswar, SAI International grew into Odisha's best-known private school within a decade."},
  {"name":"Neerja Modi School","location":"Jaipur, Rajasthan","type":"Private day-cum-boarding school","known":"Jaipur's top-ranked school, also named a distinguished CBSE school for holistic excellence in 2025 awards.","tags":["boarding"],"figure":{"main":"Ivy League","sub":"Day-cum-boarding · national survey"},"fact":"A Mansarovar, Jaipur campus of the Modi group, with boarding on a 25-acre site."},
  {"name":"The Sanskaar Valley School","location":"Bhopal, Madhya Pradesh","type":"Private day-cum-boarding school","known":"Top-2 day-cum-boarding school nationally in 2025-26 and top-5 in the 2021-22 edition.","tags":["boarding"],"figure":{"main":"No. 2","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Spread over a 40-acre campus on Bhopal's Hoshangabad Road, with boarding houses for boys and girls."},
  {"name":"CHIREC International School","location":"Hyderabad, Telangana","type":"Private day school","known":"Hyderabad's leading CBSE-stream school, elevated to the survey's Ivy League day schools.","tags":[],"figure":{"main":"Ivy League","sub":"Day schools · national survey"},"fact":"Founded in 1989 in Kondapur, CHIREC runs CBSE alongside Cambridge and IB streams."},
  {"name":"Springdales School, Dhaula Kuan","location":"New Delhi, Delhi","type":"Private day school","known":"Ranked India's No. 1 co-ed day school in the survey's 2026-27 edition, with a score of 1314.","tags":[],"figure":{"main":"No. 1","sub":"Co-ed day schools · latest survey"},"fact":"Founded in 1955, the Dhaula Kuan campus is the flagship of the Springdales group."},
  {"name":"Heritage Xperiential Learning School","location":"Gurugram, Haryana","type":"Private day school","known":"Experiential-learning flagship; CBSE affiliation no. 530550 alongside its international streams.","tags":[],"figure":{"main":"Ivy League","sub":"Day schools · national survey"},"fact":"The school teaches through project-based, experiential learning on its Sector 62, Gurugram campus."},
  {"name":"Nirmal Bhartia School","location":"New Delhi, Delhi","type":"Private day school","known":"Top-5 co-ed day school nationally in 2025-26; top-11 in the 2020-21 edition.","tags":[],"figure":{"main":"No. 5","sub":"Co-ed day schools · 2025-26"},"fact":"A deliberately small Dwarka school that caps class sizes well below Delhi norms."},
  {"name":"Sarala Birla Academy","location":"Bengaluru, Karnataka","type":"Private boarding school (boys)","known":"Named among India's No. 1 boys' boarding schools in the 2025-26 survey.","tags":["boarding"],"figure":{"main":"Top band","sub":"Boys' boarding schools · 2025-26"},"fact":"A fully residential boys' school on Bannerghatta Road, Bengaluru, run by the Sarala Birla group."},
  {"name":"Ecole Globale International Girls' School","location":"Dehradun, Uttarakhand","type":"Private boarding school (girls)","known":"Named among India's No. 1 girls' boarding schools in the 2025-26 survey.","tags":["boarding"],"figure":{"main":"Top band","sub":"Girls' boarding schools · 2025-26"},"fact":"A girls-only residential school on Sahastradhara Road, Dehradun, in the foothills of Mussoorie."},
  {"name":"Rajmata Krishna Kumari Girls' Public School","location":"Jodhpur, Rajasthan","type":"Private day school (girls)","known":"Ranked India's No. 1 girls' day school in the 2025-26 national survey.","tags":[],"figure":{"main":"No. 1","sub":"Girls' day schools · 2025-26"},"fact":"Run from Jodhpur's Raika Bagh palace precinct under the patronage of the erstwhile royal family."},
  {"name":"DAV Public School, Sector 8","location":"Chandigarh, Chandigarh","type":"Private day school","known":"Chandigarh's DAV flagship; produced an all-India second topper in Class XII and repeatedly posts 100% results in city coverage.","tags":[],"figure":{"main":"99.4%","sub":"Class XII · all-India 2nd topper"},"fact":"Its pupil's 99.4% was the second-highest Class XII score in the country in the reported results."},
  {"name":"Delhi Public School, Bangalore North","location":"Bengaluru, Karnataka","type":"Private day school","known":"Bengaluru's top-ranked DPS campus in the national survey, up from No. 20 in 2024-25.","tags":[],"figure":{"main":"No. 10","sub":"Co-ed day schools · 2025-26"},"fact":"The Bagalur campus is the largest of the DPS Bengaluru family."},
  {"name":"Sardar Patel Vidyalaya","location":"New Delhi, Delhi","type":"Private day school","known":"Lodhi Estate school in the national co-ed day top 10 in both the 2020-21 and 2025-26 editions.","tags":[],"figure":{"main":"No. 10","sub":"Co-ed day schools · 2025-26"},"fact":"Run by the Gujarat Education Society on Lodhi Estate since 1958, with Gujarati taught alongside English and Hindi."},
  {"name":"Suchitra Academy","location":"Hyderabad, Telangana","type":"Private day school","known":"Top-10 co-ed day school nationally two years running (No. 9 in 2024-25).","tags":[],"figure":{"main":"No. 8","sub":"Co-ed day schools · 2025-26"},"fact":"A Suchitra Junction, Hyderabad campus known for its sports infrastructure, including a cricket academy."},
  {"name":"Lakshmipat Singhania Academy","location":"Kolkata, West Bengal","type":"Private day school","known":"Kolkata's top-ranked co-ed day school in the national survey.","tags":[],"figure":{"main":"No. 9","sub":"Co-ed day schools · 2025-26"},"fact":"Run by the JK group's education trust on Alipore Road, Kolkata, since 1996."},
  {"name":"Step by Step School","location":"Noida, Uttar Pradesh","type":"Private day school","known":"Top-10 co-ed day school nationally; No. 5 in the 2024-25 edition.","tags":[],"figure":{"main":"No. 7","sub":"Co-ed day schools · 2025-26"},"fact":"A Sector 132, Noida school built around small classes and an inclusive-education programme."},
  {"name":"Army Public School, Delhi Cantt","location":"New Delhi, Delhi","type":"Central government day school","known":"Ranked India's No. 1 central-government day school in the 2025-26 survey, scoring 1191 of 1500.","tags":[],"figure":{"main":"1191 / 1500","sub":"Central-government day schools · No. 1"},"fact":"Run by the Army Welfare Education Society for the children of service personnel and civilians alike."},
  {"name":"Kendriya Vidyalaya Pattom","location":"Thiruvananthapuram, Kerala","type":"Central government day school","known":"The highest-ranked Kendriya Vidyalaya in the survey's government day schools table; the KV system's Class XII 2025 pass rate was 99.05%.","tags":[],"figure":{"main":"No. 9","sub":"Government day schools · highest-ranked KV"},"fact":"Pattom is routinely cited as the model Kendriya Vidyalaya, with a library blog network used across the KV system."},
  {"name":"The Mother's International School","location":"New Delhi, Delhi","type":"Private day school","known":"Sri Aurobindo Marg school long regarded among Delhi's strongest for board results; top-6 nationally in the 2020-21 survey.","tags":[],"figure":{"main":"No. 6","sub":"Co-ed day schools · 2020-21 survey"},"fact":"Founded in 1956 on the Sri Aurobindo Ashram's Delhi campus, it follows the Mother's integral-education approach."},
  {"name":"Delhi Public School, Bopal","location":"Ahmedabad, Gujarat","type":"Private day school","known":"Ahmedabad and Gujarat's No. 1 CBSE school in national merit awards coverage.","tags":[],"figure":{"main":"No. 15","sub":"Co-ed day schools · 2025-26"},"fact":"The Bopal campus serves Ahmedabad's western growth corridor."},
  {"name":"Blue Bells Model School, Sector 4","location":"Gurugram, Haryana","type":"Private day school","known":"Gurugram's long-established CBSE school, also placed No. 1 in an independent Top 25 CBSE compilation.","tags":[],"figure":{"main":"No. 17","sub":"Co-ed day schools · 2025-26"},"fact":"Founded in 1980, Blue Bells is one of Gurugram's oldest private schools."},
  {"name":"Delhi Public School, Sector 45","location":"Gurugram, Haryana","type":"Private day school","known":"Gurugram's DPS flagship, up from No. 19 in the 2024-25 edition.","tags":[],"figure":{"main":"No. 14","sub":"Co-ed day schools · 2025-26"},"fact":"The Sector 45 campus anchors the DPS presence in Gurugram."},
  {"name":"Lotus Valley International School","location":"Gurugram, Haryana","type":"Private day school","known":"Golf Course Road CBSE-stream school in the national co-ed day top 15.","tags":[],"figure":{"main":"No. 14","sub":"Co-ed day schools · 2025-26"},"fact":"Lotus Valley's Gurugram campus runs CBSE alongside an international stream."},
  {"name":"Birla High School, Moira Street","location":"Kolkata, West Bengal","type":"Private day school (boys)","known":"The only boys' school elevated to the survey's Ivy League day schools in 2025-26.","tags":[],"figure":{"main":"Ivy League","sub":"Day schools · national survey"},"fact":"A Moira Street institution in central Kolkata run by the Birla group's education trust."},
  {"name":"St. Columba's School","location":"New Delhi, Delhi","type":"Private day school (boys)","known":"Founded 1941; CBSE affiliation verified on the board's own register (2730144); top-5 boys' day school nationally.","tags":[],"figure":{"main":"No. 5","sub":"Boys' day schools · 2025-26"},"fact":"Run by the Congregation of Christian Brothers on Ashok Place, beside Delhi's Gole Market."},
  {"name":"DAV Boys Senior Secondary School, Gopalapuram","location":"Chennai, Tamil Nadu","type":"Private day school (boys)","known":"Chennai's best-known DAV boys' school, also in an independent Top 25 CBSE compilation.","tags":[],"figure":{"main":"No. 8","sub":"Boys' day schools · 2025-26"},"fact":"The Gopalapuram campus is the flagship of the DAV group's Chennai schools."},
  {"name":"Chennai Public School, Anna Nagar","location":"Chennai, Tamil Nadu","type":"Private day school","known":"Chennai's highest-placed school in the national co-ed day table, up from No. 26.","tags":[],"figure":{"main":"No. 18","sub":"Co-ed day schools · 2025-26"},"fact":"The Anna Nagar campus is the first of the Chennai Public School group."},
  {"name":"Ahlcon International School, Mayur Vihar","location":"New Delhi, Delhi","type":"Private day school","known":"East Delhi's leading CBSE school across three survey editions.","tags":[],"figure":{"main":"No. 11","sub":"Co-ed day schools · 2020-21 survey"},"fact":"Ahlcon's Mayur Vihar Phase 1 campus serves East Delhi's trans-Yamuna neighbourhoods."},
  {"name":"National Public School, Indiranagar","location":"Bengaluru, Karnataka","type":"Private day school","known":"The NPS group's senior flagship; 90.66% school average in its reported 2026 Class 10 results; CBSE affiliation confirmed current (no. 830007, senior secondary).","tags":[],"figure":{"main":"No. 7","sub":"Bengaluru CBSE schools · city survey"},"fact":"Founded in 1982, the Indiranagar campus is the best-known of the National Public School group."},
  {"name":"National Public School, Rajajinagar","location":"Bengaluru, Karnataka","type":"Private day school","known":"The original NPS campus, ranked in the city's CBSE top group across survey editions; affiliation confirmed in the same verification pass.","tags":[],"figure":{"main":"No. 11","sub":"Bengaluru CBSE schools · city survey"},"fact":"The Rajajinagar campus, founded in 1959, is where the National Public School group began."},
  {"name":"Rashtriya Indian Military College (RIMC)","location":"Dehradun, Uttarakhand","type":"Central government boarding school (boys)","known":"The armed-forces boarding school ranked India's No. 1 government boarding school.","tags":["boarding"],"figure":{"main":"No. 1","sub":"Government boarding schools · 2025-26"},"fact":"Founded in 1922 to prepare Indian boys for the Royal Military College, Sandhurst; it now feeds the National Defence Academy."},
  {"name":"Army Public School, Dhaula Kuan","location":"New Delhi, Delhi","type":"Central government day school","known":"Ridge Road army school in the government day schools top 3, scoring 1158 of 1500.","tags":[],"figure":{"main":"1158 / 1500","sub":"Central-government day schools · No. 3"},"fact":"The Dhaula Kuan campus overlooks Delhi's Ridge forest."},
  {"name":"Navy Children School, Nausena Baugh","location":"Visakhapatnam, Andhra Pradesh","type":"Central government day school","known":"India's No. 2 central-government day school in the 2025-26 survey, scoring 1167 of 1500.","tags":[],"figure":{"main":"1167 / 1500","sub":"Central-government day schools · No. 2"},"fact":"Run by the Navy Education Society at the Eastern Naval Command's Nausena Baugh township."},
  {"name":"Army Public School, Bolarum","location":"Secunderabad, Telangana","type":"Central government day school","known":"Joint No. 3 government day school nationally, scoring 1158 of 1500.","tags":[],"figure":{"main":"1158 / 1500","sub":"Central-government day schools · joint No. 3"},"fact":"Serves the Bolarum cantonment community in Secunderabad."},
  {"name":"Air Force School, Hebbal","location":"Bengaluru, Karnataka","type":"Central government day school","known":"The nationally evidenced Bengaluru air-force school, No. 4 among central-government day schools with 1156 of 1500.","tags":[],"figure":{"main":"1156 / 1500","sub":"Central-government day schools · No. 4"},"fact":"Attached to the Air Force's Training Command at Hebbal, Bengaluru."},
  {"name":"Kendriya Vidyalaya, IIT Madras","location":"Chennai, Tamil Nadu","type":"Central government day school","known":"Campus KV inside IIT Madras; the KV system's Class XII 2025 pass rate was 99.05%.","tags":[],"figure":{"main":"1122 / 1500","sub":"Central-government day schools · No. 13"},"fact":"Set inside the IIT Madras campus, it draws many pupils from the institute's faculty families."},
  {"name":"Kendriya Vidyalaya, IIT Bombay (Powai)","location":"Mumbai, Maharashtra","type":"Central government day school","known":"Mumbai's highest-placed KV in the government day schools table, scoring 1109 of 1500.","tags":[],"figure":{"main":"1109 / 1500","sub":"Central-government day schools · No. 17"},"fact":"Inside the IIT Bombay campus at Powai, beside the lake of the same name."},
  {"name":"Gitanjali School, Begumpet","location":"Hyderabad, Telangana","type":"Private day school","known":"Hyderabad's No. 3 school in the survey's city table, top-25 nationally.","tags":[],"figure":{"main":"No. 24","sub":"Co-ed day schools · national survey"},"fact":"A Begumpet school founded in 1990 by the Gitanjali group."},
  {"name":"Gyanshree School","location":"Noida, Uttar Pradesh","type":"Private day school","known":"Top-15 co-ed day school nationally; also recognised in a national parameter-wise CBSE table for innovative teaching.","tags":[],"figure":{"main":"No. 13","sub":"Co-ed day schools · 2025-26"},"fact":"A Sector 127, Noida school in the Shree Educare group."},
  {"name":"Delhi Public School, Bangalore East","location":"Bengaluru, Karnataka","type":"Private day school","known":"Whitefield-side DPS campus in the national co-ed day top 11.","tags":[],"figure":{"main":"No. 11","sub":"Co-ed day schools · 2025-26"},"fact":"Serves Bengaluru's eastern IT corridor from its Dommasandra campus."},
  {"name":"Bal Bharati Public School, GRH Marg","location":"New Delhi, Delhi","type":"Private day school","known":"Pusa Road-area Bal Bharati flagship in the national co-ed day top 20.","tags":[],"figure":{"main":"No. 18","sub":"Co-ed day schools · 2025-26"},"fact":"Run by the Child Education Society, the Ganga Ram Hospital Marg campus is the group's flagship."},
  {"name":"K.R. Mangalam World School, Greater Kailash II","location":"New Delhi, Delhi","type":"Private day school","known":"South Delhi CBSE school in the national co-ed day top 20.","tags":[],"figure":{"main":"No. 19","sub":"Co-ed day schools · 2025-26"},"fact":"The GK-II campus is the first of the K.R. Mangalam group."},
  {"name":"Springdales School, Pusa Road","location":"New Delhi, Delhi","type":"Private day school","known":"The Pusa Road campus of the Springdales group, in the national top 20.","tags":[],"figure":{"main":"No. 19","sub":"Co-ed day schools · 2025-26"},"fact":"Springdales' Pusa Road campus opened in 1985 as the group's second Delhi school."},
  {"name":"Venkateshwar Global School, Rohini","location":"New Delhi, Delhi","type":"Private day school","known":"Rohini school placed in the co-ed day top 20 in consecutive editions.","tags":[],"figure":{"main":"No. 18","sub":"Co-ed day schools · 2025-26"},"fact":"A Sector 13, Rohini campus of the Venkateshwar group."},
  {"name":"Bhavan Vidyalaya, Panchkula","location":"Panchkula, Haryana","type":"Private day school","known":"Bharatiya Vidya Bhavan's Panchkula school (Sector 15, est. 1994), a consistent producer of board toppers in the Chandigarh tricity.","tags":[],"figure":{"main":"99.8%","sub":"Class XII · national top score"},"fact":"Its pupil Hiteshwar Sharma scored 99.8% in Class XII — the highest score in the country that year — after topping Class X in 2019."},
  {"name":"Shiv Nadar School, Noida","location":"Noida, Uttar Pradesh","type":"Private day school","known":"Noida campus of the Shiv Nadar group; Class XII 2025 school topper 98.8% in results coverage.","tags":[],"figure":{"main":"No. 20","sub":"Co-ed day schools · 2025-26"},"fact":"The Noida campus is the Shiv Nadar Foundation's second school, opened in 2013."},
  {"name":"SSVM World School","location":"Coimbatore, Tamil Nadu","type":"Private day school","known":"Coimbatore's entry in the national co-ed day top 20.","tags":[],"figure":{"main":"No. 20","sub":"Co-ed day schools · 2025-26"},"fact":"Part of Coimbatore's SSVM group of institutions, running since 2015."},
  {"name":"The Mann School","location":"New Delhi, Delhi","type":"Private day-cum-boarding school","known":"Civil Lines day-cum-boarding school in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 6","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Founded in 1989 at Holambi Khurd, Delhi, with boarding for boys and girls."},
  {"name":"Apeejay School, Noida","location":"Noida, Uttar Pradesh","type":"Private day-cum-boarding school","known":"Apeejay group's Noida flagship in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 9","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Established in 1981, it is the Apeejay group's first Noida school."},
  {"name":"ODM Public School","location":"Bhubaneswar, Odisha","type":"Private day-cum-boarding school","known":"Odisha's second school in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 10","sub":"Day-cum-boarding schools · 2025-26"},"fact":"ODM's Patia campus in Bhubaneswar runs day and residential programmes."},
  {"name":"The Hyderabad Public School, Ramanthapuram","location":"Hyderabad, Telangana","type":"Private day-cum-boarding school","known":"The CBSE campus of the Hyderabad Public School society — the Begumpet campus follows a different board; the two are separate schools.","tags":["boarding"],"figure":{"main":"No. 12","sub":"Day-cum-boarding schools · 2025-26"},"fact":"The Ramanthapuram campus opened in 2009 as the HPS Society's second school."},
  {"name":"Maharana Mewar Public School","location":"Udaipur, Rajasthan","type":"Private day-cum-boarding school","known":"City Palace-run Udaipur school in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 11","sub":"Day-cum-boarding schools · 2025-26"},"fact":"The school is run from within Udaipur's City Palace complex by the Mewar education trust."},
  {"name":"L.K. Singhania Education Centre, Gotan","location":"Gotan, Rajasthan","type":"Private day-cum-boarding school","known":"Rural Nagaur boarding school in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 7","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Set up by the JK group in the village of Gotan, Nagaur district, as a residential school for rural Rajasthan."},
  {"name":"BSF Senior Secondary School, Paloura","location":"Jammu, Jammu & Kashmir","type":"Central government day school","known":"The Border Security Force's school placed No. 5 among all central-government day schools, scoring 1155 of 1500.","tags":[],"figure":{"main":"1155 / 1500","sub":"Central-government day schools · No. 5"},"fact":"Run by the BSF at its Paloura campus in Jammu for the children of force personnel."},
  {"name":"Chennai Public School, Thirumazhisai","location":"Chennai, Tamil Nadu","type":"Private day-cum-boarding school","known":"The group's residential campus in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 8","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Thirumazhisai is the Chennai Public group's boarding campus on the city's western edge."},
  {"name":"Delhi Public School, Siliguri","location":"Siliguri, West Bengal","type":"Private day-cum-boarding school","known":"North Bengal's entry in the national DCB top 10.","tags":["boarding"],"figure":{"main":"No. 9","sub":"Day-cum-boarding schools · 2025-26"},"fact":"DPS Siliguri serves the Dooars and North Bengal region."},
  {"name":"Royal Global School","location":"Guwahati, Assam","type":"Private day-cum-boarding school","known":"Guwahati school in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 13","sub":"Day-cum-boarding schools · 2025-26"},"fact":"A Betkuchi, Guwahati campus with boarding, part of the Royal Group of Institutions."},
  {"name":"Delhi Public School, Guwahati","location":"Guwahati, Assam","type":"Private day-cum-boarding school","known":"Assam's DPS campus in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 18","sub":"Day-cum-boarding schools · 2025-26"},"fact":"DPS Guwahati at Ahomgaon is the DPS Society's Assam flagship."},
  {"name":"The Choice School","location":"Kochi, Kerala","type":"Private day-cum-boarding school","known":"Kochi school in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 17","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Founded in 1991 at Thripunithura, Kochi, by the Choice group."},
  {"name":"KC Public School","location":"Jammu, Jammu & Kashmir","type":"Private day-cum-boarding school","known":"Jammu school in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 16","sub":"Day-cum-boarding schools · 2025-26"},"fact":"An Akhnoor Road, Jammu school with residential facilities."},
  {"name":"Sunbeam English School, Bhagwanpur","location":"Varanasi, Uttar Pradesh","type":"Private day-cum-boarding school","known":"Sunbeam group's Bhagwanpur campus, also a 2025 distinguished-CBSE-school award winner.","tags":["boarding"],"figure":{"main":"No. 15","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Bhagwanpur is the Sunbeam group's largest Varanasi campus."},
  {"name":"Sushila Birla Girls' School","location":"Kolkata, West Bengal","type":"Private day school (girls)","known":"Kolkata girls' school in the national girls' day top 10.","tags":[],"figure":{"main":"No. 10","sub":"Girls' day schools · 2025-26"},"fact":"A Moira Street girls' school run by the Birla group's education trust, sister school to Birla High."},
  {"name":"Doon International School","location":"Dehradun, Uttarakhand","type":"Private day-cum-boarding school","known":"CBSE day-cum-boarding school in Dehradun — a separate school from The Doon School, which follows other boards.","tags":["boarding"],"figure":{"main":"No. 14","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Founded in 2003 on Sahastradhara Road, Dehradun; despite the similar name it has no connection to The Doon School."},
  {"name":"Vikash Residential School","location":"Bhawanipatna, Odisha","type":"Private day-cum-boarding school","known":"Kalahandi-district residential school in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 14","sub":"Day-cum-boarding schools · 2025-26"},"fact":"A residential school serving Odisha's Kalahandi region, part of the Vikash group."},
  {"name":"Delhi Public School, Vijayawada","location":"Vijayawada, Andhra Pradesh","type":"Private day-cum-boarding school","known":"Andhra Pradesh DPS campus in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 19","sub":"Day-cum-boarding schools · 2025-26"},"fact":"DPS Vijayawada at Nidamanuru serves the Amaravati capital region."},
  {"name":"Usha Martin World School","location":"Patna, Bihar","type":"Private day-cum-boarding school","known":"Bihar's entry in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 18","sub":"Day-cum-boarding schools · 2025-26"},"fact":"Run by the Usha Martin group on Patna's southern outskirts."},
  {"name":"Army Public School, Southern Command","location":"Pune, Maharashtra","type":"Central government day school","known":"Pune's highest-placed school in any national table in this research, scoring 1152 of 1500.","tags":[],"figure":{"main":"1152 / 1500","sub":"Central-government day schools · No. 7"},"fact":"Serves the Southern Command cantonment community in Pune."},
  {"name":"ODM Sapphire Global School","location":"Ranchi, Jharkhand","type":"Private day-cum-boarding school","known":"Jharkhand's entry in the national DCB table.","tags":["boarding"],"figure":{"main":"No. 20","sub":"Day-cum-boarding schools · 2025-26"},"fact":"ODM's Ranchi campus extends the Odisha group into Jharkhand."},
  {"name":"M.C. Kejriwal Vidyapeeth","location":"Howrah, West Bengal","type":"Private day school (boys)","known":"Howrah boys' school ranked No. 3 nationally in the boys' day category.","tags":[],"figure":{"main":"No. 3","sub":"Boys' day schools · 2025-26"},"fact":"A Liluah, Howrah school run by the Kejriwal charitable trust."},
  {"name":"Seth Anandram Jaipuria School","location":"Kanpur, Uttar Pradesh","type":"Private day school","known":"The survey's top-ranked school in Uttar Pradesh in 2025-26.","tags":[],"figure":{"main":"State No. 1","sub":"Uttar Pradesh · co-ed day schools"},"fact":"The Kanpur flagship of the Jaipuria group, founded in 1974."},
  {"name":"Udgam School for Children, Thaltej","location":"Ahmedabad, Gujarat","type":"Private day school","known":"Ahmedabad's second school in the national co-ed day top 15.","tags":[],"figure":{"main":"No. 15","sub":"Co-ed day schools · 2025-26"},"fact":"A Thaltej school run by the Kangaroo Kids education group."},
  {"name":"Carmel Convent School","location":"Chandigarh, Chandigarh","type":"Private day school (girls)","known":"Chandigarh girls' school tied at No. 3 in the national girls' day table.","tags":[],"figure":{"main":"No. 3","sub":"Girls' day schools · 2025-26"},"fact":"Run by the Apostolic Carmel sisters in Sector 9, Chandigarh, since 1959."},
  {"name":"Sacred Heart Senior Secondary School","location":"Chandigarh, Chandigarh","type":"Private day school (girls)","known":"Chandigarh girls' school tied at No. 3 in the national girls' day table.","tags":[],"figure":{"main":"No. 3","sub":"Girls' day schools · 2025-26"},"fact":"A Sector 26, Chandigarh school run by the Institute of the Blessed Virgin Mary (Loreto) sisters."},
  {"name":"Maharani Gayatri Devi Girls' School","location":"Jaipur, Rajasthan","type":"Private day school (girls)","known":"Jaipur's palace-era girls' school in the national girls' day top 5.","tags":[],"figure":{"main":"No. 5","sub":"Girls' day schools · 2025-26"},"fact":"Founded in 1943 by Maharani Gayatri Devi, it was among the first girls' schools in Rajasthan."},
  {"name":"Delhi Public School, Nerul","location":"Navi Mumbai, Maharashtra","type":"Private day school","known":"Navi Mumbai's No. 1 school in the survey's city table.","tags":[],"figure":{"main":"No. 1","sub":"Navi Mumbai · city survey"},"fact":"DPS Nerul serves Navi Mumbai's Nerul node."},
  {"name":"R.N. Podar School, Santacruz","location":"Mumbai, Maharashtra","type":"Private day school","known":"Mumbai CBSE school placed in a published national Top 10 CBSE list.","tags":[],"fact":"Part of the Anandilal Podar education trust in Santacruz West, Mumbai."},
  {"name":"City Montessori School","location":"Lucknow, Uttar Pradesh","type":"Private day school","known":"The world's largest school by pupil numbers, CBSE-affiliated across its Lucknow campuses.","tags":[],"fact":"Founded in 1959, CMS holds the world record as the largest school by enrolment, with tens of thousands of pupils across Lucknow campuses."},
  {"name":"Sri Kumaran Children's Home (CBSE)","location":"Bengaluru, Karnataka","type":"Private day school","known":"Ranked No. 1 CBSE school in Bangalore in a 2026 weighted independent guide, scoring 8.98 of 10.","tags":[],"figure":{"main":"8.98 / 10","sub":"Independent Bengaluru CBSE guide"},"fact":"A Bengaluru institution founded in 1959, running CBSE and state-board streams."},
  {"name":"P.S. Senior Secondary School, Mylapore","location":"Chennai, Tamil Nadu","type":"Private day school","known":"Named among Tamil Nadu's top educational institutes in 2025 education awards.","tags":[],"fact":"A Mylapore school founded in 1928, attached to the P.S. Charities trust."},
  {"name":"Kola Perumal Chetty Vaishnav Senior Secondary School","location":"Chennai, Tamil Nadu","type":"Private day school","known":"Named a distinguished CBSE school of the year in 2025 education awards.","tags":[],"fact":"An Arumbakkam, Chennai school run by the Vallal Kola Perumal Chetty charities."},
  {"name":"Government Model Senior Secondary School, Sector 16","location":"Chandigarh, Chandigarh","type":"State government day school","known":"Ranked India's No. 1 state-government day school in the 2025-26 survey.","tags":[],"figure":{"main":"No. 1","sub":"State-government day schools · 2025-26"},"fact":"Chandigarh's flagship government model school in Sector 16."},
  {"name":"Rajkiya Pratibha Vikas Vidyalaya, Sector 10, Dwarka","location":"New Delhi, Delhi","type":"Delhi government day school","known":"Delhi-government RPVV placed in a national parameter-wise CBSE table for student advancement and mentoring, scoring 1145.","tags":[],"figure":{"main":"1145","sub":"Parameter score · mentoring"},"fact":"The RPVVs are the Delhi government's schools of specialised excellence for high-performing pupils."},
  {"name":"Bal Bharati Public School, Pitampura","location":"New Delhi, Delhi","type":"Private day school","known":"Named an outstanding CBSE school of the year in 2025 awards; top-30 in the survey's Delhi NCR table.","tags":[],"figure":{"main":"Top 30","sub":"Delhi NCR schools · survey table"},"fact":"The Pitampura campus is one of the Child Education Society's largest schools."},
  {"name":"Mayo College Girls' School","location":"Ajmer, Rajasthan","type":"Private boarding school (girls)","known":"Girls' counterpart of Mayo College, in the survey's boarding parameter top ranks.","tags":["boarding"],"figure":{"main":"Top 5","sub":"Boarding parameter · faculty"},"fact":"Opened in 1988 on its own Ajmer campus, a generation after Mayo College itself."},
  {"name":"Vidya Niketan (Birla Public School)","location":"Pilani, Rajasthan","type":"Private boarding school (boys)","known":"Birla boarding school at Pilani topping a national boarding parameter table for community service.","tags":["boarding","heritage"],"figure":{"main":"No. 1","sub":"Boarding parameter · community service"},"fact":"Founded in 1944 at Pilani, the Birla group's hometown in Shekhawati."},
  {"name":"Vidya Devi Jindal School","location":"Hisar, Haryana","type":"Private boarding school (girls)","known":"Hisar girls' boarding school in the survey's boarding parameter top ranks.","tags":["boarding"],"figure":{"main":"No. 2","sub":"Boarding parameter · community service"},"fact":"A residential girls' school founded in 1984 by the Jindal group at Hisar."},
  {"name":"Unison World School","location":"Dehradun, Uttarakhand","type":"Private boarding school (girls)","known":"Dehradun girls' boarding school in the survey's boarding parameter top ranks.","tags":["boarding"],"figure":{"main":"No. 3","sub":"Boarding parameter · faculty"},"fact":"A girls-only residential school on Mussoorie Road, Dehradun."},
  {"name":"Jawahar Navodaya Vidyalaya, Bengaluru Urban (Bagalur)","location":"Bengaluru, Karnataka","type":"Central government residential school","known":"Hosts a national centre of excellence for JNV pupils; CBSE affiliation 840020; the JNV system's Class XII pass rate of 99.29% (2025) was the best of all institution categories.","tags":["boarding"],"figure":{"main":"99.29%","sub":"JNV system Class XII pass rate · 2025"},"fact":"Established in 1995 at Bagalur, this JNV hosts the NVS–Dakshana Centre of Excellence."},
];

const MED_RANKED = [
  {"name":"All India Institute of Medical Sciences, Delhi","location":"New Delhi, Delhi","type":"Institute of National Importance","known":"India's best-known public medical institute and an Institute of National Importance; its hospital is among the country's busiest referral centres.","tags":["academics","research","value"],"fact":"Institute of National Importance","figure":{"main":"91.80","sub":"NIRF score · 2025"},"why":"First in the published NIRF 2025 medical ranking with a score of 91.80 — the widest margin over the field of any institution in the table.","stats":{"students":3769,"teachers":859,"ratio":"4.4:1","campus":"213-acre campus at Ansari Nagar, New Delhi","facilities":["Teaching hospital with some 3,657 beds"]}},
  {"name":"Post Graduate Institute of Medical Education and Research","location":"Chandigarh, Chandigarh","type":"Institute of National Importance","known":"A national institute devoted to postgraduate medical education and research, attached to Nehru Hospital.","tags":["academics","research"],"fact":"Institute of National Importance","figure":{"main":"82.58","sub":"NIRF score · 2025"},"why":"Second in the NIRF 2025 order (82.58); a postgraduate-only institute, so it takes no MBBS students."},
  {"name":"Christian Medical College","location":"Vellore, Tamil Nadu","type":"Private medical college","known":"A private teaching institution founded in 1900, known for service-oriented training and super-speciality care.","tags":["academics","heritage"],"fact":"Founded in 1900 by Dr Ida Scudder","figure":{"main":"76.48","sub":"NIRF score · 2025"},"why":"Third in the NIRF 2025 order (76.48) and the highest-placed private institution in the country."},
  {"name":"Jawaharlal Institute of Post Graduate Medical Education & Research","location":"Puducherry","type":"Institute of National Importance","known":"An Institute of National Importance whose medical school traces its roots to 1823.","tags":["academics","heritage","research"],"fact":"Institute of National Importance","figure":{"main":"73.30","sub":"NIRF score · 2025"},"why":"Fourth in the NIRF 2025 order (73.30), Puducherry's central institute."},
  {"name":"Sanjay Gandhi Postgraduate Institute of Medical Sciences","location":"Lucknow, Uttar Pradesh","type":"Medical institution","known":"Uttar Pradesh's apex postgraduate institute for super-speciality training and research, established in 1983.","tags":["academics","research"],"fact":"Established in 1983 as Uttar Pradesh's apex super-speciality postgraduate institute","figure":{"main":"70.09","sub":"NIRF score · 2025"},"why":"Fifth in the NIRF 2025 order (70.09); a postgraduate-only super-speciality institute with no MBBS intake."},
  {"name":"Banaras Hindu University","location":"Varanasi, Uttar Pradesh","type":"University / deemed university","known":"The Institute of Medical Sciences sits inside Banaras Hindu University's large residential campus in Varanasi.","tags":["academics","campus"],"fact":"Its Institute of Medical Sciences is the university's medical faculty in Varanasi","figure":{"main":"70.05","sub":"NIRF score · 2025"},"why":"Sixth in the NIRF 2025 order (70.05) through its Institute of Medical Sciences at Varanasi."},
  {"name":"National Institute of Mental Health & Neuro Sciences, Bangalore","location":"Bengaluru, Karnataka","type":"Institute of National Importance","known":"India's apex institute for mental health and neurosciences, an Institute of National Importance.","tags":["academics","research"],"fact":"Institute of National Importance","figure":{"main":"69.77","sub":"NIRF score · 2025"},"why":"Seventh in the NIRF 2025 order (69.77); a postgraduate-only institute for mental health and neurosciences."},
  {"name":"King George's Medical University","location":"Lucknow, Uttar Pradesh","type":"University / deemed university","known":"One of India's oldest medical universities, founded as King George's Medical College in 1905.","tags":["heritage","academics"],"fact":"Founded as King George's Medical College in 1905","figure":{"main":"68.77","sub":"NIRF score · 2025"},"why":"Eighth in the NIRF 2025 order (68.77), Uttar Pradesh's senior government medical university."},
  {"name":"Amrita Vishwa Vidyapeetham","location":"Coimbatore, Tamil Nadu","type":"University / deemed university","known":"The health-sciences arm of Amrita Vishwa Vidyapeetham, known for a very large teaching hospital and strong research output.","tags":["research","academics"],"fact":"Its health-sciences campus runs one of India's largest teaching hospitals","figure":{"main":"68.52","sub":"NIRF score · 2025"},"why":"Ninth in the NIRF 2025 order (68.52), its medical college based at Kochi."},
  {"name":"Kasturba Medical College, Manipal","location":"Manipal, Karnataka","type":"Private medical college","known":"Among India's oldest private medical colleges (established 1953), in the Manipal university town.","tags":["heritage","campus","academics"],"fact":"Established in 1953 — among India's oldest private medical colleges","figure":{"main":"68.05","sub":"NIRF score · 2025"},"why":"Tenth in the NIRF 2025 order (68.05); established in 1953, among India's oldest private medical colleges."},
  {"name":"Saveetha Institute of Medical and Technical Sciences","location":"Chennai, Tamil Nadu","type":"University / deemed university","known":"A Chennai deemed university whose medical college trains at a large campus hospital in Thandalam.","tags":["campus"],"fact":"Chennai deemed university; its medical college trains at its Thandalam campus hospital","figure":{"main":"66.50","sub":"NIRF score · 2025"}},
  {"name":"Dr. D. Y. Patil Vidyapeeth","location":"Pune, Maharashtra","type":"University / deemed university","known":"Part of the Dr. D. Y. Patil deemed university group in Pune, with a large attached teaching hospital.","tags":["campus"],"fact":"Pune deemed university with a large attached teaching hospital","figure":{"main":"65.17","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Rishikesh","location":"Rishikesh, Uttarakhand","type":"Institute of National Importance","known":"One of the newer AIIMS, set in the Himalayan foothills at Rishikesh.","tags":["campus","value"],"fact":"Institute of National Importance","figure":{"main":"65.02","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Bhubaneswar","location":"Khordha, Odisha","type":"Institute of National Importance","known":"Odisha's AIIMS and the state's apex public teaching hospital, at Bhubaneswar.","tags":["value"],"fact":"Institute of National Importance","figure":{"main":"64.31","sub":"NIRF score · 2025"}},
  {"name":"Siksha 'O' Anusandhan","location":"Bhubaneswar, Odisha","type":"Medical institution","known":"Bhubaneswar deemed university whose medical institute and SUM Hospital form one of Odisha's largest teaching facilities.","tags":["campus"],"fact":"Its medical institute and SUM Hospital form one of Odisha's largest teaching facilities","figure":{"main":"63.73","sub":"NIRF score · 2025"}},
  {"name":"Madras Medical College & Government General Hospital, Chennai","location":"Chennai, Tamil Nadu","type":"Government institution","known":"Teaching since 1835 — among the oldest medical schools in India, attached to the Government General Hospital in Chennai.","tags":["heritage","academics","value"],"fact":"Teaching since 1835 — among the oldest medical schools in India","figure":{"main":"63.71","sub":"NIRF score · 2025"}},
  {"name":"Sree Chitra Tirunal Institute for Medical Sciences and Technology, Thiruvananthapuram","location":"Thiruvananthapuram, Kerala","type":"Institute of National Importance","known":"A national institute specialising in cardiac care, neurosciences and medical-technology research.","tags":["research","academics"],"fact":"Institute of National Importance","figure":{"main":"63.36","sub":"NIRF score · 2025"}},
  {"name":"S.R.M. Institute of Science and Technology","location":"Chennai, Tamil Nadu","type":"University / deemed university","known":"Part of the SRM group's large campus near Chennai, with medicine alongside engineering and other faculties.","tags":["campus"],"fact":"Medicine sits within the SRM group's large multi-faculty campus near Chennai","figure":{"main":"63.22","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Jodhpur","location":"Jodhpur, Rajasthan","type":"Institute of National Importance","known":"Western Rajasthan's AIIMS and its main public referral centre.","tags":["value"],"fact":"Institute of National Importance","figure":{"main":"63.18","sub":"NIRF score · 2025"}},
  {"name":"Datta Meghe Institute of Higher Education and Research","location":"Wardha, Maharashtra","type":"Medical institution","known":"A deemed university at Wardha whose teaching hospitals serve the rural Vidarbha region.","tags":["value"],"fact":"Wardha deemed university whose teaching hospitals serve the rural Vidarbha region","figure":{"main":"62.37","sub":"NIRF score · 2025"}},
  {"name":"Sri Ramachandra Institute of Higher Education and Research","location":"Chennai, Tamil Nadu","type":"Medical institution","known":"A Chennai deemed university known for its large multi-speciality teaching hospital at Porur.","tags":["campus"],"fact":"Chennai deemed university known for its large multi-speciality teaching hospital at Porur","figure":{"main":"61.54","sub":"NIRF score · 2025"}},
  {"name":"Vardhman Mahavir Medical College & Safdarjung Hospital","location":"New Delhi, Delhi","type":"Government institution","known":"Delhi training at Safdarjung Hospital, one of India's largest public hospitals.","tags":["value","academics"],"fact":"Trains at Safdarjung Hospital, one of India's largest public hospitals","figure":{"main":"61.50","sub":"NIRF score · 2025"}},
  {"name":"Institute of Post Graduate Medical Education & Research","location":"Kolkata, West Bengal","type":"Government institution","known":"The postgraduate institute attached to SSKM Hospital, West Bengal's apex government teaching hospital.","tags":["academics","value"],"fact":"Attached to SSKM Hospital, West Bengal's apex government teaching hospital","figure":{"main":"61.07","sub":"NIRF score · 2025"}},
  {"name":"Kalinga Institute of Industrial Technology","location":"Bhubaneswar, Odisha","type":"Medical institution","known":"Part of the KIIT deemed university in Bhubaneswar; its KIMS hospital is a major private teaching facility in Odisha.","tags":["campus"],"fact":"Its KIMS hospital is a major private teaching facility in Bhubaneswar","figure":{"main":"61.00","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Bhopal","location":"Bhopal, Madhya Pradesh","type":"Institute of National Importance","known":"Madhya Pradesh's AIIMS, still expanding its super-speciality services.","tags":["value"],"fact":"Institute of National Importance","figure":{"main":"60.15","sub":"NIRF score · 2025"}},
  {"name":"Maulana Azad Medical College","location":"Delhi, Delhi","type":"Government institution","known":"Among Delhi's most sought-after government medical colleges (established 1959), attached to Lok Nayak Hospital.","tags":["academics","value"],"fact":"Established in 1959; attached to Lok Nayak Hospital, Delhi","figure":{"main":"59.47","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Patna","location":"Patna, Bihar","type":"Institute of National Importance","known":"Bihar's AIIMS, at Phulwari Sharif in Patna.","tags":["value"],"fact":"Institute of National Importance","figure":{"main":"59.24","sub":"NIRF score · 2025"}},
  {"name":"Institute of Liver and Biliary Sciences","location":"New Delhi, Delhi","type":"Government institution","known":"A specialist institute devoted to liver and biliary diseases, with its own teaching hospital in Delhi.","tags":["research","academics"],"fact":"Specialist institute devoted only to liver and biliary diseases, in Delhi","figure":{"main":"59.22","sub":"NIRF score · 2025"}},
  {"name":"Aligarh Muslim University","location":"Aligarh, Uttar Pradesh","type":"University / deemed university","known":"Jawaharlal Nehru Medical College is the medical faculty of Aligarh Muslim University.","tags":["academics"],"fact":"Jawaharlal Nehru Medical College is the university's medical faculty","figure":{"main":"58.82","sub":"NIRF score · 2025"}},
  {"name":"St. John's Medical College","location":"Bengaluru, Karnataka","type":"Private medical college","known":"A private medical college established in 1963, known for its service ethos and community-health training.","tags":["heritage"],"fact":"Established in 1963; known for service-oriented and community-health training","figure":{"main":"58.74","sub":"NIRF score · 2025"}},
  {"name":"All India Institute of Medical Sciences Raipur","location":"Raipur, Chhattisgarh","type":"Institute of National Importance","known":"Chhattisgarh's AIIMS and the state's apex public hospital.","tags":["value"],"fact":"Institute of National Importance","figure":{"main":"58.44","sub":"NIRF score · 2025"}},
  {"name":"Lady Hardinge Medical College","location":"New Delhi, Delhi","type":"Government institution","known":"Delhi's women-only undergraduate medical college, established in 1916.","tags":["heritage"],"fact":"Established in 1916; Delhi's women-only undergraduate medical college","figure":{"main":"57.98","sub":"NIRF score · 2025"}},
  {"name":"Maharishi Markandeshwar","location":"Ambala, Haryana","type":"Medical institution","known":"A private deemed university at Mullana, Ambala, with a large campus teaching hospital.","tags":["campus"],"fact":"Private deemed university at Mullana, Ambala, with a large campus teaching hospital","figure":{"main":"56.68","sub":"NIRF score · 2025"}},
  {"name":"Govt. Medical College & Hospital","location":"Chandigarh, Chandigarh","type":"Government institution","known":"Chandigarh's government medical college, established in 1991 in Sector 32.","tags":["value"],"fact":"Established in 1991 in Sector 32, Chandigarh","figure":{"main":"56.67","sub":"NIRF score · 2025"}},
  {"name":"Kasturba Medical College, Mangalore","location":"Mangaluru, Karnataka","type":"Private medical college","known":"The Manipal group's Mangalore college (established 1955), training across the city's teaching hospitals.","tags":["heritage"],"fact":"Established in 1955, the Manipal group's Mangalore college","figure":{"main":"56.45","sub":"NIRF score · 2025"}},
  {"name":"Dayanand Medical College","location":"Ludhiana, Punjab","type":"Private medical college","known":"A well-known private teaching hospital (established 1964) and a major referral centre for Punjab's Malwa region.","tags":["academics"],"fact":"Established in 1964; a major referral centre for Punjab's Malwa region","figure":{"main":"55.65","sub":"NIRF score · 2025"}},
  {"name":"JSS Medical College, Mysore","location":"Mysuru, Karnataka","type":"Medical institution","known":"Part of the JSS Academy campus in Mysuru, with a large attached teaching hospital.","tags":["campus"],"fact":"Part of the JSS Academy campus in Mysuru, with a large attached teaching hospital","figure":{"main":"55.51","sub":"NIRF score · 2025"}},
  {"name":"University College of Medical Sciences","location":"Delhi, Delhi","type":"Government institution","known":"The University of Delhi's medical college at Dilshad Garden, attached to Guru Teg Bahadur Hospital.","tags":["value"],"fact":"University of Delhi's medical college, attached to Guru Teg Bahadur Hospital","figure":{"main":"54.21","sub":"NIRF score · 2025"}},
  {"name":"Sawai Man Singh Medical College","location":"Jaipur, Rajasthan","type":"Government institution","known":"Rajasthan's largest government medical college (established 1947), attached to a group of Jaipur hospitals.","tags":["heritage","value"],"fact":"Established in 1947 — Rajasthan's largest government medical college","figure":{"main":"52.69","sub":"NIRF score · 2025"}},
  {"name":"Jamia Hamdard","location":"New Delhi, Delhi","type":"Medical institution","known":"A Delhi deemed university whose medical institute trains at the HAHC Hospital, alongside strong pharmacy and Unani faculties.","tags":["academics"],"fact":"Delhi deemed university; its medical institute trains at the HAHC Hospital","figure":{"main":"52.57","sub":"NIRF score · 2025"}},
  {"name":"Medical College","location":"Kolkata, West Bengal","type":"Government institution","known":"Established in 1835 and regarded as Asia's first college of Western medicine, on College Street in Kolkata.","tags":["heritage","academics","value"],"fact":"Established in 1835; regarded as Asia's first college of Western medicine","figure":{"main":"52.54","sub":"NIRF score · 2025"}},
  {"name":"Mahatma Gandhi Medical College and Research Institute","location":"Puducherry","type":"Medical institution","known":"A private medical college at Pillaiyarkuppam with a teaching hospital serving rural Puducherry.","tags":[],"fact":"Private medical college at Pillaiyarkuppam serving rural Puducherry","figure":{"main":"52.42","sub":"NIRF score · 2025"}},
  {"name":"PSG Institute of Medical Sciences and Research","location":"Coimbatore, Tamil Nadu","type":"Medical institution","known":"Run by the PSG charitable trust (established 1985), part of Coimbatore's PSG institutions.","tags":["academics"],"fact":"Established in 1985 by the PSG charitable trust, Coimbatore","figure":{"main":"52.41","sub":"NIRF score · 2025"}},
  {"name":"Gujarat Cancer & Research Institute","location":"Ahmedabad, Gujarat","type":"Medical institution","known":"A specialist cancer institute in Ahmedabad providing regional cancer care and training.","tags":["research"],"fact":"Specialist regional cancer institute in Ahmedabad","figure":{"main":"52.15","sub":"NIRF score · 2025"}},
  {"name":"B. J. Medical College","location":"Ahmedabad, Gujarat","type":"Government institution","known":"Gujarat's flagship government medical college (established 1871), attached to Civil Hospital, Ahmedabad.","tags":["heritage","value"],"fact":"Established in 1871; attached to Civil Hospital, Ahmedabad","figure":{"main":"51.84","sub":"NIRF score · 2025"}},
  {"name":"Jawaharlal Nehru Medical College","location":"Belagavi, Karnataka","type":"Medical institution","known":"The KLE Academy's medical college at Belagavi (established 1963), attached to one of North Karnataka's largest charitable hospitals.","tags":["academics"],"fact":"Established in 1963 by the KLE Academy; attached to a large charitable hospital in North Karnataka","figure":{"main":"51.70","sub":"NIRF score · 2025"}},
  {"name":"Christian Medical College, Brown Road, Ludhiana","location":"Ludhiana, Punjab","type":"Private medical college","known":"Punjab's oldest private medical college (established 1953), a Christian minority institution in Ludhiana.","tags":["heritage"],"fact":"Established in 1953 — Punjab's oldest private medical college","figure":{"main":"51.47","sub":"NIRF score · 2025"}},
  {"name":"Osmania Medical College","location":"Hyderabad, Telangana","type":"Government institution","known":"Among India's oldest government medical colleges (established 1926), a teaching base for Hyderabad's government hospitals.","tags":["heritage","value"],"fact":"Established in 1926; a teaching base for Hyderabad's government hospitals","figure":{"main":"51.46","sub":"NIRF score · 2025"}},
  {"name":"Chettinad Academy of Research and Education","location":"Kelambakkam, Tamil Nadu","type":"University / deemed university","known":"A private deemed-university medical college at Kelambakkam, on Chennai's Old Mahabalipuram Road corridor.","tags":["campus"],"fact":"Private deemed-university medical college at Kelambakkam, on Chennai's OMR corridor","figure":{"main":"51.41","sub":"NIRF score · 2025"}},
  {"name":"M. S. Ramaiah Medical College","location":"Bengaluru, Karnataka","type":"Medical institution","known":"Part of the Ramaiah group at Mathikere, Bengaluru, sharing a campus with engineering and other faculties.","tags":["campus"],"fact":"Part of the Ramaiah group at Mathikere, Bengaluru","figure":{"main":"50.91","sub":"NIRF score · 2025"}},
];

const MED_ALLIED = [
  {"name":"Anand Homoeopathic Medical College and Research Institute","location":"Anand, Gujarat","type":"Homoeopathy college","known":"Medical institution in Anand, Gujarat.","tags":[],"fact":"Homoeopathy (BHMS) college at Anand, Gujarat"},
  {"name":"Ananya College of Homoeopathy","location":"Gandhinagar, Gujarat","type":"Homoeopathy college","known":"Medical institution in Gandhinagar, Gujarat.","tags":[],"fact":"Homoeopathy (BHMS) college at Gandhinagar, Gujarat"},
  {"name":"Kashmir Tibbia College, Bandipora","location":"Bandipora, Jammu and Kashmir","type":"Unani college","known":"Medical institution in Bandipora, Jammu and Kashmir.","tags":[],"fact":"Unani (BUMS) college at Bandipora, Jammu and Kashmir"},
  {"name":"Institute of Human Behavior and Allied Sciences","location":"Delhi, Delhi","type":"Government institution","known":"Delhi's specialist institute for mental health, neurology and behavioural sciences at Dilshad Garden.","tags":["research"],"fact":"Delhi's specialist institute for mental health, neurology and behavioural sciences, at Dilshad Garden"},
  {"name":"Jabalpur Institute of Nursing Science and Research, Jabalpur","location":"Jabalpur, Madhya Pradesh","type":"Nursing institute","known":"Medical institution in Jabalpur, Madhya Pradesh.","tags":[],"fact":"Nursing institute at Jabalpur, Madhya Pradesh"},
  {"name":"Dr Sarvepalli Radhakrishnan Rajasthan Ayurved University, Jodhpur","location":"Jodhpur, Rajasthan","type":"Ayurveda university","known":"Medical institution in Jodhpur, Rajasthan.","tags":[],"fact":"Rajasthan's state Ayurveda university, at Jodhpur"},
  {"name":"Baba Mastnath University","location":"Rohtak, Haryana","type":"University / deemed university","known":"Medical institution in Rohtak, Haryana.","tags":[],"fact":"Private university at Asthal Bohar, Rohtak (established 2012); its Shri Baba Mastnath Ayurvedic College runs the BAMS programme in Ayurveda — it does not run an MBBS programme"},
];

const MED_MORE = [
  {"name":"ACSR Government Medical College","location":"Nellore, Andhra Pradesh","type":"Government institution","known":"Medical institution in Nellore, Andhra Pradesh.","tags":[],"fact":"Government medical college at Nellore; MBBS intake 175 a year","figure":{"main":"175","sub":"MBBS seats a year"}},
  {"name":"Andhra Medical College","location":"Visakhapatnam, Andhra Pradesh","type":"Government institution","known":"Andhra Pradesh's oldest medical college, established in 1923.","tags":["heritage","value"],"fact":"Established in 1923 — Andhra Pradesh's oldest medical college","figure":{"main":"250","sub":"MBBS seats a year"}},
  {"name":"GEMS Medical College, Srikakulam","location":"Srikakulam, Andhra Pradesh","type":"Medical institution","known":"Medical institution in Srikakulam, Andhra Pradesh.","tags":[],"fact":"Private medical college (Great Eastern Medical School) at Srikakulam"},
  {"name":"Gauhati Medical College","location":"Guwahati, Assam","type":"Government institution","known":"Assam's premier government medical college (established 1960), the main teaching hospital in Guwahati.","tags":["academics","value"],"fact":"Established in 1960 — Assam's premier government medical college"},
  {"name":"Silchar Medical College","location":"Silchar, Assam","type":"Government institution","known":"Medical institution in Silchar, Assam.","tags":[],"fact":"Government medical college serving Assam's Barak Valley, at Silchar"},
  {"name":"Indira Gandhi Institute of Medical Sciences","location":"Patna, Bihar","type":"Government institution","known":"Bihar's autonomous super-speciality institute, established in 1983 at Sheikhpura, Patna.","tags":["academics"],"fact":"Established in 1983 at Sheikhpura, Patna — Bihar's autonomous super-speciality institute"},
  {"name":"Gopal Narayan Singh University","location":"Sasaram, Bihar","type":"University / deemed university","known":"Medical institution in Sasaram, Bihar.","tags":[],"fact":"Private university at Sasaram; its medical arm is Narayan Medical College & Hospital"},
  {"name":"Dr. Ram Manohar Lohia Hospital (PGIMER)","location":"New Delhi, Delhi","type":"Government institution","known":"The postgraduate institute attached to Dr. Ram Manohar Lohia Hospital, a major central-government hospital in Delhi.","tags":["academics"],"fact":"Postgraduate institute attached to a major central-government hospital in Delhi"},
  {"name":"Goa Medical College Bambolim","location":"Bambolim, Goa","type":"Government institution","known":"One of Asia's oldest medical schools (established 1842) and Goa's main government teaching hospital, at Bambolim.","tags":["heritage","value"],"fact":"Founded in 1842 as a Portuguese-era medical school — among Asia's oldest; Goa's main government teaching hospital","figure":{"main":"200","sub":"MBBS seats a year"}},
  {"name":"AMC MET Medical College","location":"Ahmedabad, Gujarat","type":"Medical institution","known":"Ahmedabad's municipal medical college, attached to L. G. Hospital.","tags":["value"],"fact":"Ahmedabad's municipal medical college, attached to L. G. Hospital"},
  {"name":"ESIC Medical College and Hospital, Faridabad","location":"Faridabad, Haryana","type":"Medical institution","known":"The ESI Corporation's medical college and hospital at Faridabad, serving insured workers and the general public.","tags":["value"],"fact":"The ESI Corporation's medical college and hospital at Faridabad, serving insured workers and the general public"},
  {"name":"B. P. S. Government Medical College for Women","location":"Sonipat, Haryana","type":"Government institution","known":"Haryana's government medical college for women, at Khanpur Kalan in Sonipat district.","tags":["value"],"fact":"Haryana's government medical college for women, at Khanpur Kalan, Sonipat district"},
  {"name":"Maharashi Markandeshwar University, Solan","location":"Solan, Himachal Pradesh","type":"University / deemed university","known":"Medical institution in Solan, Himachal Pradesh.","tags":[],"fact":"Private university at Solan, Himachal Pradesh, with its own medical college and hospital"},
  {"name":"Government Medical College, Jammu","location":"Jammu, Jammu and Kashmir","type":"Government institution","known":"Medical institution in Jammu, Jammu and Kashmir.","tags":[],"fact":"Government medical college for the Jammu region"},
  {"name":"Government Medical College, Srinagar","location":"Srinagar, Jammu and Kashmir","type":"Government institution","known":"Kashmir's oldest government medical college (established 1959), attached to SMHS and its associated hospitals.","tags":["heritage","value"],"fact":"Established in 1959 — Kashmir's oldest government medical college, attached to SMHS Hospital"},
  {"name":"All India Institute of Medical Sciences Deoghar","location":"Deoghar, Jharkhand","type":"Institute of National Importance","known":"Jharkhand's AIIMS, among the newest members of the AIIMS family.","tags":["value"],"fact":"Institute of National Importance"},
  {"name":"Adichunchanagiri Institute of Medical Science","location":"Nagamangala, Karnataka","type":"Medical institution","known":"A private medical college at Bellur, run by the Adichunchanagiri Math's education trust.","tags":[],"fact":"Private medical college at Bellur, run by the Adichunchanagiri Math's education trust"},
  {"name":"BGS Global Institute of Medical Sciences","location":"Bengaluru, Karnataka","type":"Medical institution","known":"Medical institution in Bengaluru, Karnataka.","tags":[],"fact":"Private medical college in Bengaluru"},
  {"name":"BLDE (Deemed to be University) Shri B. M. Patil Medical College, Hospital and Research Centre","location":"Vijayapura, Karnataka","type":"University / deemed university","known":"Medical institution in Vijayapura, Karnataka.","tags":[],"fact":"Deemed-university medical college and research centre at Vijayapura"},
  {"name":"Amala Institute of Medical Sciences, Thrissur","location":"Thrissur, Kerala","type":"Medical institution","known":"A private medical institute at Thrissur run by the Amala trust, established in 1978.","tags":[],"fact":"Established in 1978; private medical institute run by the Amala trust, Thrissur"},
  {"name":"Believers Church Medical College Hospital","location":"Thiruvalla, Kerala","type":"Medical institution","known":"Medical institution in Thiruvalla, Kerala.","tags":[],"fact":"Private medical college hospital at Thiruvalla, Kerala"},
  {"name":"Dr. Moopen's Medical College, Wayanad","location":"Meppadi, Kerala","type":"Medical institution","known":"Medical institution in Meppadi, Kerala.","tags":[],"fact":"Private medical college at Meppadi, in Kerala's Wayanad district"},
  {"name":"LNCT University","location":"Bhopal, Madhya Pradesh","type":"University / deemed university","known":"Medical institution in Bhopal, Madhya Pradesh.","tags":[],"fact":"Private university at Bhopal; its medical arm is LN Medical College"},
  {"name":"All India Institute of Medical Sciences (AIIMS), Nagpur","location":"Nagpur, Maharashtra","type":"Institute of National Importance","known":"Maharashtra's AIIMS, at MIHAN in Nagpur, among the newer AIIMS.","tags":["value"],"fact":"Institute of National Importance"},
  {"name":"Bharati Vidyapeeth (Deemed to be University) Medical College, Pune","location":"Pune, Maharashtra","type":"University / deemed university","known":"Bharati Vidyapeeth's medical college at Dhankawadi, Pune, established in 1989.","tags":[],"fact":"Established in 1989 at Dhankawadi, Pune"},
  {"name":"Regional Institute of Medical Sciences","location":"Imphal, Manipur","type":"Government institution","known":"The North-East's regional postgraduate medical institute (established 1972) at Lamphelpat, Imphal.","tags":["academics"],"fact":"Established in 1972 — the North-East's regional postgraduate medical institute, at Lamphelpat, Imphal"},
  {"name":"SCB Medical College and Hospital","location":"Cuttack, Odisha","type":"Government institution","known":"Odisha's oldest and largest government medical college, established in 1944.","tags":["heritage","value"],"fact":"Established in 1944 — Odisha's oldest and largest government medical college","figure":{"main":"250","sub":"MBBS seats a year"}},
  {"name":"Pondicherry Institute of Medical Sciences","location":"Kalapet, Puducherry","type":"Medical institution","known":"Medical institution in Kalapet, Puducherry.","tags":[],"fact":"Private medical institute at Kalapet, Puducherry"},
  {"name":"Sri Manakula Vinayagar Medical College and Hospital","location":"Puducherry","type":"Medical institution","known":"Medical institution in Puducherry.","tags":[],"fact":"Private medical college and hospital in Puducherry"},
  {"name":"Government Medical College, Amritsar","location":"Amritsar, Punjab","type":"Government institution","known":"A Punjab government medical college (established 1943), attached to Guru Nanak Dev Hospital.","tags":["heritage","value"],"fact":"Established in 1943; attached to Guru Nanak Dev Hospital, Amritsar"},
  {"name":"Adesh University","location":"Bathinda, Punjab","type":"University / deemed university","known":"Medical institution in Bathinda, Punjab.","tags":[],"fact":"Private university at Bathinda; its medical arm is Adesh Institute of Medical Sciences & Research"},
  {"name":"Dr. S. N. Medical College and Hospital","location":"Jodhpur, Rajasthan","type":"Government institution","known":"Western Rajasthan's main government medical college (established 1965), attached to Mahatma Gandhi Hospital, Jodhpur.","tags":["value"],"fact":"Established in 1965; attached to Mahatma Gandhi Hospital, Jodhpur"},
  {"name":"Sikkim Manipal Institute of Medical Sciences (SMIMS)","location":"Gangtok, Sikkim","type":"Medical institution","known":"Sikkim's only medical college, part of Sikkim Manipal University at Tadong, Gangtok.","tags":[],"fact":"Sikkim's only medical college, part of Sikkim Manipal University at Tadong, Gangtok"},
  {"name":"Dhanalakshmi Srinivasan Medical College and Hospital, Perambalur","location":"Perambalur, Tamil Nadu","type":"Medical institution","known":"Medical institution in Perambalur, Tamil Nadu.","tags":[],"fact":"Private medical college and hospital at Perambalur, Tamil Nadu"},
  {"name":"Dr. M. G. R. Educational and Research Institute","location":"Chennai, Tamil Nadu","type":"Medical institution","known":"A Chennai deemed university whose medical college teaches at Velappanchavadi.","tags":[],"fact":"Chennai deemed university; its medical college (ACS) teaches at Velappanchavadi"},
  {"name":"Apollo Institute of Medical Sciences and Research - Hyderabad","location":"Hyderabad, Telangana","type":"Medical institution","known":"The Apollo group's medical college at Jubilee Hills, Hyderabad, linked to Apollo Hospitals.","tags":[],"fact":"The Apollo group's medical college at Jubilee Hills, Hyderabad"},
  {"name":"Chalmeda Ananda Rao Institute of Medical Sciences, Karimnagar","location":"Karimnagar, Telangana","type":"Medical institution","known":"Medical institution in Karimnagar, Telangana.","tags":[],"fact":"Private medical college at Karimnagar, Telangana"},
  {"name":"All India Institute of Medical Sciences, Raebareli","location":"Raebareli, Uttar Pradesh","type":"Institute of National Importance","known":"Uttar Pradesh's second AIIMS, at Munshiganj in Raebareli.","tags":["value"],"fact":"Institute of National Importance"},
  {"name":"Bareilly International University","location":"Bareilly, Uttar Pradesh","type":"University / deemed university","known":"Medical institution in Bareilly, Uttar Pradesh.","tags":[],"fact":"Private university at Bareilly; its medical arm is Rohilkhand Medical College & Hospital"},
  {"name":"Shri Guru Ram Rai University","location":"Dehradun, Uttarakhand","type":"University / deemed university","known":"A private university in Dehradun whose medical institute trains at Patel Nagar.","tags":[],"fact":"Private university in Dehradun; its medical institute trains at Patel Nagar"},
  {"name":"Swami Rama Himalayan University","location":"Dehradun, Uttarakhand","type":"University / deemed university","known":"A private university at Jolly Grant, Dehradun, whose Himalayan Institute hospital is a major Uttarakhand teaching facility.","tags":[],"fact":"Private university at Jolly Grant, Dehradun; its Himalayan Institute hospital is a major Uttarakhand teaching facility"},
  {"name":"ESI Medical College and Hospital, Joka","location":"Kolkata, West Bengal","type":"Medical institution","known":"The ESI Corporation's medical college and postgraduate institute at Joka, Kolkata.","tags":["value"],"fact":"The ESI Corporation's medical college and postgraduate institute at Joka, Kolkata","figure":{"main":"150","sub":"MBBS seats a year"}},
  {"name":"Nil Ratan Sircar Medical College, Kolkata","location":"Kolkata, West Bengal","type":"Government institution","known":"One of Kolkata's historic government medical colleges (established 1948), near Sealdah.","tags":["heritage","value"],"fact":"Established in 1948 — one of Kolkata's historic government medical colleges, near Sealdah","figure":{"main":"250","sub":"MBBS seats a year"}},
];

const GINTL_TOP30 = [
  {"name":"North London Collegiate School","location":"London, United Kingdom","type":"IB + A-level","known":"Girls' day school in Edgware offering both A-level and the IB Diploma; the highest IB average in this list's scope.","tags":[],"fact":"Founded 1850; girls' day school in Edgware offering both A-level and the IB Diploma (IB offered since 2004), with a 30-acre campus.","figure":{"main":"42.9","sub":"IB average · 2025"},"why":"The highest evidenced IB average in the list's scope — 42.9 in 2025, alongside 86.1% A*–A at A-level.","stats":{"campus":"30-acre campus in Edgware"}},
  {"name":"King's College School, Wimbledon","location":"London, United Kingdom","type":"IB + A-level","known":"Boys' school with a mixed sixth form in Wimbledon, publishing an IB average of 42.2 on a cohort of 53.","tags":[],"fact":"Founded 1829 by royal charter as the junior department of King's College London; named IB School of the Year 2025.","figure":{"main":"42.2","sub":"IB average · 2025 · cohort 53"},"why":"42.2 on a published cohort of 53 candidates — the strongest evidenced figure with a disclosed cohort at the very top."},
  {"name":"Godolphin & Latymer School","location":"London, United Kingdom","type":"IB + A-level","known":"Hammersmith girls' school offering A-level and the IB Diploma side by side.","tags":[],"fact":"Founded 1861; Hammersmith girls' school offering A-level and IB Diploma side by side.","figure":{"main":"41.7","sub":"IB average · 2025"},"why":"An IB average of 41.7 in 2025 — third-highest in the list, from a school that also runs a full A-level stream."},
  {"name":"Amman Academy","location":"Amman, Jordan","type":"IB continuum (bilingual)","known":"Jordan's highest-IB-average school across consecutive years, in Khalda, Amman.","tags":[],"fact":"Founded 1991 in Khalda, Amman; an IB World School since 2006 and Jordan's highest-IB-average school across consecutive years.","figure":{"main":"41.6","sub":"IB average · 2025"},"why":"The highest IB average outside the UK in the top 30 — 41.6 in both 2024 and 2025, with 79% of pupils at 40+."},
  {"name":"Ardingly College","location":"Haywards Heath, United Kingdom","type":"IB + A-level","known":"Sussex boarding and day school whose IB average jumped to 40.1 in 2025.","tags":["boarding"],"fact":"Founded 1858; Sussex boarding/day school whose IB average jumped to 40.1 in 2025.","figure":{"main":"40.1","sub":"IB average · 2025"},"why":"An IB average of 40.1 in 2025 — the strongest figure from a traditional boarding school in the top 30."},
  {"name":"Bromsgrove School","location":"Bromsgrove, United Kingdom","type":"IB + A-level","known":"One of England's oldest schools, offering the IB alongside A-level.","tags":["boarding","heritage"],"fact":"Founded 1553; one of England's oldest schools, offering IB alongside A-level.","figure":{"main":"39.8","sub":"IB average · 2025"},"why":"39.8 in 2025 from a large, long-established boarding school — depth of cohort behind the number."},
  {"name":"New PORG Prague","location":"Prague, Czech Republic","type":"IB","known":"Prague bilingual gymnasium recording the highest IB average in the European table for 2026 — on a small cohort of 25.","tags":[],"fact":"Prague bilingual gymnasium; recorded Europe's highest tabled IB average in 2026 (39.5) on a small cohort of 25.","figure":{"main":"39.5","sub":"IB average · 2026 · cohort 25"},"why":"Europe's highest tabled IB average in 2026 (39.5) — placed with its small cohort of 25 printed beside the figure."},
  {"name":"Sevenoaks School","location":"Sevenoaks, United Kingdom","type":"IB only at sixth form","known":"All-IB at sixth form — every sixth-former takes the Diploma, 245 of them in 2025.","tags":["boarding","heritage"],"fact":"Founded 1432; all-IB at sixth form since it phased out A-levels — every sixth-former takes the Diploma, 245 of them in 2025.","figure":{"main":"39.4","sub":"IB average · 2025 · cohort 245"},"why":"39.4 across 245 candidates — the largest cohort at this level in the top 30, so the average carries unusual weight."},
  {"name":"The Abbey School","location":"Reading, United Kingdom","type":"IB + A-level","known":"Reading girls' school with an IB average matching Sevenoaks in 2025.","tags":[],"fact":"Founded 1887; Reading girls' school with an IB average matching Sevenoaks in 2025 (39.4).","figure":{"main":"39.4","sub":"IB average · 2025"},"why":"An IB average of 39.4 in 2025, level with Sevenoaks, from its dual IB/A-level sixth form."},
  {"name":"Wellington College","location":"Crowthorne, United Kingdom","type":"IB + A-level","known":"Founded as a national memorial to the Duke of Wellington; IB and A-level at Crowthorne.","tags":["boarding","heritage"],"fact":"Founded 1859 as a national memorial to the Duke of Wellington; IB + A-level at Crowthorne.","figure":{"main":"39.1","sub":"IB average · 2025"},"why":"39.1 in 2025 from one of England's largest boarding schools, running IB and A-level in parallel."},
  {"name":"The British School of Milan","location":"Milan, Italy","type":"British + IB","known":"Milan's British school (the Sir James Henderson School), with an IB average of 39.1 in 2026.","tags":[],"fact":"Milan's British school (the Sir James Henderson School); IB average 39.1 in 2026 on a cohort of 60.","figure":{"main":"39.1","sub":"IB average · 2026 · cohort 60"}},
  {"name":"Brighton College","location":"Brighton, United Kingdom","type":"British (A-level)","known":"A UK independent college with a large international boarding intake; it offers no IB — its place rests on published A-level outcomes of 85% A*–A in 2025.","tags":["boarding"],"fact":"Founded 1845; Brighton's co-educational independent college — 49% of its 2025 A-level grades were A*.","figure":{"main":"85%","sub":"A-level A*–A · 2025 ◆"}},
  {"name":"Cheltenham Ladies' College","location":"Cheltenham, United Kingdom","type":"IB + A-level","known":"Girls' boarding and day school offering IB and A-level.","tags":["boarding"],"fact":"Founded 1854; girls' boarding/day school offering IB and A-level.","figure":{"main":"38.9","sub":"IB average · 2025"}},
  {"name":"Whitgift School","location":"London, United Kingdom","type":"IB + A-level","known":"Croydon boys' school offering IB and A-level.","tags":[],"fact":"Founded 1596 by Archbishop John Whitgift; Croydon boys' school offering IB and A-level.","figure":{"main":"38.9","sub":"IB average · 2025"}},
  {"name":"King Edward's School, Birmingham","location":"Birmingham, United Kingdom","type":"IB + A-level","known":"Birmingham boys' school teaching the IB Diploma alongside A-level.","tags":[],"fact":"Founded 1552; Birmingham boys' school that teaches the IB Diploma alongside A-level.","figure":{"main":"38.2","sub":"IB average · 2025"}},
  {"name":"ACS Athens","location":"Athens, Greece","type":"IB + American","known":"Athens' American community school, with an IB average of 38.0 in 2026 on a cohort of 80.","tags":[],"fact":"Founded 1945; Athens' American community school, IB average 38.0 in 2026 on a cohort of 80.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 80"}},
  {"name":"St George's British International School, Düsseldorf","location":"Düsseldorf, Germany","type":"British + IB","known":"British-curriculum school in Düsseldorf recording an IB average of 38.0 in 2026.","tags":[],"fact":"British-curriculum school in Düsseldorf recording an IB average of 38.0 in 2026.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 38"}},
  {"name":"Brentwood School","location":"Brentwood, United Kingdom","type":"IB + A-level","known":"Essex day and boarding school offering IB and A-level.","tags":["boarding"],"fact":"Founded 1557; Essex day/boarding school offering IB and A-level.","figure":{"main":"38.0","sub":"IB average · 2025"}},
  {"name":"Fettes College","location":"Edinburgh, United Kingdom","type":"IB + A-level","known":"Edinburgh boarding school offering IB, A-level and GCSE pathways.","tags":["boarding"],"fact":"Founded 1870; Edinburgh boarding school offering IB, A-level and GCSE pathways.","figure":{"main":"37.5","sub":"IB average · 2025"}},
  {"name":"St Louis School","location":"Milan, Italy","type":"British + IB","known":"Milan British/IB school with the largest cohort (118) in the European top band in 2026.","tags":[],"fact":"Milan British/IB school with the largest cohort (118) in the European table's top band in 2026.","figure":{"main":"37.5","sub":"IB average · 2026 · cohort 118"}},
  {"name":"École Jeannine Manuel, Paris","location":"Paris, France","type":"IB + French Baccalauréat","known":"Paris bilingual school offering the IB and the French Baccalauréat.","tags":[],"fact":"Founded 1954; Paris bilingual school offering the IB and the French Baccalauréat.","figure":{"main":"37.3","sub":"IB average · 2026 · cohort 54"}},
  {"name":"Campion School","location":"Athens, Greece","type":"British + IB","known":"British-curriculum school in Pallini, Athens, offering the IB Diploma.","tags":[],"fact":"Founded 1970; British-curriculum school in Pallini, Athens, offering the IB Diploma.","figure":{"main":"37.2","sub":"IB average · 2026 · cohort 52"}},
  {"name":"Haileybury","location":"Hertford, United Kingdom","type":"IB + A-level","known":"Hertfordshire boarding school offering IB and A-level.","tags":["boarding","heritage"],"fact":"Founded 1862; Hertfordshire boarding school offering IB and A-level.","figure":{"main":"37.2","sub":"IB average · 2025"}},
  {"name":"Kristin School","location":"Auckland, New Zealand","type":"IB continuum + NCEA","known":"New Zealand's first IB World School, in Albany, Auckland, with about 1,800 students.","tags":[],"fact":"Founded 1973 by parents in Albany, Auckland; New Zealand's first IB World School (Diploma since 1989), about 1,800 students on a 50-acre campus.","figure":{"main":"37","sub":"IB score · 2025"},"stats":{"students":1800,"campus":"50-acre campus at Albany"}},
  {"name":"American School of Barcelona","location":"Barcelona, Spain","type":"IB + American","known":"Barcelona's American school, with an IB average of 37.0 in 2026 on a cohort of 89.","tags":[],"fact":"Founded 1952; Barcelona's American school, IB average 37.0 in 2026 on a cohort of 89.","figure":{"main":"37.0","sub":"IB average · 2026 · cohort 89"}},
  {"name":"St Catherine's British School","location":"Athens, Greece","type":"British + IB","known":"British school in Kifisia, Athens, with an IB average of 37.0 in 2026.","tags":[],"fact":"British school in Kifisia, Athens, founded 1956; IB average 37.0 in 2026.","figure":{"main":"37.0","sub":"IB average · 2026 · cohort 86"}},
  {"name":"Marymount International School London","location":"London, United Kingdom","type":"IB continuum","known":"Girls' IB continuum school in Kingston upon Thames, part of the international Marymount network.","tags":[],"fact":"Girls' IB continuum school in Kingston upon Thames, part of the international Marymount network.","figure":{"main":"37.0","sub":"IB average · 2025"}},
  {"name":"Aiglon College","location":"Villars-sur-Ollon, Switzerland","type":"IB + IGCSE (boarding)","known":"Alpine boarding school where every pupil in the Class of 2025 passed the IB Diploma.","tags":["boarding"],"fact":"Founded 1949 in Villars; Alpine boarding school where 100% of the Class of 2025 passed the IB Diploma.","figure":{"main":"36.6","sub":"IB average · 2026 · cohort 92"}},
  {"name":"King's College, The British School of Madrid","location":"Madrid, Spain","type":"British + IB/A-level","known":"British-inspected school at Soto de Viñuelas offering A-level or IB.","tags":[],"fact":"Founded 1969; inspected under the British Schools Overseas framework, offering A-level or IB at Soto de Viñuelas.","figure":{"main":"36.5","sub":"IB average · 2026 · cohort 54"}},
  {"name":"International School of Lausanne","location":"Lausanne, Switzerland","type":"IB continuum","known":"IB continuum school at Le Mont-sur-Lausanne; the top-30 cut falls at its 36.2 average.","tags":[],"fact":"Founded 1962; IB continuum school at Le Mont-sur-Lausanne.","figure":{"main":"36.2","sub":"IB average · 2026 · cohort 88"}},
];

const GINTL_T2_EUROPE = [
  {"name":"Institut Le Rosey","location":"Rolle, Switzerland","type":"IB + French Baccalauréat","known":"Boarding school with two campuses — Rolle and a winter campus at Gstaad.","tags":["boarding"],"fact":"Founded 1880; boarding school with two campuses — Rolle (autumn/spring) and Gstaad (winter) — offering IB or French Baccalauréat.","figure":{"main":"36","sub":"IB average · school-reported"}},
  {"name":"The British School of Brussels","location":"Brussels, Belgium","type":"British + IB/A-level","known":"British curriculum school in Tervuren with an IB/A-level sixth form.","tags":[],"fact":"Founded 1969 in Tervuren; British curriculum with IB/A-level sixth form.","figure":{"main":"36.2","sub":"IB average · 2026 · cohort 50"}},
  {"name":"International School of Geneva – La Châtaigneraie","location":"Geneva, Switzerland","type":"IB continuum","known":"One of the three Ecolint campuses, at Founex, with the largest Geneva cohort in this tier.","tags":[],"fact":"One of the three Ecolint campuses; IB continuum with the largest Geneva cohort in this tier (144).","figure":{"main":"36.1","sub":"IB average · 2026 · cohort 144"}},
  {"name":"The English College in Prague","location":"Prague, Czech Republic","type":"British + IB","known":"Prague's English grammar-school-style IB school.","tags":[],"fact":"Founded 1994; Prague's English grammar-school-style IB school.","figure":{"main":"36.1","sub":"IB average · 2026 · cohort 74"}},
  {"name":"International School of Monaco","location":"Monte Carlo, Monaco","type":"IB (bilingual)","known":"Bilingual (English/French) IB school in the Principality.","tags":[],"fact":"Founded 1994; bilingual (English/French) IB school in the Principality.","figure":{"main":"36.1","sub":"IB average · 2026 · cohort 36"}},
  {"name":"Oporto British School","location":"Porto, Portugal","type":"British + IB","known":"The oldest British school on mainland Europe still operating.","tags":[],"fact":"Founded 1894; the oldest British school on mainland Europe still operating (Porto).","figure":{"main":"36.1","sub":"IB average · 2026 · cohort 38"}},
  {"name":"UWC Atlantic College","location":"Llantwit Major, United Kingdom","type":"IB (boarding, 16–19)","known":"The founding UWC college and a co-creator of the IB Diploma.","tags":["boarding"],"fact":"Founded 1962 in Llantwit Major; the founding UWC college and a co-creator of the IB Diploma.","figure":{"main":"36","sub":"IB average · 2026"}},
  {"name":"ISF International School Frankfurt Rhein-Main","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":"Frankfurt school offering IB and AP; IB average 36.0 in 2026.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 69"}},
  {"name":"ISR International School on the Rhine","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":"Neuss-based IB school; IB average 36.0 in 2026 on a cohort of 67.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 67"}},
  {"name":"Frankfurt International School","location":"Oberursel, Germany","type":"IB + American","known":"One of Germany's oldest international schools.","tags":[],"fact":"Founded 1961 in Oberursel; one of Germany's oldest international schools.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 127"}},
  {"name":"American International School Vienna","location":"Vienna, Austria","type":"IB + American","known":"Vienna's American/IB school in Döbling.","tags":[],"fact":"Founded 1959; Vienna's American/IB school in Döbling.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 73"}},
  {"name":"International School of Geneva – Campus des Nations","location":"Geneva, Switzerland","type":"IB continuum","known":"Ecolint's newest Geneva campus, opened 2005.","tags":[],"fact":"Ecolint's newest Geneva campus (opened 2005), IB continuum.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 93"}},
  {"name":"International School of Zug and Luzern","location":"Zug, Switzerland","type":"IB continuum","known":"IB continuum school for the Zug and Luzern cantons.","tags":[],"fact":"Founded 1961; IB continuum school for the Zug/Luzern cantons.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 62"}},
  {"name":"St George's British International School, Rome","location":"Rome, Italy","type":"British + IB","known":"The oldest British international school in Italy, with about 100 nationalities.","tags":[],"fact":"Founded 1958; the oldest British international school in Italy, about 100 nationalities.","figure":{"main":"36.0","sub":"IB average · 2025"}},
  {"name":"St George's British International School, Munich","location":"Munich, Germany","type":"British + IB","known":"Munich campus of the St George's group.","tags":[],"fact":"Munich campus of the St George's group; IB average 36.0 in 2026.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 54"}},
  {"name":"St Julian's School","location":"Carcavelos, Portugal","type":"British + IB","known":"British/IB school serving Lisbon's coast.","tags":[],"fact":"Founded 1932 at Carcavelos; British/IB school serving Lisbon's coast.","figure":{"main":"35.6","sub":"IB average · 2026 · cohort 87"}},
  {"name":"UWC Robert Bosch College","location":"Freiburg, Germany","type":"IB (boarding, 16–19)","known":"Germany's UWC college, in a converted Carthusian monastery.","tags":["boarding"],"fact":"Opened 2014 in Freiburg in a converted Carthusian monastery; Germany's UWC college.","figure":{"main":"35.4","sub":"IB average · 2026 · cohort 97"}},
  {"name":"The British School, Warsaw","location":"Warsaw, Poland","type":"British + IB","known":"Warsaw's British school with an IB Diploma in the senior school.","tags":[],"fact":"Founded 1992; Warsaw's British school, IB Diploma in the senior school.","figure":{"main":"35.4","sub":"IB average · 2026 · cohort 81"}},
  {"name":"International School of Geneva – La Grande Boissière","location":"Geneva, Switzerland","type":"IB + French Baccalauréat","known":"The original International School of Geneva (Ecolint), founded 1924.","tags":[],"fact":"Founded 1924 — the original International School of Geneva (Ecolint), the world's oldest international school in continuous operation.","figure":{"main":"35.3","sub":"IB average · 2026 · cohort 161"}},
  {"name":"International School Basel","location":"Basel, Switzerland","type":"IB continuum","known":"IB continuum school for the Basel tri-border region.","tags":[],"fact":"Founded 1979; IB continuum school for the Basel tri-border region.","figure":{"main":"35.3","sub":"IB average · 2026 · cohort 118"}},
  {"name":"Inter-Community School Zurich","location":"Zurich, Switzerland","type":"IB continuum","known":"Zurich's oldest international school, at Zumikon.","tags":[],"fact":"Founded 1960 in Zumikon; Zurich's oldest international school.","figure":{"main":"35.3","sub":"IB average · 2026 · cohort 69"}},
  {"name":"International School of Amsterdam","location":"Amstelveen, Netherlands","type":"IB continuum","known":"The first school authorised to offer all three IB programmes.","tags":[],"fact":"Founded 1964 in Amstelveen; the first school authorised to offer all three IB programmes.","figure":{"main":"35.0","sub":"IB average · 2026 · cohort 102"}},
  {"name":"Munich International School","location":"Starnberg, Germany","type":"IB continuum","known":"IB continuum school on a lakeside campus at Starnberg.","tags":[],"fact":"Founded 1966; IB continuum school on a lakeside campus at Starnberg.","figure":{"main":"35.0","sub":"IB average · 2026 · cohort 103"}},
  {"name":"Bavarian International School","location":"Haimhausen, Germany","type":"IB continuum","known":"IB continuum school at Haimhausen, north of Munich.","tags":[],"fact":"Founded 1991; IB continuum school at Haimhausen, north of Munich.","figure":{"main":"35.0","sub":"IB average · 2026 · cohort 77"}},
  {"name":"Oslo International School","location":"Oslo, Norway","type":"IB continuum","known":"IB continuum school at Bekkestua, west of Oslo.","tags":[],"fact":"Founded 1963; IB continuum school at Bekkestua, west of Oslo.","figure":{"main":"35.0","sub":"IB average · 2026 · cohort 39"}},
  {"name":"St. John's International School","location":"Waterloo, Belgium","type":"International school","known":"An international school in Waterloo, Belgium, founded in 1964.","tags":[],"fact":"Founded 1964 in Waterloo, Belgium; IB + American curricula.","figure":{"main":"34.5","sub":"IB average · 2026 · cohort 33"}},
  {"name":"Collège du Léman","location":"Versoix, Switzerland","type":"IB + American/French (boarding)","known":"Large boarding and day school offering IB, American and French diplomas.","tags":["boarding"],"fact":"Founded 1960 at Versoix; large boarding/day school offering IB, American and French diplomas.","figure":{"main":"34.4","sub":"IB average · 2026 · cohort 61"}},
  {"name":"TASIS – The American School in Switzerland","location":"Lugano, Switzerland","type":"IB + AP (boarding)","known":"The first American boarding school in Switzerland, at Montagnola.","tags":["boarding"],"fact":"Founded 1956 at Montagnola, Lugano; the first American boarding school in Switzerland.","figure":{"main":"34.2","sub":"IB average · 2026 · cohort 25"}},
  {"name":"Bonn International School","location":"Bonn, Germany","type":"IB continuum","known":"IB continuum school formed from Bonn's predecessor international schools.","tags":[],"fact":"Founded 1997 from predecessor international schools in Bonn; IB continuum.","figure":{"main":"34.0","sub":"IB average · 2026 · cohort 55"}},
  {"name":"International School of Nice","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":"IB continuum school in Nice; IB average 34.0 in the 2026 table.","figure":{"main":"34.0","sub":"IB average · 2026"}},
  {"name":"American School of Madrid","location":"Madrid, Spain","type":"IB + American","known":"American and IB school at Pozuelo de Alarcón.","tags":[],"fact":"Founded 1961 in Pozuelo de Alarcón; American + IB school.","figure":{"main":"33.0","sub":"IB average · 2026"}},
];

const GINTL_T2_MEA = [
  {"name":"St Christopher's School","location":"Manama, Bahrain","type":"British + IB + BTEC","known":"Per the school, the only Gulf school offering A-level, IB Diploma and BTEC together; its IB average was 34 in 2025.","tags":[],"fact":"Founded 1961 in Manama; per the school, the only Gulf school offering A-level, IB Diploma and BTEC together.","figure":{"main":"72%","sub":"A-level A*–A · 2025"}},
  {"name":"American International School of Johannesburg","location":"Johannesburg, South Africa","type":"American + IB","known":"South Africa's first IB World School, with about 770 students from 80+ nationalities.","tags":[],"fact":"Founded 1982; South Africa's first IB World School (authorised 1994), about 770 students from 80+ nationalities.","figure":{"main":"33","sub":"IB average · 2025"}},
];

const GINTL_T2_AMERICAS = [
  {"name":"St Paul's School","location":"São Paulo, Brazil","type":"British + IB","known":"São Paulo's British school — 100% IB pass rate in 2024.","tags":[],"fact":"Founded 1926; São Paulo's British school — 100% IB pass rate in 2024, with 68 of 69 entrants taking the bilingual diploma in 2026.","figure":{"main":"35.4","sub":"IB average · 2024"}},
  {"name":"United Nations International School (UNIS)","location":"New York, United States","type":"IB","known":"Founded by UN parents; one of the pilot schools of the IB.","tags":[],"fact":"Founded 1947 in New York by UN parents; one of the pilot schools of the IB and among the first to award IB diplomas.","figure":{"main":"34","sub":"IB average · 2026"}},
  {"name":"Washington International School","location":"Washington, DC, United States","type":"IB continuum (bilingual)","known":"Bilingual IB continuum school — 73% of its 2026 cohort earned the bilingual diploma.","tags":[],"fact":"Founded 1966 in Washington, DC; bilingual IB continuum school — 73% of its 2026 cohort earned the bilingual diploma.","figure":{"main":"33","sub":"IB average · 2026"}},
];

const GINTL_T3_EUROPE = [
  {"name":"Zurich International School","location":"Zurich, Switzerland","type":"IB + AP","known":"Accredited flagship international school for Zurich, at Kilchberg and Wädenswil.","tags":[],"fact":"Founded 1963 (as the American International School of Zurich); accredited IB + AP school."},
  {"name":"Brillantmont International School","location":"Switzerland","type":"International school","known":"A family-owned day and boarding school in Lausanne, Switzerland, founded in 1882.","tags":[],"fact":"Founded 1882 in Lausanne; family-owned day/boarding school."},
  {"name":"Berlin International School","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":"Berlin's IB continuum school (BIS), based in Dahlem/Steglitz."},
  {"name":"International School Augsburg","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":"Bavarian IB school in Augsburg, authorised for the IB Diploma."},
  {"name":"International School Zurich North","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":"Wallisellen-based international school offering the IB Diploma in Zurich's north."},
  {"name":"Taunton School International","location":"United Kingdom","type":"British (international study centre)","known":"The international study centre of Taunton School in Somerset, England.","tags":[],"fact":"The international study centre of Taunton School, Somerset — a pathway centre, not a through-school."},
  {"name":"International School Aberdeen","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":"Aberdeen international school serving the energy sector, offering IB and American diplomas."},
];

const GINTL_T3_AMERICAS = [
  {"name":"Graded – The American School of São Paulo","location":"São Paulo, Brazil","type":"American + IB + Brazilian","known":"São Paulo's American school — graduates can earn American, Brazilian and IB diplomas.","tags":[],"fact":"Founded 1920; São Paulo's American school — 78% of the Class of 2025 took the IB diploma."},
  {"name":"American School Foundation","location":"Mexico City, Mexico","type":"American + IB","known":"Mexico's oldest American school, offering the IB Diploma.","tags":[],"fact":"Founded 1888; Mexico's oldest American school, offering the IB Diploma."},
  {"name":"Greengates School","location":"Mexico City, Mexico","type":"British + IB","known":"British-curriculum school in Naucalpan offering the IB Diploma.","tags":[],"fact":"Founded 1951; British-curriculum school in Naucalpan offering the IB Diploma."},
  {"name":"Atlanta International School","location":"Atlanta, United States","type":"IB continuum (bilingual)","known":"Full IB continuum with French, German, Spanish and Chinese bilingual tracks.","tags":[],"fact":"Founded 1984; full IB continuum with French/German/Spanish/Chinese bilingual tracks."},
  {"name":"Awty International School","location":"Houston, United States","type":"IB + French Baccalauréat","known":"Houston's bilingual international flagship, offering both the IB Diploma and the French Baccalauréat.","tags":[],"fact":"Founded 1956 in Houston; offers both the IB Diploma and the French Baccalauréat."},
  {"name":"Lycée Français de New York","location":"New York, United States","type":"French Baccalauréat + American","known":"French-network flagship in the US, awarding the French Baccalauréat alongside a US diploma.","tags":[],"fact":"Founded 1935; French-network school awarding the French Baccalauréat alongside a US diploma."},
  {"name":"Nido de Aguilas","location":"Santiago, Chile","type":"American + IB","known":"Chile's flagship American international school, offering the IB Diploma.","tags":[],"fact":"Founded 1934 in Santiago; Chile's flagship American international school, offering the IB Diploma."},
  {"name":"Lincoln School","location":"Buenos Aires, Argentina","type":"American + IB","known":"Argentina's American international school, at La Lucila.","tags":[],"fact":"Founded 1936 in La Lucila; Argentina's American international school, offering the IB Diploma."},
  {"name":"Markham College","location":"Lima, Peru","type":"British + IB","known":"Peru's leading British international school.","tags":[],"fact":"Founded 1946; British-curriculum school in Lima offering the IB Diploma."},
  {"name":"Colegio Nueva Granada","location":"Bogotá, Colombia","type":"American","known":"Colombia's flagship American school (CNG), US-accredited.","tags":[],"fact":"Founded 1938 in Bogotá; Colombia's American school (CNG), US-accredited."},
  {"name":"Toronto French School","location":"Toronto, Canada","type":"French + IB","known":"Canada's flagship bilingual (French/English) IB school.","tags":[],"fact":"Founded 1962; bilingual French/English school offering the IB Diploma in Toronto."},
  {"name":"Upper Canada College","location":"Toronto, Canada","type":"IB continuum (boarding)","known":"Historic Canadian boys' school offering the full IB continuum, with boarding.","tags":["boarding","heritage"],"fact":"Founded 1829 in Toronto; boys' school offering the full IB continuum with boarding."},
  {"name":"Pearson College UWC","location":"Victoria, Canada","type":"IB (boarding, 16–19)","known":"Canada's UWC college; students are selected via national committees.","tags":["boarding"],"fact":"Founded 1974 on Vancouver Island; Canada's UWC college, IB-only for 16–19-year-olds."},
];

const GINTL_T3_MEA = [
  {"name":"Doha College","location":"Doha, Qatar","type":"British (A-level)","known":"Qatar's leading British-curriculum school, inspected under the British Schools Overseas framework.","tags":[],"fact":"Founded 1980 in Doha; Qatar's leading British-curriculum school."},
  {"name":"American School of Doha","location":"Doha, Qatar","type":"American + IB/AP","known":"Qatar's flagship American school, NEASC-accredited.","tags":[],"fact":"Founded 1988; Doha's American school, NEASC-accredited, offering IB/AP courses."},
  {"name":"King's Academy","location":"Madaba, Jordan","type":"American (boarding)","known":"Jordan's flagship boarding school, modelled on US independent boarding.","tags":["boarding"],"fact":"Founded 2007 near Madaba; Jordan's flagship boarding school, opened by royal initiative."},
  {"name":"International School of Kenya","location":"Nairobi, Kenya","type":"IB + American","known":"Kenya's flagship international school, CIS-accredited.","tags":[],"fact":"Founded 1970 in Nairobi; Kenya's flagship international school, jointly sponsored originally by the US and Canadian governments."},
  {"name":"Brookhouse School","location":"Nairobi, Kenya","type":"British (A-level)","known":"British-curriculum flagship in Karen, Nairobi, and a Round Square member.","tags":[],"fact":"Founded 1981 in Karen, Nairobi; British-curriculum school and Round Square member."},
  {"name":"Braeburn Mombasa International School","location":"Kenya","type":"International school","known":"Part of the Braeburn group of international schools in East Africa.","tags":[],"fact":"Part of the Braeburn group of international schools in East Africa."},
  {"name":"International School of Cape Town","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":"Cape Town's Cambridge-curriculum school (Claremont) — the only central-Cape-Town school culminating in Cambridge A-levels."},
  {"name":"Waterford Kamhlaba UWC","location":"Mbabane, Eswatini","type":"IB (boarding)","known":"Southern Africa's UWC college and historic international boarding school.","tags":["boarding"],"fact":"Founded 1963 in Mbabane; Southern Africa's UWC college, opened as a multi-racial school in apartheid-era Swaziland."},
  {"name":"Lincoln Community School","location":"Accra, Ghana","type":"IB continuum (American)","known":"Ghana's flagship IB school.","tags":[],"fact":"Founded 1968; Accra's IB continuum American international school."},
  {"name":"Cairo American College","location":"Cairo, Egypt","type":"American + IB","known":"Egypt's flagship American international school, at Maadi.","tags":[],"fact":"Founded 1945 in Maadi, Cairo; Egypt's flagship American international school."},
];

const GINTL_T3_OCEANIA = [
  {"name":"Diocesan School for Girls","location":"Auckland, New Zealand","type":"IB + NCEA","known":"Dual-pathway NCEA/IB girls' school in Epsom, Auckland.","tags":[],"fact":"Founded 1903 in Epsom, Auckland; dual-pathway NCEA/IB girls' school."},
  {"name":"ACG Parnell College","location":"Auckland, New Zealand","type":"Cambridge (British)","known":"Auckland's Cambridge-pathway flagship.","tags":[],"fact":"Auckland's Cambridge-pathway school (Parnell), part of the ACG/Inspired group."},
  {"name":"German International School Sydney","location":"Sydney, Australia","type":"IB + German (bilingual)","known":"Australia's bilingual German/IB school, at Terrey Hills.","tags":[],"fact":"Bilingual German/English school at Terrey Hills offering the IB Diploma."},
  {"name":"Lycée Condorcet Sydney","location":"Sydney, Australia","type":"French + IB","known":"Sydney's French international school, offering French Baccalauréat and IB pathways.","tags":[],"fact":"Sydney's French international school (Maroubra), offering French Baccalauréat and IB pathways."},
];

const BOARDING_TOP50 = [
  {"name":"Brighton College","location":"Brighton, England","type":"Co-educational day & boarding school","known":"The strongest published A-level results of any school in this list, and named Top School of the Year for A Levels.","tags":["boarding"],"fact":"Named Top School of the Year for A Levels in a national schools guide for 2025 after its record 2024 results.","figure":{"main":"86.4%","sub":"A-level A*/A · 2024"},"why":"The highest published A-level figure of any school in the final 100 — 86.4% A*/A in 2024 — leads the composite."},
  {"name":"Eton College","location":"Eton, England","type":"Boys' boarding school","known":"England's largest boarding school — 1,341 boys, all boarders — with 78.2% of A-level grades at A*/A in 2025.","tags":["boarding","heritage"],"fact":"Founded in 1440 by Henry VI for 70 foundation scholars — the King's Scholars still number 70 today; with about 1,341 boys it is the largest boarding school in England.","figure":{"main":"78.2%","sub":"A-level A*/A · 2025"},"why":"Second on the composite: its results trail Brighton and Wycombe, but its destinations record and its standing as the world's reference point for boarding are unmatched.","stats":{"students":1341,"ratio":"8:1","campus":"1,600-acre campus"}},
  {"name":"Phillips Academy (Andover)","location":"Andover, Massachusetts, United States","type":"Co-educational boarding school","known":"The highest published top-30 university enrolment rate of any US boarding school: 44.4%, with 16.8% to the Ivy League.","tags":["boarding","heritage"],"fact":"Founded in 1778, America's oldest incorporated academy; it is need-blind for all applicants, including international pupils.","figure":{"main":"44.4%","sub":"To top-30 universities ◆"},"why":"First among US schools on published destinations — the highest top-30 university enrolment rate in its comparison set.","stats":{"students":1169}},
  {"name":"Wycombe Abbey","location":"High Wycombe, England","type":"Girls' boarding school","known":"83.3% of A-level grades at A*/A in 2024 from the school's own published results, with a points score in the top national band.","tags":["boarding"],"fact":"The school's 2024 A-level cohort achieved 41.8% of grades at A* alone — the highest A* share among the UK entrants.","figure":{"main":"83.3%","sub":"A-level A*/A · 2024"},"why":"The second-highest published A-level figure in the list, from a predominantly boarding girls' school.","stats":{"students":647}},
  {"name":"Sevenoaks School","location":"Sevenoaks, England","type":"Co-educational day & boarding school","known":"IB-only sixth form: an average of 39.6 in 2024 across a cohort of 221 — the most consistent large-cohort IB record of any UK boarding school here.","tags":["boarding","heritage"],"fact":"Founded in 1432 by William Sevenoke; one of the first UK schools to adopt the IB, and now IB-only in the sixth form.","figure":{"main":"39.6","sub":"IB average · 2024"},"why":"A 39.6 IB average on a cohort of 221 — large-cohort IB results no other UK boarding school here matches."},
  {"name":"Phillips Exeter Academy","location":"Exeter, New Hampshire, United States","type":"Boarding school","known":"Founded in 1781 in Exeter, New Hampshire, one of the oldest and best-known boarding schools in the United States.","tags":["boarding","heritage"],"fact":"","figure":{"main":"10+ to each Ivy + MIT","sub":"Matriculants · 2023–25 ◆"},"why":"Twin peak of US boarding with Andover: every Ivy League university and MIT took 10 or more Exonians across 2023–25.","stats":{"students":1096}},
  {"name":"Winchester College","location":"Winchester, England","type":"Boys' boarding school","known":"An A-level points score of 50.87 and 34 Oxbridge offers in 2024 — the strongest profile among the historic boys' boarding schools.","tags":["boarding","heritage"],"fact":"Founded in 1382 by William of Wykeham — the oldest of the historic boys' boarding schools in this list still in its original foundation line.","figure":{"main":"50.87","sub":"A-level points score · 2024/25"},"why":"The strongest points-score-to-cohort profile among the historic boys' boarding schools, with a school-record year for US college offers.","stats":{"students":738}},
  {"name":"Choate Rosemary Hall","location":"Wallingford, Connecticut, United States","type":"Co-educational boarding school","known":"44.3% of leavers to top-30 universities and 20.1% to the Ivy League — statistically level with Andover on destinations.","tags":["boarding"],"fact":"Formed in 1971 by the merger of two single-sex schools, Choate (1890) and Rosemary Hall; John F. Kennedy is its most famous alumnus.","figure":{"main":"44.3%","sub":"To top-30 universities ◆"},"why":"Level with Andover on published destinations, with the highest Ivy share of the US group after St. Paul's.","stats":{"students":861}},
  {"name":"Groton School","location":"Groton, Massachusetts, United States","type":"Co-educational boarding school","known":"The highest Ivy-plus rate in its comparison group (22.9%); a small school of 380 pupils with a 4:1 pupil–faculty ratio.","tags":["boarding"],"fact":"Founded in 1884 by Endicott Peabody; Franklin D. Roosevelt is an alumnus, and tuition is waived for families earning under $150,000.","figure":{"main":"43.1%","sub":"To top-30 universities ◆"},"why":"43.1% to top-30 universities and the group's highest Ivy-plus rate, from the smallest school in the US top tier.","stats":{"students":380,"ratio":"4:1"}},
  {"name":"Harrow School","location":"Harrow, England","type":"Boys' boarding school","known":"73% of A-level grades at A*/A in the school's own 2025 release; 833 boys, all boarders.","tags":["boarding","heritage"],"fact":"Founded in 1572 under a charter from Elizabeth I; one of only three schools in England to retain a boys-only, boarding-only intake.","figure":{"main":"73%","sub":"A-level A*/A · 2025"},"why":"Published results a step below Winchester's band, but a boarding-only school whose 2024 leavers took places at six of the eight Ivy League universities.","stats":{"students":833}},
  {"name":"Rugby School","location":"Rugby, England","type":"Co-educational boarding school","known":"One of the original Clarendon schools and the birthplace of rugby football; the school does not publish a league-table results figure, so its place rests on destinations and standing.","tags":["boarding","heritage"],"fact":"The game of rugby football was created here in 1823, when William Webb Ellis picked up the ball during a school football match.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"St. Paul's School","location":"Concord, New Hampshire, United States","type":"Boarding school","known":"Founded in 1856 in Concord, New Hampshire, an Episcopal school where every student boards.","tags":["boarding"],"fact":"Every one of its 538 pupils boards — a fully residential school on a 2,000-acre New Hampshire campus.","figure":{"main":"21.4%","sub":"To Ivy League universities ◆"},"stats":{"students":538}},
  {"name":"The Lawrenceville School","location":"Lawrenceville, New Jersey, United States","type":"Boarding school","known":"Founded in 1810 in New Jersey, one of the oldest boarding schools in the United States.","tags":["boarding"],"fact":"Its campus was designed with landscape architect Frederick Law Olmsted; the boys' Circle houses are a National Historic Landmark.","figure":{"main":"41.3%","sub":"To top-30 universities ◆"},"stats":{"students":830}},
  {"name":"Charterhouse","location":"Godalming, England","type":"Co-educational boarding school","known":"School-published sixth-form results of 60% at A*/A-equivalent and 87% at A*–B in 2025, on a 250-acre campus; now fully co-educational.","tags":["boarding","heritage"],"fact":"Founded in 1611 on the site of a Carthusian monastery in London and moved to Godalming in 1872; now fully co-educational.","figure":{"main":"60%","sub":"Sixth-form A*/A equivalent · 2025"},"stats":{"campus":"250-acre campus"}},
  {"name":"Deerfield Academy","location":"Deerfield, Massachusetts, United States","type":"Boarding school","known":"Founded in 1797 in Deerfield, Massachusetts.","tags":["boarding","heritage"],"fact":"Founded in 1797; its 658 pupils include 584 boarders — boarders outnumber day pupils nearly 8 to 1.","figure":{"main":"30+","sub":"At Harvard, Yale & Cornell · 2021–25 ◆"},"stats":{"students":658}},
  {"name":"Radley College","location":"Radley, England","type":"Boys' boarding school","known":"67.0% of A-level grades at A*/A in 2024, derived from the school's own published grade counts; a boarding-only boys' school.","tags":["boarding"],"fact":"Founded in 1847; with Eton and Harrow it retains the boys-only, boarding-only tradition — every pupil boards, seven days a week in term.","figure":{"main":"67.0%","sub":"A-level A*/A · 2024"}},
  {"name":"Dulwich College","location":"London, Southwark","type":"Independent boarding school","known":"A boys' day and boarding school in south London, founded in 1619 by the actor Edward Alleyn.","tags":["boarding","heritage"],"fact":"Founded in 1619 by the actor Edward Alleyn; its 2024 A-level cohort was one of London's largest (246 pupils).","figure":{"main":"64.6%","sub":"A-level A*/A · 2024"}},
  {"name":"The Hotchkiss School","location":"Lakeville, Connecticut, United States","type":"Boarding school","known":"Founded in 1891 in Lakeville, Connecticut.","tags":["boarding"],"fact":"95% of its 635 pupils board — the highest boarding share of any large US school in this list after St. Paul's.","figure":{"main":"95%","sub":"Of pupils board ◆"},"stats":{"students":635}},
  {"name":"Abingdon School","location":"Abingdon, Oxfordshire","type":"Independent boarding school","known":"Boarding school in Abingdon, Oxfordshire for ages 4–19, co-educational.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school","figure":{"main":"49.02","sub":"A-level points score · 2024/25"},"stats":{"students":1071}},
  {"name":"The Taft School","location":"Watertown, Connecticut, United States","type":"Co-educational boarding school","known":"Yale, Brown and Cornell each took 18 Taft pupils across 2019–23; 592 pupils, 495 of them boarders.","tags":["boarding"],"fact":"Founded in 1890 by Horace Dutton Taft, brother of President William Howard Taft; its motto — not to be served but to serve — still structures its service programme.","figure":{"main":"18","sub":"Matriculants each to Yale, Brown & Cornell · 2019–23 ◆"},"stats":{"students":592}},
  {"name":"Marlborough College","location":"Marlborough, England","type":"Co-educational boarding school","known":"51% of A-level grades at A*/A in 2025; one of England's largest co-educational boarding schools.","tags":["boarding"],"fact":"One of the first of the great boarding schools to become fully co-educational (girls admitted from 1968 in the sixth form; fully co-ed 1989).","figure":{"main":"51%","sub":"A-level A*/A · 2025"}},
  {"name":"Miss Porter's School","location":"Farmington, Connecticut, United States","type":"Boarding school","known":"A girls' boarding school in Farmington, Connecticut, founded in 1843.","tags":["boarding"],"fact":"Founded in 1843 by Sarah Porter in Farmington, Connecticut — one of America's oldest girls' boarding schools.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Institut Le Rosey","location":"Rolle, Switzerland","type":"Co-educational boarding school","known":"The world's most famous Swiss boarding school: 450 pupils from 75+ countries, all boarding, across campuses at Rolle and Gstaad.","tags":["boarding"],"fact":"The school moves campus each winter: autumn and spring at Rolle on Lake Geneva, January to March at its winter campus in Gstaad; no single nationality may exceed 10% of its 450 pupils.","figure":{"main":"◆","sub":"Composite placing"},"stats":{"students":450,"campus":"28-hectare lakeside campus at Rolle, plus a winter campus in Gstaad"}},
  {"name":"Ridley College","location":"St. Catharines, Ontario, Canada","type":"Boarding school","known":"Co-educational day and boarding school in St. Catharines, Ontario, founded in 1889; boarding from Grade 6 to Grade 12, and an IB continuum school.","tags":["boarding"],"fact":"Founded in 1889 in St. Catharines, Ontario; boarding runs from Grade 6 to Grade 12 within an IB continuum.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Fettes College","location":"Edinburgh, Scotland","type":"Co-educational boarding school","known":"Scotland's leading boarding school on published evidence: an IB average of 38 in 2024, and the only Scottish school offering both A-level and IB.","tags":["boarding"],"fact":"Founded in 1870 from the bequest of Sir William Fettes; it is the only school in Scotland offering both A-level and IB pathways.","figure":{"main":"38","sub":"IB average · 2024"},"stats":{"campus":"Campus of about 100 acres"}},
  {"name":"Gordonstoun","location":"Elgin, Scotland","type":"Co-educational boarding school","known":"The founder school of the Kurt Hahn movement, on the Moray coast; placed on standing and destinations, as it publishes no comparable results aggregate.","tags":["boarding","heritage"],"fact":"Founded in 1934 by Kurt Hahn, who also founded Outward Bound and co-founded the Duke of Edinburgh's Award; the school still puts every pupil through seamanship and mountain rescue service.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Aiglon College","location":"Chesières-Villars, Switzerland","type":"Co-educational boarding school","known":"An IB average of 36.6 in 2025; an Alpine boarding school of some 480 pupils founded on Kurt Hahn's principles.","tags":["boarding"],"fact":"Founded in 1949 by John Corlette, a former Gordonstoun master, on Kurt Hahn's principles of balanced mind, body and spirit; every pupil completes Alpine expeditions.","figure":{"main":"36.6","sub":"IB average · 2025"},"stats":{"students":488,"ratio":"4:1"}},
  {"name":"Branksome Hall","location":"Toronto, Ontario, Canada","type":"Boarding school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":"Founded in 1903 in Toronto; an IB World School with boarding in the senior grades.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Abbey College Cambridge","location":"Cambridgeshire","type":"Sixth-form college with boarding accommodation","known":"Boarding school in Cambridgeshire for ages 12–21, co-educational.","tags":["boarding"],"fact":"Ages 12–21; Mixed; Boarding school"},
  {"name":"Badminton School","location":"Bristol, Bristol, City of","type":"Independent boarding school","known":"A girls' day and boarding school in Bristol, founded in 1858.","tags":["boarding"],"fact":"Ages 3–19; Girls; Boarding school","figure":{"main":"86%+","sub":"A-level grades at A*–B"}},
  {"name":"Ampleforth College","location":"York, North Yorkshire","type":"Independent boarding school","known":"A Catholic boarding school in North Yorkshire, long associated with the Benedictine community at Ampleforth Abbey.","tags":["boarding"],"fact":"Ages 11–19; Mixed; Boarding school","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Barnard Castle School","location":"Barnard Castle, County Durham","type":"Independent boarding school","known":"A day and boarding school in County Durham, founded in 1883.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Durham Cathedral Schools Foundation","location":"County Durham","type":"Independent boarding school","known":"Boarding school in County Durham for ages 3–18, co-educational.","tags":["boarding"],"fact":"Ages 3–18; Mixed; Boarding school","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia, Canada","type":"Boarding school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":["boarding"],"fact":"Founded in 1916 on Vancouver Island, British Columbia.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"St. Michaels University School","location":"Victoria, British Columbia, Canada","type":"Boarding school","known":"Boarding school in Victoria, British Columbia, Canada.","tags":["boarding"],"fact":"Formed in 1971 by the merger of University School (1906) and St. Michael's School (1910) in Victoria, BC.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"TASIS American School in Switzerland","location":"Montagnola, , Switzerland","type":"Boarding school","known":"An American day and boarding school at Montagnola near Lugano, founded in 1956.","tags":["boarding"],"fact":"Founded in 1956 by M. Crist Fleming — the first American boarding school established in Europe.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"DLD College","location":"Lambeth","type":"Independent boarding school","known":"Boarding school in Lambeth for ages 13–21, co-educational.","tags":["boarding"],"fact":"Ages 13–21; Mixed; Boarding school"},
  {"name":"Cushing Academy","location":"Ashburnham, Massachusetts, United States","type":"Boarding school","known":"Founded in 1865 in Ashburnham, Massachusetts.","tags":["boarding"],"fact":"Founded in 1865 in Ashburnham, Massachusetts.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Asheville School","location":"Asheville, North Carolina, United States","type":"Boarding school","known":"Founded in 1900 in Asheville, North Carolina.","tags":["boarding"],"fact":"Founded in 1900 in Asheville, North Carolina.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Cheshire Academy","location":"Cheshire, Connecticut, United States","type":"Boarding school","known":"Founded in 1794 in Cheshire, Connecticut, one of the oldest boarding schools in the United States.","tags":["boarding","heritage"],"fact":"Founded in 1794 — one of the oldest boarding schools in the United States.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"The Webb Schools (CA)","location":"Claremont, California, United States","type":"Boarding school","known":"Day and boarding schools in Claremont, California, founded in 1922.","tags":["boarding"],"fact":"Founded in 1922 in Claremont, California.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Holderness School","location":"Holderness, New Hampshire, United States","type":"Boarding school","known":"Founded in 1879 near Plymouth, New Hampshire, an Episcopal boarding school.","tags":["boarding"],"fact":"Founded in 1879 near Plymouth, New Hampshire; an Episcopal boarding school.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Kimball Union Academy","location":"Meriden, New Hampshire, United States","type":"Boarding school","known":"Founded in 1813 in Meriden, New Hampshire.","tags":["boarding"],"fact":"Founded in 1813 in Meriden, New Hampshire.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Tabor Academy","location":"Marion, Massachusetts, United States","type":"Boarding school","known":"A boarding school on the Massachusetts coast at Marion, founded in 1876, known as the School by the Sea.","tags":["boarding"],"fact":"Founded in 1876 at Marion, Massachusetts, known as 'the School by the Sea'.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Lake Forest Academy","location":"Lake Forest, Illinois, United States","type":"Boarding school","known":"Founded in 1857 in Lake Forest, Illinois.","tags":["boarding"],"fact":"Founded in 1857 in Lake Forest, Illinois.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Mercersburg Academy","location":"Mercersburg, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in Mercersburg, Pennsylvania, United States.","tags":["boarding"],"fact":"Founded in 1893 in Mercersburg, Pennsylvania.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"The Peddie School","location":"Hightstown, New Jersey, United States","type":"Boarding school","known":"Boarding school in Hightstown, New Jersey, United States.","tags":["boarding"],"fact":"Founded in 1864 in Hightstown, New Jersey.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Foxcroft School","location":"Middleburg, Virginia, United States","type":"Boarding school","known":"A girls' boarding school in Middleburg, Virginia, founded in 1914.","tags":["boarding"],"fact":"Founded in 1914 in Middleburg, Virginia.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"St. George's School (RI)","location":"Newport, Rhode Island, United States","type":"Boarding school","known":"An Episcopal boarding school in Middletown, Rhode Island, founded in 1896.","tags":["boarding"],"fact":"Founded in 1896 in Middletown, Rhode Island.","figure":{"main":"◆","sub":"Composite placing"}},
  {"name":"Millbrook School","location":"Millbrook, New York, United States","type":"Boarding school","known":"A boarding school in Millbrook, New York, founded in 1931.","tags":["boarding"],"fact":"Founded in 1931 in Millbrook, New York; it operates Trevor Zoo, one of the few zoos run by a US secondary school.","figure":{"main":"◆","sub":"Composite placing"}},
];

const BOARDING_UK_B1 = [
  {"name":"Ackworth School","location":"West Yorkshire, Wakefield","type":"Independent boarding school","known":"A Quaker day and boarding school in West Yorkshire, founded in 1779.","tags":["boarding","heritage"],"fact":"Ages 2–19; Mixed; Boarding school","figure":{"main":"Tier B1","sub":"United Kingdom"}},
  {"name":"ACS Cobham International School","location":"Cobham, Surrey","type":"Independent boarding school","known":"Part of the ACS International Schools group.","tags":["boarding"],"fact":"Ages 2–18; Mixed; Boarding school","figure":{"main":"Tier B1","sub":"United Kingdom"}},
  {"name":"Aldenham School","location":"Elstree, Hertfordshire","type":"Independent boarding school","known":"A day and boarding school in Hertfordshire, founded in 1597.","tags":["boarding","heritage"],"fact":"Ages 3–19; Mixed; Boarding school","figure":{"main":"Tier B1","sub":"United Kingdom"}},
  {"name":"Longridge Towers School","location":"Berwick-upon-Tweed, Northumberland","type":"Independent boarding school","known":"Boarding school in Berwick-upon-Tweed, Northumberland for ages 3–19, co-educational.","tags":["boarding"],"fact":"Ages 3–19; Mixed; Boarding school","figure":{"main":"Tier B1","sub":"United Kingdom"}},
];

const BOARDING_UK_B2 = [
  {"name":"Abbey College in Malvern","location":"Malvern, Worcestershire","type":"Independent boarding school","known":"Boarding school in Malvern, Worcestershire for ages 14–19, co-educational.","tags":["boarding"],"fact":"Ages 14–19; Mixed; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Abbey College Manchester","location":"Manchester","type":"Independent boarding school","known":"Boarding school in Manchester for ages 14–23, co-educational.","tags":["boarding"],"fact":"Ages 14–23; Mixed; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Abrar Academy","location":"Preston, Lancashire","type":"Independent boarding school","known":"Boarding school in Preston, Lancashire for ages 11–21, for boys.","tags":["boarding"],"fact":"Ages 11–21; Boys; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Adcote School for Girls","location":"Shrewsbury, Shropshire","type":"Independent boarding school","known":"Boarding school in Shrewsbury, Shropshire for ages 4–18, for girls.","tags":["boarding"],"fact":"Ages 4–18; Girls; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Al Jamiah Al Islamiyyah","location":"Bolton","type":"Independent boarding school","known":"Boarding school in Bolton for ages 11–25, for boys.","tags":["boarding"],"fact":"Ages 11–25; Boys; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Bath Academy","location":"Bath, Bath and North East Somerset","type":"Independent boarding school","known":"Boarding school in Bath, Bath and North East Somerset for ages 14–19, co-educational.","tags":["boarding"],"fact":"Ages 14–19; Mixed; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"Bredon School","location":"Tewkesbury, Worcestershire","type":"Independent boarding school","known":"Boarding school in Tewkesbury, Worcestershire for ages 7–21, co-educational.","tags":["boarding"],"fact":"Ages 7–21; Mixed; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
  {"name":"David Game College","location":"City of London","type":"Independent boarding school","known":"Boarding school in City of London for ages 13–22, co-educational.","tags":["boarding"],"fact":"Ages 13–22; Mixed; Boarding school","figure":{"main":"Tier B2","sub":"United Kingdom"}},
];

const BOARDING_US_B1 = [
  {"name":"Canterbury School","location":"New Milford, Connecticut, United States","type":"Boarding school","known":"A Catholic boarding school in New Milford, Connecticut, founded in 1915.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Colorado Rocky Mountain School","location":"Carbondale, Colorado, United States","type":"Boarding school","known":"A boarding school in Carbondale, Colorado, founded in 1953, known for outdoor and work programmes.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"George School","location":"Newtown, Pennsylvania, United States","type":"Boarding school","known":"A Quaker day and boarding school in Newtown, Pennsylvania, founded in 1893.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Hebron Academy","location":"Hebron, Maine, United States","type":"Boarding school","known":"Founded in 1804 in Hebron, Maine.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Indian Springs School","location":"Indian Springs, Alabama, United States","type":"Boarding school","known":"A day and boarding school near Birmingham, Alabama, founded in 1952.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Interlochen Arts Academy","location":"Interlochen, Michigan, United States","type":"Boarding school","known":"A boarding arts school in Michigan, part of the Interlochen Center for the Arts.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Kamehameha Schools","location":"Honolulu, Hawaii, United States","type":"Boarding school","known":"A private school system in Hawai'i serving Native Hawaiian students, founded in 1887 under the will of Bernice Pauahi Bishop.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Santa Catalina School","location":"Monterey, California, United States","type":"Boarding school","known":"A Catholic girls' boarding school in Monterey, California, founded in 1950.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"The Webb School (TN)","location":"Bell Buckle, Tennessee, United States","type":"Boarding school","known":"A day and boarding school in Bell Buckle, Tennessee, founded in 1870.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Walnut Hill School For The Arts","location":"Natick, Massachusetts, United States","type":"Boarding school","known":"An arts boarding school in Natick, Massachusetts, affiliated with the New England Conservatory.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Westover School","location":"Middlebury, Connecticut, United States","type":"Boarding school","known":"A girls' boarding school in Middlebury, Connecticut, founded in 1909.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Idyllwild Arts Academy","location":"Idyllwild, California, United States","type":"Boarding school","known":"A boarding arts high school in the San Jacinto Mountains of California.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"Hawai'i Preparatory Academy","location":"Kamuela, Hawaii, United States","type":"Boarding school","known":"A day and boarding school on Hawai'i Island, founded in 1949.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
  {"name":"The Pennington School","location":"Pennington, New Jersey, United States","type":"Boarding school","known":"A day and boarding school in Pennington, New Jersey, founded in 1838.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"United States"}},
];

const BOARDING_US_B2 = [
  {"name":"Besant Hill School","location":"Ojai, California, United States","type":"Boarding school","known":"A boarding school in Ojai, California, founded in 1927.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Darrow School","location":"New Lebanon, New York, United States","type":"Boarding school","known":"A boarding school in New Lebanon, New York, on the historic Mount Lebanon Shaker village site.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Fork Union Military Academy","location":"Fork Union, Virginia, United States","type":"Boarding school","known":"A military boarding school for boys in Fork Union, Virginia, founded in 1898.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Foxcroft Academy","location":"Dover-Foxcroft, Maine, United States","type":"Boarding school","known":"Boarding school in Dover-Foxcroft, Maine, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Grand River Academy","location":"Austinburg, Ohio, United States","type":"Boarding school","known":"A boys' boarding school in Austinburg, Ohio, founded in 1831.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Hyde School (ME)","location":"Bath, Maine, United States","type":"Boarding school","known":"Boarding school in Bath, Maine, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"La Lumiere School","location":"La Porte, Indiana, United States","type":"Boarding school","known":"Boarding school in La Porte, Indiana, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Riverside Preparatory Academy","location":"Gainesville, Georgia, United States","type":"Boarding school","known":"A military boarding school for boys in Gainesville, Georgia.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Ross School","location":"East Hampton, New York, United States","type":"Boarding school","known":"Boarding school in East Hampton, New York, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Shady Side Academy","location":"Pittsburgh, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in Pittsburgh, Pennsylvania, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Solebury School","location":"New Hope, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in New Hope, Pennsylvania, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"St. John's Northwestern Academy","location":"Delafield, Wisconsin, United States","type":"Boarding school","known":"A military boarding school in Delafield, Wisconsin, founded in 1884.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"St. Mary's School (OR)","location":"Medford, Oregon, United States","type":"Boarding school","known":"Boarding school in Medford, Oregon, United States.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"St. Thomas Choir School","location":"New York, New York, United States","type":"Boarding school","known":"A boarding choir school in New York City for boys in grades 3 to 8, attached to Saint Thomas Church Fifth Avenue.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"The Storm King School","location":"Cornwall-on-Hudson, New York, United States","type":"Boarding school","known":"A boarding school in Cornwall-on-Hudson, New York, founded in 1867.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Trinity-Pawling School","location":"Pawling, New York, United States","type":"Boarding school","known":"A boys' boarding school in Pawling, New York, founded in 1907.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
  {"name":"Wasatch Academy","location":"Mount Pleasant, Utah, United States","type":"Boarding school","known":"A boarding school in Mount Pleasant, Utah, founded in 1875.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"United States"}},
];

const BOARDING_CA_B1 = [
  {"name":"Balmoral Hall School","location":"Winnipeg, Manitoba, Canada","type":"Boarding school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"Canada"}},
  {"name":"Rosseau Lake College","location":"Rosseau, Ontario, Canada","type":"Boarding school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"Canada"}},
  {"name":"The Bishop Strachan School","location":"Toronto, Ontario, Canada","type":"Boarding school","known":"A girls' school in Toronto founded in 1867; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":"","figure":{"main":"Tier B1","sub":"Canada"}},
];

const BOARDING_OTHER_B2 = [
  {"name":"Canadian Academy","location":"Kobe, Hyogo, Japan","type":"Boarding school","known":"Pre-K to Grade 12 day and boarding school on Rokko Island, Kobe, founded in 1913; boarding is small-scale, in Gloucester House, for high-school grades.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"Japan"}},
  {"name":"Hokkaido International School","location":"Sapporo, Hokkaido, Japan","type":"Boarding school","known":"Private co-educational day and boarding school in Sapporo; the dormitory takes about 40 students, with boarding for the secondary grades.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"Japan"}},
  {"name":"Raffles American School","location":"Iskandar Puteri, Johor, Malaysia","type":"Boarding school","known":"Boarding school in Iskandar Puteri, Johor, Malaysia.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"Malaysia"}},
  {"name":"Alzar School Coyhaique","location":"Coyhaique, Patagonia, Chile","type":"Boarding school","known":"Boarding school in Coyhaique, Patagonia, Chile.","tags":["boarding"],"fact":"","figure":{"main":"Tier B2","sub":"Chile"}},
];

const GPRIV_UK = [
  {"name":"St Paul's School","location":"London, England","type":"Boys' day & boarding school","known":"Boys' school at Barnes, first in the published composite of 2025 results.","tags":["boarding"],"fact":"Placed No. 1 independent school nationally in the 2026 national schools guide; 97.6% of its GCSE grades were at 9–7.","figure":{"main":"92.1%","sub":"A-level A*/A · 2025"},"why":"First in the published composite and named the No. 1 independent school nationally in the 2026 schools guide."},
  {"name":"St Paul's Girls' School","location":"London, England","type":"Girls' day school","known":"Girls' day school in Hammersmith with the table's highest GCSE rate.","tags":[],"fact":"Highest GCSE 9–7 rate in the published table — 99.5%.","figure":{"main":"88.7%","sub":"A-level A*/A · 2025"},"why":"Second on the composite, with the highest GCSE 9–7 rate in the entire table (99.5%)."},
  {"name":"North London Collegiate School","location":"London, England","type":"Girls' day school","known":"Girls' day school in Edgware, third on the published composite.","tags":[],"fact":"99.2% of GCSE grades at 9–7 in 2025, second only to St Paul's Girls'.","figure":{"main":"87.8%","sub":"A-level A*/A · 2025"},"why":"Third on the composite; 99.2% of GCSE grades at 9–7, second only to St Paul's Girls'."},
  {"name":"King's College School, Wimbledon","location":"London, England","type":"Boys' day school, mixed sixth form","known":"Wimbledon boys' school with a mixed sixth form.","tags":[],"fact":"98.2% of GCSE grades at 9–7 in 2025.","figure":{"main":"88.2%","sub":"A-level A*/A · 2025"},"why":"A higher A-level rate than the school above it; the composite places it fourth on the GCSE gap."},
  {"name":"Westminster School","location":"London, England","type":"Boys' day & boarding school, mixed sixth form","known":"Westminster boys' school beside the Abbey, with the largest top-five A-level cohort.","tags":["boarding","heritage"],"fact":"196 A-level candidates in 2025 — the largest cohort among the table's top five.","figure":{"main":"88.1%","sub":"A-level A*/A · 2025"},"why":"Fifth on the composite, with 196 A-level candidates in 2025 — the largest cohort among the top five."},
  {"name":"Brighton College","location":"Brighton, England","type":"Co-educational day & boarding school","known":"Brighton's co-educational college, named Boarding School of the Year 2025.","tags":["boarding"],"fact":"Named UK Boarding School of the Year 2025 and Top School of the Year for A-levels 2025 in the national schools guide.","figure":{"main":"85.7%","sub":"A-level A*/A · 2025"},"why":"Sixth on the composite; named UK Boarding School of the Year 2025 in the national schools guide."},
  {"name":"Godolphin and Latymer School","location":"London, England","type":"Girls' day school","known":"Hammersmith girls' school offering A-level and IB.","tags":[],"fact":"96.9% of GCSE grades at 9–7 in 2025.","figure":{"main":"85.2%","sub":"A-level A*/A · 2025"},"why":"Seventh on the composite on a 96.9% GCSE rate."},
  {"name":"Guildford High School","location":"Guildford, England","type":"Girls' day school","known":"Guildford girls' school, eighth on the composite.","tags":[],"fact":"96.7% of GCSE grades at 9–7 in 2025.","figure":{"main":"85.3%","sub":"A-level A*/A · 2025"},"why":"An A-level rate marginally above the school above it; the composite places it eighth on the GCSE gap (96.7%)."},
  {"name":"Latymer Upper School","location":"London, England","type":"Co-educational day school","known":"Co-educational day school in Hammersmith.","tags":[],"fact":"96.5% of GCSE grades at 9–7 in 2025.","figure":{"main":"81.4%","sub":"A-level A*/A · 2025"},"why":"Ninth on the composite, with 96.5% of GCSE grades at 9–7."},
  {"name":"Alleyn's School","location":"London, England","type":"Co-educational day school","known":"Co-educational day school in Dulwich with one of the largest top-tier A-level cohorts.","tags":[],"fact":"181 A-level candidates in 2025 — one of the largest cohorts in the table's top tier.","figure":{"main":"81.6%","sub":"A-level A*/A · 2025"},"why":"Tenth on the composite; 181 A-level candidates in 2025 — one of the largest cohorts in the top tier."},
  {"name":"Sevenoaks School","location":"Sevenoaks, England","type":"IB Diploma school","known":"An IB Diploma school — it offers no A-levels; its place uses its published IB average.","tags":["boarding"],"fact":"An IB Diploma school — it offers no A-levels; its IB average was 39.4 in 2025 on a cohort of 245.","figure":{"main":"39.4","sub":"IB average · 2025"}},
  {"name":"Cardiff Sixth Form College","location":"Cardiff, Wales","type":"Co-educational sixth-form college (boarding)","known":"Sixth-form college posting the table's highest A-level rate; its GCSE figure is not comparable (sixth-form-only intake).","tags":["boarding"],"fact":"Highest A-level A*/A rate in the entire published table — 94.1% from 122 candidates.","figure":{"main":"94.1%","sub":"A-level A*/A · 2025"}},
  {"name":"Highgate School","location":"London, England","type":"Co-educational day school","known":"Co-educational day school in Highgate with a large A-level cohort.","tags":[],"fact":"192 A-level candidates in 2025 at about 79% A*/A.","figure":{"main":"80.0%","sub":"A-level A*/A · 2025"}},
  {"name":"City of London School for Girls","location":"London, England","type":"Girls' day school","known":"Girls' day school in the Barbican.","tags":[],"fact":"About 80% of A-level grades at A*/A in 2025 in both published compilations.","figure":{"main":"80.2%","sub":"A-level A*/A · 2025"}},
  {"name":"King Edward VI High School for Girls","location":"Birmingham, England","type":"Girls' day school","known":"Birmingham girls' school with the strongest GCSE figure outside London in the table.","tags":[],"fact":"96.6% of GCSE grades at 9–7 in 2025 — the strongest GCSE figure outside London in the table.","figure":{"main":"79.2%","sub":"A-level A*/A · 2025"}},
  {"name":"Magdalen College School","location":"Oxford, England","type":"Boys' day school, mixed sixth form","known":"Oxford boys' school with a mixed sixth form.","tags":[],"fact":"About 79–81% of A-level grades at A*/A in 2025 across the published compilations.","figure":{"main":"80.7%","sub":"A-level A*/A · 2025"}},
  {"name":"Queen Ethelburga's College","location":"York, England","type":"Co-educational boarding school","known":"Boarding college near York posting a top-12 A-level rate from a small, sixth-form-led cohort.","tags":["boarding"],"fact":"83.0% A*/A in the published table, from a small, sixth-form-led cohort — a different model from the all-through schools around it.","figure":{"main":"83.0%","sub":"A-level A*/A · 2025"}},
  {"name":"South Hampstead High School GDST","location":"London, England","type":"Girls' day school","known":"GDST girls' school in South Hampstead.","tags":[],"fact":"About 79% of A-level grades at A*/A in 2025, from 95 candidates.","figure":{"main":"79.8%","sub":"A-level A*/A · 2025"}},
  {"name":"Eton College","location":"Eton, England","type":"Boys' boarding school","known":"The largest boarding school in England, placed here on its published 2025 results.","tags":["boarding","heritage"],"fact":"Founded in 1440 by Henry VI; the largest boarding school in England.","figure":{"main":"78.2%","sub":"A-level A*/A · 2025"}},
  {"name":"Wycombe Abbey","location":"High Wycombe, England","type":"Girls' boarding school","known":"Girls' boarding school with the strongest GCSE figure of any boarding school in the table.","tags":["boarding"],"fact":"96.7% of GCSE grades at 9–7 in 2025 — the strongest GCSE figure of any boarding school in the table.","figure":{"main":"76.2%","sub":"A-level A*/A · 2025"}},
  {"name":"The Perse School","location":"Cambridge, England","type":"Co-educational day school","known":"Co-educational day school in Cambridge.","tags":[],"fact":"About 79% of A-level grades at A*/A in 2025, from 185 candidates.","figure":{"main":"79.6%","sub":"A-level A*/A · 2025"}},
  {"name":"Concord College","location":"Shrewsbury, England","type":"Co-educational boarding school","known":"International sixth-form-led boarding college at Acton Burnell.","tags":["boarding"],"fact":"82.4% A*/A in both published compilations, from 154 candidates.","figure":{"main":"82.4%","sub":"A-level A*/A · 2025"}},
  {"name":"Putney High School GDST","location":"London, England","type":"Girls' day school","known":"GDST girls' school in Putney.","tags":[],"fact":"About 78% of A-level grades at A*/A in 2025, from 93 candidates.","figure":{"main":"78.3%","sub":"A-level A*/A · 2025"}},
  {"name":"Lady Eleanor Holles","location":"London, England","type":"Girls' day school","known":"Girls' day school at Hampton.","tags":[],"fact":"93.6% of GCSE grades at 9–7 in 2025.","figure":{"main":"76.8%","sub":"A-level A*/A · 2025"}},
  {"name":"Haberdashers' Girls' School","location":"Elstree, England","type":"Girls' day school","known":"Girls' day school at Elstree.","tags":[],"fact":"93.0% of GCSE grades at 9–7 in 2025.","figure":{"main":"77.0%","sub":"A-level A*/A · 2025"}},
  {"name":"City of London School","location":"London, England","type":"Boys' day school","known":"Boys' day school on the Thames at Blackfriars.","tags":[],"fact":"95.5% of GCSE grades at 9–7 in 2025.","figure":{"main":"74.9%","sub":"A-level A*/A · 2025"}},
  {"name":"James Allen's Girls' School","location":"London, England","type":"Girls' day school","known":"Girls' day school in Dulwich.","tags":[],"fact":"About 76–78% of A-level grades at A*/A in 2025, from 108 candidates.","figure":{"main":"77.8%","sub":"A-level A*/A · 2025"}},
  {"name":"Winchester College","location":"Winchester, England","type":"Boys' boarding school","known":"The oldest school in this block, founded 1382.","tags":["boarding","heritage"],"fact":"Founded in 1382 — the oldest school in this block.","figure":{"main":"75.7%","sub":"A-level A*/A · 2025"}},
  {"name":"Haberdashers' Boys' School","location":"Elstree, England","type":"Boys' day school","known":"Boys' day school at Elstree.","tags":[],"fact":"79.0% A*/A at A-level in 2025.","figure":{"main":"79.0%","sub":"A-level A*/A · 2025"}},
  {"name":"Wimbledon High School GDST","location":"London, England","type":"Girls' day school","known":"GDST girls' school in Wimbledon.","tags":[],"fact":"About 79–80% of A-level grades at A*/A in 2025, from 90 candidates.","figure":{"main":"80.0%","sub":"A-level A*/A · 2025"}},
  {"name":"Withington Girls' School","location":"Manchester, England","type":"Girls' day school","known":"Manchester girls' school, the North's strongest in the block.","tags":[],"fact":"92.9% of GCSE grades at 9–7 in 2025.","figure":{"main":"75.1%","sub":"A-level A*/A · 2025"}},
  {"name":"Kingston Grammar School","location":"Kingston upon Thames, England","type":"Co-educational day school","known":"Co-educational day school in Kingston.","tags":[],"fact":"91.6% of GCSE grades at 9–7 in 2025.","figure":{"main":"75.4%","sub":"A-level A*/A · 2025"}},
  {"name":"Hampton School","location":"London, England","type":"Boys' day school","known":"Boys' day school at Hampton with a top-12 GCSE figure.","tags":[],"fact":"95.8% of GCSE grades at 9–7 in 2025 — a top-12 GCSE figure in the table despite a mid-table A-level rate.","figure":{"main":"71.9%","sub":"A-level A*/A · 2025"}},
  {"name":"Tonbridge School","location":"Tonbridge, England","type":"Boys' day & boarding school","known":"Boys' school at Tonbridge, day and boarding.","tags":["boarding"],"fact":"92.6% of GCSE grades at 9–7 in 2025.","figure":{"main":"73.1%","sub":"A-level A*/A · 2025"}},
  {"name":"Manchester Grammar School","location":"Manchester, England","type":"Boys' day school","known":"Manchester boys' school with the block's largest A-level cohort.","tags":[],"fact":"203 A-level candidates in 2025 — the largest cohort in this block.","figure":{"main":"75.5%","sub":"A-level A*/A · 2025"}},
];

const GPRIV_CA = [
  {"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"fact":"Founded 1898; Vancouver girls' day school — and the only 10.0 score in the block.","figure":{"main":"10.0","sub":"Report-card score /10 · BC 2020"},"why":"The block's only perfect score: 10.0 out of 10 in British Columbia's published report card.","stats":{"students":708}},
  {"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"fact":"Tied 10th overall in Quebec's 2026 provincial report card.","figure":{"main":"9.9","sub":"Report-card score /10 · Quebec 2026"},"why":"9.9 in Quebec's 2026 report card — tied 10th overall in the province."},
  {"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":[],"fact":"Founded 1923; boarding school at Mill Bay on Vancouver Island.","figure":{"main":"9.8","sub":"Report-card score /10 · BC 2020"},"why":"9.8 in BC's published report card, from a boarding school on Vancouver Island."},
  {"name":"Calgary French & International School","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta profile | website, covering Grades:.","tags":[],"fact":"Founded 1969 — its 9.6 Alberta score is the joint-highest in the block's Alberta contingent.","figure":{"main":"9.6","sub":"Report-card score /10 · Alberta 2025"},"why":"Joint-highest Alberta score in the block (9.6)."},
  {"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"9.6 in Alberta 2025 — tied with Calgary French & International at the top of the Alberta scores.","figure":{"main":"9.6","sub":"Report-card score /10 · Alberta 2025"},"why":"9.6 in Alberta 2025 — tied with Calgary French & International at the top of the Alberta scores."},
  {"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"9.5 in Alberta 2025. A different West Island College exists in Montreal — this is the Calgary school.","figure":{"main":"9.5","sub":"Report-card score /10 · Alberta 2025"},"why":"9.5 in Alberta 2025, third of the block's Calgary schools."},
  {"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Founded 1984, West Vancouver.","figure":{"main":"9.2","sub":"Report-card score /10 · BC 2020"},"why":"9.2 in BC's published report card."},
  {"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"The only scored school in the block located outside a city — Foothills County, Alberta.","figure":{"main":"8.4","sub":"Report-card score /10 · Alberta 2025"},"why":"8.4 in Alberta 2025 — the published table value, used in place of a higher figure quoted in a news release."},
  {"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Founded 2004 — the youngest school in the scored tier by over 80 years.","figure":{"main":"7.9","sub":"Report-card score /10 · BC 2020"},"why":"7.9 in BC's published report card."},
  {"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Calgary school in Alberta's published 2025 table at 6.2.","figure":{"main":"6.2","sub":"Report-card score /10 · Alberta 2025"},"why":"6.2 in Alberta 2025, the scored tier's lowest — the published table carries two Calgary entries of this name (6.2 and 5.2); the 6.2 entry is recorded here."},
  {"name":"Upper Canada College","location":"Toronto, Ontario","type":"Boys' day & boarding school","known":"The oldest independent school in Ontario and widely regarded as Canada's most prestigious preparatory school; an IB school enrolling 1,320 boys.","tags":["boarding","heritage"],"fact":"Founded 1829 by Sir John Colborne; the oldest independent school in Ontario, enrolling 1,320 boys on a 35-acre Toronto campus. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from.","stats":{"students":1320,"campus":"35-acre campus in Toronto"}},
  {"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":[],"fact":"Oakville boarding and day school on Lake Ontario. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from.","stats":{"students":803,"campus":"60-acre campus on Lake Ontario in Oakville","facilities":["Arena","Playing fields","Tennis courts","20m swimming pool"]}},
  {"name":"Havergal College","location":"Toronto, Ontario","type":"Girls' day & boarding school","known":"Toronto girls' day and boarding school (JK–12), accredited by the Canadian accrediting body for independent schools.","tags":["boarding"],"fact":"Founded 1894; Toronto girls' day and boarding school, JK–12. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from."},
  {"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":[],"fact":"Toronto girls' IB school with boarding in the senior grades. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from.","stats":{"students":910}},
  {"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":[],"fact":"Ottawa boarding and day school. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from."},
  {"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":[],"fact":"Belleville boarding and day school, one of Ontario's oldest independents. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from."},
  {"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Toronto day school. No report-card score is published for this school: Ontario's independent schools sit outside the provincial testing the score is built from."},
  {"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"No published numeric rating was retrieved for this school in the Quebec coverage."},
  {"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Placed in Montreal's English top 7 in the 2026 coverage; no numeric rating was published in the sources retrieved.","stats":{"students":580}},
  {"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":[],"fact":"No published numeric rating was retrieved for this school in the Quebec coverage."},
  {"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Placed in Montreal's English top 7 in the 2026 coverage; no numeric rating was published in the sources retrieved. Not the Vancouver school of the same name."},
  {"name":"St. George's School","location":"Vancouver, British Columbia","type":"Boys' day & boarding school","known":"Vancouver boys' day and boarding school (K–12), British Columbia's best-known boys' independent school.","tags":["boarding"],"fact":"Founded 1930; Vancouver boys' day and boarding school, K–12. No 2020 secondary rating was published for this school — British Columbia's secondary report card was discontinued after the 2020 edition, and small grade-12 cohorts received no rating."},
  {"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"No 2020 secondary rating was published for this school — British Columbia's secondary report card was discontinued after the 2020 edition, and small grade-12 cohorts received no rating."},
  {"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"No 2020 secondary rating was published for this school — British Columbia's secondary report card was discontinued after the 2020 edition, and small grade-12 cohorts received no rating."},
  {"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage"],"fact":"Founded 1788. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":[],"fact":"Founded 1820. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Founded 1849. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":[],"fact":"Founded 1877. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Founded 1887. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":[],"fact":"Founded 1901. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":[],"fact":"Founded 1920. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Founded 1958. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades K–9 only — the block's only school without a senior cohort. No provincial report card is published for secondary schools in this province, so no score exists for this school."},
  {"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"This school does not appear in the published Alberta 2025 table, so no score is printed.","stats":{"students":388}},
];

const GPRIV_AU = [
  {"name":"Sydney Grammar School","location":"Darlinghurst, New South Wales","type":"Boys' day school","known":"Recorded the most Band 6 results of any NSW school in 2025.","tags":[],"fact":"Founded 1854; recorded the most Band 6 results of any NSW school in 2025.","figure":{"main":"60.99%","sub":"HSC success rate · 2025"},"why":"First in New South Wales: a 60.99% HSC success rate and the most Band 6 results of any school in the state."},
  {"name":"St Aloysius' College","location":"Kirribilli, New South Wales","type":"Boys' day school (Catholic)","known":"The highest-ranked Catholic school in the NSW sub-block on the 2025 HSC success rate.","tags":[],"fact":"The highest-ranked Catholic school in the NSW sub-block on the 2025 HSC success rate.","figure":{"main":"48.03%","sub":"HSC success rate · 2025"},"why":"Second in NSW and the sub-block's highest Catholic school."},
  {"name":"Reddam House","location":"Woollahra, New South Wales","type":"Co-educational day school","known":"Third among NSW private schools on the 2025 HSC success rate.","tags":[],"fact":"46.99% HSC success rate in 2025 — third among NSW private schools.","figure":{"main":"46.99%","sub":"HSC success rate · 2025"},"why":"Third in NSW at 46.99%."},
  {"name":"Abbotsleigh","location":"Wahroonga, New South Wales","type":"Girls' day & boarding school","known":"Girls' school at Wahroonga with a 45.58% HSC success rate in 2025.","tags":["boarding"],"fact":"45.58% HSC success rate in 2025.","figure":{"main":"45.58%","sub":"HSC success rate · 2025"},"why":"Fourth in NSW and the sub-block's leading girls' school."},
  {"name":"Ascham School","location":"Edgecliff, New South Wales","type":"Girls' day & boarding school","known":"Girls' school at Edgecliff teaching by the Dalton Plan.","tags":["boarding"],"fact":"45.43% HSC success rate in 2025.","figure":{"main":"45.43%","sub":"HSC success rate · 2025"},"why":"Fifth in NSW at 45.43%."},
  {"name":"Ravenswood School for Girls","location":"Gordon, New South Wales","type":"Girls' day school","known":"Girls' school at Gordon on Sydney's North Shore.","tags":[],"fact":"42.68% HSC success rate in 2025.","figure":{"main":"42.68%","sub":"HSC success rate · 2025"},"why":"Sixth in NSW at 42.68%."},
  {"name":"Presbyterian Ladies' College, Sydney","location":"Croydon, New South Wales","type":"Girls' day & boarding school","known":"The Sydney PLC at Croydon — a different school from the Melbourne PLC.","tags":["boarding"],"fact":"42.41% HSC success rate in 2025. A different Presbyterian Ladies' College exists in Melbourne — the city is part of this school's identity.","figure":{"main":"42.41%","sub":"HSC success rate · 2025"},"why":"Seventh in NSW at 42.41%."},
  {"name":"Pymble Ladies' College","location":"Pymble, New South Wales","type":"Girls' day & boarding school","known":"One of Australia's largest girls' schools, at Pymble.","tags":["boarding"],"fact":"40.63% HSC success rate in 2025.","figure":{"main":"40.63%","sub":"HSC success rate · 2025"},"why":"Eighth in NSW at 40.63%."},
  {"name":"Roseville College","location":"Roseville, New South Wales","type":"Girls' day school","known":"Anglican girls' school at Roseville.","tags":[],"fact":"40.58% HSC success rate in 2025.","figure":{"main":"40.58%","sub":"HSC success rate · 2025"},"why":"Ninth in NSW at 40.58%, the sub-block's final place on the published figure."},
  {"name":"Ballarat Clarendon College","location":"Ballarat, Victoria","type":"Co-educational day & boarding school","known":"Victoria's strongest VCE cohort of 2025, achieved with open entry and no entrance tests.","tags":["boarding"],"fact":"Founded 1864; Victoria's strongest VCE cohort of 2025 achieved with open entry and no entrance tests.","figure":{"main":"35.0%","sub":"VCE study scores at 40+ · 2025 · median 37"},"why":"First in Victoria: 35.0% of study scores at 40+ with a median of 37 — the state's strongest 2025 cohort, from a regional, open-entry school."},
  {"name":"Haileybury Girls College","location":"Keysborough, Victoria","type":"Girls' day school","known":"Reported separately from Haileybury College in the state results — a distinct campus and cohort.","tags":[],"fact":"Reported separately from Haileybury College in the state results workbook — distinct campus and cohort.","figure":{"main":"31.2%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Ruyton Girls' School","location":"Kew, Victoria","type":"Girls' day school","known":"Girls' school at Kew with 30.9% of study scores at 40+ in 2025.","tags":[],"fact":"30.9% of VCE study scores at 40+ in 2025.","figure":{"main":"30.9%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Melbourne Girls' Grammar","location":"South Yarra, Victoria","type":"Girls' day & boarding school","known":"Girls' school at South Yarra with 30.4% of study scores at 40+ in 2025.","tags":["boarding"],"fact":"30.4% of VCE study scores at 40+ in 2025.","figure":{"main":"30.4%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Melbourne Grammar School","location":"Melbourne, Victoria","type":"Boys' day & boarding school","known":"Melbourne's best-known boys' school, placed on its published 2025 figures.","tags":["boarding","heritage"],"fact":"29.3% of VCE study scores at 40+ in 2025, median study score 36.","figure":{"main":"29.3%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Huntingtower School","location":"Mount Waverley, Victoria","type":"Co-educational day school","known":"Co-educational school at Mount Waverley.","tags":[],"fact":"27.7% of VCE study scores at 40+ in 2025.","figure":{"main":"27.7%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Camberwell Girls' Grammar School","location":"Canterbury, Victoria","type":"Girls' day school","known":"Girls' school at Canterbury.","tags":[],"fact":"27.5% of VCE study scores at 40+ in 2025.","figure":{"main":"27.5%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Fintona Girls' School","location":"Balwyn, Victoria","type":"Girls' day school","known":"Small girls' school at Balwyn with consistently strong VCE figures.","tags":[],"fact":"26.8% of VCE study scores at 40+ in 2025.","figure":{"main":"26.8%","sub":"VCE study scores at 40+ · 2025 · median 35"}},
  {"name":"Haileybury College","location":"Keysborough, Victoria","type":"Co-educational day school","known":"The co-educational Haileybury campus row, distinct from Haileybury Girls College in the state reporting.","tags":[],"fact":"Its VCE cohort is among the largest in Victoria in the published compilations.","figure":{"main":"26.5%","sub":"VCE study scores at 40+ · 2025 · median 35"}},
  {"name":"Mount Scopus Memorial College","location":"Burwood, Victoria","type":"Co-educational day school (Jewish)","known":"Jewish co-educational school at Burwood with a top-heavy score distribution.","tags":[],"fact":"Median study score 36 in 2025 despite a mid-band 40+ rate — its distribution is unusually top-heavy.","figure":{"main":"25.5%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Bialik College","location":"Hawthorn, Victoria","type":"Co-educational day school (Jewish)","known":"Jewish co-educational school at Hawthorn.","tags":[],"fact":"24.8% of VCE study scores at 40+ in 2025, median 36.","figure":{"main":"24.8%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Loreto Mandeville Hall","location":"Toorak, Victoria","type":"Girls' day school (Catholic)","known":"The highest-ranked Catholic school in the VIC sub-block on the 2025 measure.","tags":[],"fact":"The highest-ranked Catholic school in the VIC sub-block on the 2025 measure.","figure":{"main":"24.7%","sub":"VCE study scores at 40+ · 2025 · median 36"}},
  {"name":"Korowa Anglican Girls' School","location":"Glen Iris, Victoria","type":"Girls' day school","known":"Anglican girls' school at Glen Iris, taking the sub-block's final slot on the published figure.","tags":[],"fact":"24.5% of VCE study scores at 40+ in 2025 — takes the sub-block's final slot on the published figure.","figure":{"main":"24.5%","sub":"VCE study scores at 40+ · 2025 · median 34"}},
  {"name":"Brisbane Girls Grammar School","location":"Spring Hill, Queensland","type":"Girls' day school","known":"The highest median ATAR published by any Queensland school in 2025.","tags":[],"fact":"Founded 1875; the highest median ATAR published by any Queensland school in 2025.","figure":{"main":"96.45","sub":"Median ATAR · 2025"},"why":"First in Queensland: a median ATAR of 96.45, the highest published by any school in the state."},
  {"name":"Whitsunday Anglican School","location":"Beaconsfield, Queensland","type":"Co-educational day school","known":"A regional school at Mackay posting a 96.0 median ATAR — ahead of every Brisbane school except Brisbane Girls Grammar.","tags":[],"fact":"A regional school (Mackay) posting a 96.0 median ATAR — second in Queensland, ahead of every Brisbane school except Brisbane Girls Grammar.","figure":{"main":"96.0","sub":"Median ATAR · 2025"},"why":"Second in Queensland from Mackay — a regional school ahead of almost every Brisbane school."},
  {"name":"Brisbane Grammar School","location":"Spring Hill, Queensland","type":"Boys' day school","known":"Eight of its students scored the perfect 99.95 ATAR in 2025, the most in Queensland.","tags":[],"fact":"Founded 1868; eight of its students scored the perfect 99.95 ATAR in 2025, the most in Queensland.","figure":{"main":"95.0","sub":"Median ATAR · 2025"},"why":"Third in Queensland; eight perfect 99.95 ATARs in 2025, the most of any school in the state."},
  {"name":"St Aidan's Anglican Girls' School","location":"Corinda, Queensland","type":"Girls' day school","known":"Anglican girls' school at Corinda with a 94.95 median ATAR.","tags":[],"fact":"Median ATAR 94.95 in 2025.","figure":{"main":"94.95","sub":"Median ATAR · 2025"}},
  {"name":"All Hallows' School","location":"Fortitude Valley, Queensland","type":"Girls' day school (Catholic)","known":"The highest-ranked Catholic school in the QLD sub-block on published median ATAR.","tags":[],"fact":"The highest-ranked Catholic school in the QLD sub-block on published median ATAR.","figure":{"main":"93.4","sub":"Median ATAR · 2025"}},
  {"name":"Matthew Flinders Anglican College","location":"Buderim, Queensland","type":"Co-educational day school","known":"The strongest published figure on the Sunshine Coast.","tags":[],"fact":"Median ATAR 92.45 in 2025 — the strongest published figure on the Sunshine Coast.","figure":{"main":"92.45","sub":"Median ATAR · 2025"}},
  {"name":"Canterbury College","location":"Waterford, Queensland","type":"Co-educational day school","known":"Anglican co-educational school at Waterford.","tags":[],"fact":"Median ATAR 91.4 in 2025.","figure":{"main":"91.4","sub":"Median ATAR · 2025"}},
  {"name":"John Paul College","location":"Daisy Hill, Queensland","type":"Co-educational day school","known":"Takes the sub-block's final slot alphabetically among three schools tied at a 91.0 median ATAR.","tags":[],"fact":"Median ATAR 91.0 in 2025, tied with two other Queensland schools (Townsville Grammar School and St Joseph's College, Gregory Terrace); it takes the slot alphabetically among the tied schools.","figure":{"main":"91.0","sub":"Median ATAR · 2025"}},
];

const ASIA_TOP40 = [
  {"name":"K. International School Tokyo","location":"Tokyo, Japan","type":"IB continuum","known":"IB World School in Koto City, Tokyo, with the highest published IB average in Asia.","tags":[],"fact":"IB average 42.7 (Class of 2026), cohort of 31; 42.0 in 2025.","figure":{"main":"42.7","sub":"IB average · 2026 · cohort 31"},"why":"The highest published IB average in Asia — 42.7 in 2026 — printed with its small cohort of 31 beside it."},
  {"name":"German Swiss International School","location":"Hong Kong","type":"IB + Abitur/IGCSE","known":"Bilingual German/English school on the Peak offering the IB and the German Abitur.","tags":[],"fact":"IB average 42.0 (Class of 2026), cohort of 63; 41.2 in 2025.","figure":{"main":"42.0","sub":"IB average · 2026 · cohort 63"},"why":"42.0 in 2026 on a cohort of 63 — the strongest Hong Kong figure, from a school running two diplomas."},
  {"name":"Shanghai High School International Division","location":"Shanghai, China","type":"IB + American","known":"The international division of Shanghai's leading public high school — selective, not an open-enrolment expatriate school.","tags":[],"fact":"IB average 41.6 (Class of 2026), cohort of 63; 41.1 in 2025.","figure":{"main":"41.6","sub":"IB average · 2026 · cohort 63"},"why":"41.6 in 2026; a public-school international division whose selectivity is part of its record, stated openly."},
  {"name":"Guangdong Country Garden School","location":"Foshan, China","type":"IB (bilingual)","known":"Private bilingual school in Foshan for Chinese nationals, with one of Asia's highest IB averages.","tags":[],"fact":"IB average 41.2 (Class of 2026), cohort of 72; 39.8 in 2025.","figure":{"main":"41.2","sub":"IB average · 2026 · cohort 72"},"why":"41.2 in 2026 on a cohort of 72 — the highest figure from a bilingual school in the list."},
  {"name":"Dhirubhai Ambani International School","location":"Mumbai, India","type":"IB + IGCSE","known":"Mumbai's best-known international school, at Bandra Kurla Complex.","tags":[],"fact":"IB average 40.8 (Class of 2026), cohort of 105; in 2025, 100% pass with 55% of pupils at 40+.","figure":{"main":"40.8","sub":"IB average · 2026 · cohort 105"},"why":"India's highest IB average — 40.8 in 2026 on a full-size cohort of 105."},
  {"name":"Chinese International School","location":"Hong Kong","type":"IB (bilingual)","known":"Bilingual (English/Putonghua) school on Braemar Hill.","tags":[],"fact":"IB average 39.94 (Class of 2026), 133 candidates, 99% pass.","figure":{"main":"39.94","sub":"IB average · 2026 · 133 candidates"},"why":"39.94 across 133 candidates — a top-six average on one of the largest cohorts in the top 10."},
  {"name":"Tanglin Trust School","location":"Singapore","type":"IB + A-level","known":"Singapore's long-established British school, offering IB and A-level in the sixth form.","tags":[],"fact":"IB average 39.6 (Class of 2025), 100% pass.","figure":{"main":"39.6","sub":"IB average · 2025"},"why":"39.6 in 2025 with a 100% pass rate — the strongest full-cohort figure in Singapore."},
  {"name":"YK Pao School","location":"Shanghai, China","type":"IB (bilingual, boarding)","known":"Bilingual boarding school in Songjiang, Shanghai.","tags":["boarding"],"fact":"IB average 39.2 (Class of 2026), cohort of 128.","figure":{"main":"39.2","sub":"IB average · 2026 · cohort 128"},"why":"39.2 in 2026 on a cohort of 128 — a large bilingual-school cohort at a high average."},
  {"name":"Victoria Shanghai Academy","location":"Hong Kong","type":"IB continuum","known":"IB continuum school in Aberdeen, Hong Kong.","tags":[],"fact":"IB average 39.1 (Class of 2026), cohort of 122, 51% at 40+.","figure":{"main":"39.1","sub":"IB average · 2026 · cohort 122"},"why":"39.1 in 2026 with 51% of its 122 candidates at 40+."},
  {"name":"Singapore International School (Hong Kong)","location":"Hong Kong","type":"IB + IGCSE","known":"Singapore-curriculum school in Wong Chuk Hang offering the IB Diploma.","tags":[],"fact":"IB average 39.0 in 2026, and 39.0 in 2025.","figure":{"main":"39.0","sub":"IB average · 2026"},"why":"39.0 in both 2025 and 2026 — the most consistent Hong Kong figure in the top 10."},
  {"name":"Canadian International School of Hong Kong","location":"Hong Kong","type":"IB + Ontario diploma","known":"IB school in Aberdeen offering the Ontario diploma alongside the IB.","tags":[],"fact":"IB average 39.0 (Class of 2026), cohort of 147, 48% at 40+.","figure":{"main":"39.0","sub":"IB average · 2026 · cohort 147"}},
  {"name":"JBCN International School, Parel","location":"Mumbai, India","type":"IB + Cambridge","known":"The Parel campus of Mumbai's JBCN group — the campus this ranking evidences.","tags":[],"fact":"IB average 39.0 (Class of 2026), cohort of 40, at the Parel campus.","figure":{"main":"39.0","sub":"IB average · 2026 · cohort 40"}},
  {"name":"The ISF Academy","location":"Hong Kong","type":"IB (bilingual)","known":"Bilingual immersion school in Pokfulam.","tags":[],"fact":"IB average 38.9 (Class of 2025); 38.8 in 2026.","figure":{"main":"38.9","sub":"IB average · 2025"}},
  {"name":"Dulwich College Beijing","location":"Beijing, China","type":"IB + IGCSE","known":"The Beijing college of the Dulwich group, in the Legend Garden district.","tags":[],"fact":"IB average 38.6 (Class of 2025), cohort of 86, 100% pass.","figure":{"main":"38.6","sub":"IB average · 2025 · cohort 86"}},
  {"name":"NPS International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":"IB average 38.6 (Class of 2025); 38.3 in 2026 on a cohort of 103.","figure":{"main":"38.6","sub":"IB average · 2025"}},
  {"name":"North London Collegiate School Singapore","location":"Singapore","type":"IB continuum","known":"The Singapore campus of the London girls' school group, at Depor Road.","tags":[],"fact":"IB average 38.4 (Class of 2026), cohort of 55; 36.5 in 2025.","figure":{"main":"38.4","sub":"IB average · 2026 · cohort 55"}},
  {"name":"ACS (International) Singapore","location":"Singapore","type":"IB","known":"The international school of the Anglo-Chinese School family, at Holland Village.","tags":[],"fact":"IB average 38.4 (November 2024 cohort); published figures for later cohorts differ between compilations.","figure":{"main":"38.4","sub":"IB average · Nov 2024 cohort"}},
  {"name":"Hwa Chong International School","location":"Singapore","type":"International school","known":"The international school of Singapore's Hwa Chong family, sharing the Bukit Timah campus.","tags":[],"fact":"IB average 38.3 (Class of 2025), and 38.3 again in the 2026 table.","figure":{"main":"38.3","sub":"IB average · 2025"}},
  {"name":"Wellington College International Shanghai","location":"Shanghai, China","type":"IB + IGCSE","known":"The Shanghai school of the Wellington College group, in Pudong.","tags":[],"fact":"IB average 38.2 (Class of 2026), cohort of 41; 37.4 in 2025.","figure":{"main":"38.2","sub":"IB average · 2026 · cohort 41"}},
  {"name":"Dulwich College Shanghai Pudong","location":"Shanghai, China","type":"IB + IGCSE","known":"The Pudong college of the Dulwich group, in Jinqiao.","tags":[],"fact":"IB average 38.1 (Class of 2025), 100% pass; 38.0 in 2026.","figure":{"main":"38.1","sub":"IB average · 2025"}},
  {"name":"Shenzhen College of International Education","location":"Shenzhen, China","type":"A-level + AP","known":"A-level school in Shenzhen whose destinations record is unmatched in China.","tags":[],"fact":"Composite slot on destinations: 35 Oxford/Cambridge offers for the Class of 2026, with 423 UK G5 offers; no IB or A-level aggregate is published.","figure":{"main":"35","sub":"Oxford & Cambridge offers · Class of 2026 ◆"}},
  {"name":"St Joseph's Institution International","location":"Singapore","type":"IB","known":"Lasallian school at Thomson Road offering the IB Diploma.","tags":[],"fact":"IB average 38.0 (Class of 2026), cohort of 195; 39.0 in 2025.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 195"}},
  {"name":"Global Indian International School, SMART Campus","location":"Singapore","type":"IB + CBSE/Cambridge","known":"The SMART Campus of the GIIS group at Punggol.","tags":[],"fact":"IB average 38.0 (Class of 2026), cohort of 143; 37.2 in 2025.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 143"}},
  {"name":"Neev Academy","location":"Bengaluru, India","type":"IB continuum","known":"IB continuum school in Yemalur, Bengaluru.","tags":[],"fact":"IB average 38.0 (Class of 2026), cohort of 41; 38.0 also in 2025.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 41"}},
  {"name":"Jumeirah English Speaking School (JESS)","location":"Dubai, United Arab Emirates","type":"IB (British to GCSE)","known":"British-curriculum school at Arabian Ranches offering the IB Diploma.","tags":[],"fact":"IB average 38.0 (Class of 2025), and 38.0 again in 2026.","figure":{"main":"38.0","sub":"IB average · 2025"}},
  {"name":"North London Collegiate School Dubai","location":"Dubai, United Arab Emirates","type":"IB continuum","known":"The Dubai campus of the NLCS group, at Meydan.","tags":[],"fact":"IB average 38.0 (Class of 2026), 37% at 40+.","figure":{"main":"38.0","sub":"IB average · 2026"}},
  {"name":"Dulwich College (Singapore)","location":"Singapore","type":"IB + IGCSE","known":"The Singapore college of the Dulwich group, at Bukit Batok.","tags":[],"fact":"IB average 37.7 (Class of 2026), cohort of 145; 37.1 in 2025.","figure":{"main":"37.7","sub":"IB average · 2026 · cohort 145"}},
  {"name":"Shanghai American School","location":"Shanghai, China","type":"IB + AP","known":"Shanghai's American school, across Puxi and Pudong campuses — ranked as one entry on the Puxi-led figure.","tags":[],"fact":"IB average 37.7 (Class of 2025) at Puxi, 43 candidates; one school, two campuses.","figure":{"main":"37.7","sub":"IB average · 2025"}},
  {"name":"Shanghai Singapore International School","location":"Shanghai, China","type":"IB","known":"Singapore-style school in Minhang, Shanghai.","tags":[],"fact":"IB average 37.3 (Class of 2026), cohort of 34.","figure":{"main":"37.3","sub":"IB average · 2026 · cohort 34"}},
  {"name":"West Island School","location":"Hong Kong","type":"IB","known":"ESF foundation school on Pokfulam Road.","tags":[],"fact":"IB average 37.3 (Class of 2026); an ESF foundation school with its own campus figure.","figure":{"main":"37.3","sub":"IB average · 2026"}},
  {"name":"Dulwich College Suzhou","location":"Suzhou, China","type":"IB + IGCSE","known":"The Suzhou college of the Dulwich group — the evidenced Dulwich campus in the city.","tags":[],"fact":"IB average 37.2 (Class of 2026); 36.9 in 2025.","figure":{"main":"37.2","sub":"IB average · 2026"}},
  {"name":"North London Collegiate School Jeju","location":"Seogwipo, South Korea","type":"IB + IGCSE","known":"Boarding campus of the NLCS group in Jeju's Global Education City.","tags":["boarding"],"fact":"IB average 37.2 (Class of 2026), cohort of 109; 37.0 in 2025.","figure":{"main":"37.2","sub":"IB average · 2026 · cohort 109"}},
  {"name":"NIST International School","location":"Bangkok, Thailand","type":"IB continuum","known":"IB continuum school in Sukhumvit, Bangkok.","tags":[],"fact":"IB average 37.0 (Class of 2025), 110 diplomas, 100% pass, 28% at 40+.","figure":{"main":"37.0","sub":"IB average · 2025"}},
  {"name":"The British School Manila","location":"Manila, Philippines","type":"IB","known":"British school at Bonifacio Global City, Manila.","tags":[],"fact":"IB average 37.0 (Class of 2024), cohort of 65; 36.0 in 2026.","figure":{"main":"37.0","sub":"IB average · 2024 · cohort 65"}},
  {"name":"The International School Bangalore","location":"Bengaluru, India","type":"IB","known":"IB boarding and day school at Whitefield, Bengaluru.","tags":["boarding"],"fact":"IB average 37.0 (Class of 2026), cohort of 143.","figure":{"main":"37.0","sub":"IB average · 2026 · cohort 143"}},
  {"name":"Taipei European School","location":"Taipei, Taiwan","type":"IB + French/German sections","known":"European school in Shilin with British, French and German sections.","tags":[],"fact":"IB average 37.0 (Class of 2024), 100% pass.","figure":{"main":"37.0","sub":"IB average · 2024"}},
  {"name":"United World College of South East Asia","location":"Singapore","type":"IB continuum","known":"Singapore's UWC, across Dover and East campuses — the region's largest IB cohort.","tags":["boarding"],"fact":"IB average 36.3 combined (Class of 2025), 605 candidates, 98.7% pass; per-campus 2026: Dover 36.7, East 36.0.","figure":{"main":"36.3","sub":"IB average · 2025 · 605 candidates"}},
  {"name":"Singapore American School","location":"Singapore","type":"AP + American diploma","known":"AP-only at diploma level — no IB average exists for this school.","tags":[],"fact":"Composite slot on AP outcomes: mean AP score 4.38 (2025) across 2,092 exams, 85% scoring 4–5.","figure":{"main":"4.38","sub":"AP mean score · 2025 ◆"}},
  {"name":"Dubai College","location":"Dubai, United Arab Emirates","type":"A-level","known":"A-level-only school at Al Sufouh — a composite slot on A-level outcomes.","tags":[],"fact":"Composite slot on A-level outcomes: 74% A*–A at A-level (2025), 93.6% A*–B.","figure":{"main":"74%","sub":"A-level A*–A · 2025 ◆"}},
  {"name":"Harrow International School Hong Kong","location":"Hong Kong","type":"A-level","known":"A-level-only sixth form at Tuen Mun — a composite slot on A-level outcomes.","tags":[],"fact":"Composite slot on A-level outcomes: 70% A*–A at A-level (2025), 33% at A*.","figure":{"main":"70%","sub":"A-level A*–A · 2025 ◆"}},
];

const ASIA_TIER_A = [
  {"name":"Shrewsbury International School Bangkok","location":"Bangkok, Thailand","type":"A-level","known":"British school on Charoen Krung Road with the strongest A-level rate in this tier.","tags":[],"fact":"65.2% A*/A at A-level (2025), A* alone 46%, cohort of 129.","figure":{"main":"65.2%","sub":"A-level A*/A · 2025"}},
  {"name":"Garden International School","location":"Kuala Lumpur, Malaysia","type":"A-level (+IB option)","known":"British school at Mont Kiara offering A-level with an IB option.","tags":[],"fact":"66% A*–A at A-level (2025).","figure":{"main":"66%","sub":"A-level A*–A · 2025"}},
  {"name":"Harrow International School Bangkok","location":"Bangkok, Thailand","type":"A-level","known":"The Bangkok campus of the Harrow group, at Don Mueang.","tags":[],"fact":"70% A*/A at A-level (2025).","figure":{"main":"70%","sub":"A-level A*/A · 2025"}},
  {"name":"Kellett School","location":"Hong Kong","type":"A-level","known":"British school at Kowloon Bay, inspected as Outstanding under the British Schools Overseas framework.","tags":[],"fact":"60.6% A*–A at A-level (2025).","figure":{"main":"60.6%","sub":"A-level A*–A · 2025"}},
  {"name":"The Alice Smith School","location":"Kuala Lumpur, Malaysia","type":"A-level","known":"Kuala Lumpur's oldest British school, at Jalan Bellamy.","tags":[],"fact":"46.8% A*/A and 71% A*–B at A-level (2025).","figure":{"main":"46.8%","sub":"A-level A*/A · 2025"}},
  {"name":"GEMS Wellington International School","location":"United Arab Emirates","type":"International school","known":"Part of the GEMS Education network of schools.","tags":[],"fact":"IB average 37.0 (Class of 2026).","figure":{"main":"37.0","sub":"IB average · 2026"}},
  {"name":"Sha Tin College","location":"Hong Kong","type":"IB","known":"ESF school in Sha Tin with a large IB cohort.","tags":[],"fact":"IB average 38.0 (Class of 2026), cohort of 149.","figure":{"main":"38.0","sub":"IB average · 2026 · cohort 149"}},
  {"name":"British International School Ho Chi Minh City","location":"Ho Chi Minh City, Vietnam","type":"IB","known":"British school in Thao Dien, the largest international school in Vietnam.","tags":[],"fact":"IB average 36.7 (Class of 2026), cohort of 130; 36.4 in 2025.","figure":{"main":"36.7","sub":"IB average · 2026 · cohort 130"}},
  {"name":"King George V School","location":"Hong Kong","type":"IB","known":"ESF school in Ho Man Tin with the largest IB cohort in Hong Kong.","tags":[],"fact":"IB average 36.7 (Class of 2026), cohort of 214.","figure":{"main":"36.7","sub":"IB average · 2026 · cohort 214"}},
  {"name":"Island School","location":"Hong Kong","type":"IB","known":"ESF school relocated to Sha Tin Wai.","tags":[],"fact":"IB average 36.6 (Class of 2026).","figure":{"main":"36.6","sub":"IB average · 2026"}},
  {"name":"South Island School","location":"Hong Kong","type":"IB","known":"ESF school at Nam Fung Road, Aberdeen.","tags":[],"fact":"IB average 36.6 (Class of 2026), cohort of 150.","figure":{"main":"36.6","sub":"IB average · 2026 · cohort 150"}},
  {"name":"International School of Nanshan Shenzhen","location":"Shenzhen, China","type":"IB","known":"Canadian-curriculum IB school in Nanshan, Shenzhen.","tags":[],"fact":"IB average 36.4 (Class of 2026), cohort of 32.","figure":{"main":"36.4","sub":"IB average · 2026 · cohort 32"}},
  {"name":"The British School of Beijing, Shunyi","location":"Beijing, China","type":"IB","known":"British school in the Shunyi villa district.","tags":[],"fact":"IB average 36.3 (Class of 2026).","figure":{"main":"36.3","sub":"IB average · 2026"}},
  {"name":"Dulwich College Seoul","location":"Seoul, South Korea","type":"IB","known":"The Seoul college of the Dulwich group, in Banpo.","tags":[],"fact":"IB average 36.5 (Class of 2025), 100% pass; 36.3 in 2026.","figure":{"main":"36.5","sub":"IB average · 2025"}},
  {"name":"ACS Jakarta","location":"Jakarta, Indonesia","type":"IB","known":"Anglo-Chinese School family's Jakarta campus.","tags":[],"fact":"IB average 36.1 (Class of 2024), cohort of 88.","figure":{"main":"36.1","sub":"IB average · 2024 · cohort 88"}},
  {"name":"Bangkok Patana School","location":"Bangkok, Thailand","type":"IB","known":"Bangkok's oldest British international school, at Bang Na.","tags":[],"fact":"IB average 36.0 (Class of 2026), cohort of 142; about 35 in 2025 with a 100% pass rate.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 142"}},
  {"name":"Saigon South International School","location":"Ho Chi Minh City, Vietnam","type":"IB + AP","known":"American-style school in Phu My Hung offering IB and AP.","tags":[],"fact":"IB average 36.0 (Class of 2026), top score 44; AP mean 4.1.","figure":{"main":"36.0","sub":"IB average · 2026"}},
  {"name":"Heritage International Xperiential School","location":"Gurugram, India","type":"IB","known":"Experiential-learning school in Gurugram offering the IB Diploma.","tags":[],"fact":"IB average 36.0 (Class of 2026), cohort of 97.","figure":{"main":"36.0","sub":"IB average · 2026 · cohort 97"}},
  {"name":"Overseas Family School","location":"Singapore","type":"IB","known":"IB school at Pasir Ris serving Singapore's expatriate families.","tags":[],"fact":"IB average 36.0 (Class of 2026); 35.0 in 2025.","figure":{"main":"36.0","sub":"IB average · 2026"}},
  {"name":"Dubai International Academy, Emirates Hills","location":"Dubai, United Arab Emirates","type":"IB continuum","known":"IB continuum school at Emirates Hills, Dubai.","tags":[],"fact":"IB average 36.2 (Class of 2025); 36.3 in 2026.","figure":{"main":"36.2","sub":"IB average · 2025"}},
  {"name":"Nexus International School","location":"Singapore","type":"IB","known":"IB school at Aljunied with a growing Diploma cohort.","tags":[],"fact":"IB average 35.8 (Class of 2026), cohort of 66; 35.0 in 2025.","figure":{"main":"35.8","sub":"IB average · 2026 · cohort 66"}},
  {"name":"Deira International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":"IB average 35.7 (Class of 2026), 100% pass; 34.2 in 2025.","figure":{"main":"35.7","sub":"IB average · 2026"}},
  {"name":"Australian International School Saigon","location":"Ho Chi Minh City, Vietnam","type":"IB","known":"Australian-curriculum school in Thao Dien offering the IB Diploma.","tags":[],"fact":"IB average 35.5 (Class of 2026), cohort of 111; 34.5 in 2025.","figure":{"main":"35.5","sub":"IB average · 2026 · cohort 111"}},
  {"name":"Oberoi International School","location":"Mumbai, India","type":"IB","known":"IB school at Goregaon, Mumbai, with the largest cohort in this tier.","tags":[],"fact":"IB average 35.5 (Class of 2026), cohort of 208.","figure":{"main":"35.5","sub":"IB average · 2026 · cohort 208"}},
  {"name":"International School of Beijing","location":"Beijing, China","type":"IB continuum","known":"IB continuum school in Shunyi, Beijing.","tags":[],"fact":"IB average 35.4 (Class of 2025), 85 candidates, 100% pass.","figure":{"main":"35.4","sub":"IB average · 2025"}},
  {"name":"Dover Court International School","location":"Singapore","type":"IB","known":"British-style school at Dover Road offering the IB Diploma.","tags":[],"fact":"IB average 36.0 (Class of 2025); 35.2 in 2026 on a cohort of 62.","figure":{"main":"36.0","sub":"IB average · 2025"}},
  {"name":"British International School Hanoi","location":"Hanoi, Vietnam","type":"IB","known":"British school at Long Bien, Hanoi.","tags":[],"fact":"IB average 35.11 (Class of 2026), with two perfect 45s; 33.24 in 2025.","figure":{"main":"35.11","sub":"IB average · 2026"}},
  {"name":"Keystone Academy","location":"Beijing, China","type":"IB (bilingual, boarding)","known":"Bilingual boarding school in Shunyi, Beijing.","tags":["boarding"],"fact":"IB average 35.1 (Class of 2026), cohort of 103.","figure":{"main":"35.1","sub":"IB average · 2026 · cohort 103"}},
  {"name":"Pathways School Noida","location":"Noida, India","type":"IB continuum","known":"IB continuum school in Noida.","tags":[],"fact":"IB average 35.0 (Class of 2026), cohort of 100.","figure":{"main":"35.0","sub":"IB average · 2026 · cohort 100"}},
  {"name":"Canadian International School","location":"Singapore","type":"IB","known":"Canadian-curriculum IB school at Lakeside, Singapore.","tags":[],"fact":"IB average 35.0 in both 2025 and 2026.","figure":{"main":"35.0","sub":"IB average · 2025"}},
];

const ASIA_TIER_B = [
  {"name":"IGB International School","location":"Kuala Lumpur, Malaysia","type":"IB continuum","known":"IB continuum school at Sierramas, Kuala Lumpur.","tags":[],"fact":"IB average 35.0 (Class of 2025), 100% pass.","figure":{"main":"35.0","sub":"IB average · 2025"}},
  {"name":"Jakarta Intercultural School","location":"Jakarta, Indonesia","type":"IB + AP","known":"Jakarta's largest international school, across three campuses.","tags":[],"fact":"IB average 35.8 with a 97.5% pass rate; the compilation does not state the cohort year.","figure":{"main":"35.8","sub":"IB average · year not stated"}},
  {"name":"British School Jakarta","location":"Jakarta, Indonesia","type":"IB","known":"British school at Bintaro, Jakarta.","tags":[],"fact":"IB average 34.7 (Class of 2025), 97% pass; 35.0 in 2024.","figure":{"main":"34.7","sub":"IB average · 2025"}},
  {"name":"UWC ISAK Japan","location":"Karuizawa, Japan","type":"IB (boarding)","known":"Japan's UWC, a boarding school in the mountains of Karuizawa.","tags":["boarding"],"fact":"IB average 34.5 (Class of 2024), 89 candidates, 96.5% pass.","figure":{"main":"34.5","sub":"IB average · 2024"}},
  {"name":"Mont'Kiara International School","location":"Kuala Lumpur, Malaysia","type":"IB continuum","known":"American-style IB school at Mont Kiara.","tags":[],"fact":"IB average 34.4 (Class of 2025), top score 42.","figure":{"main":"34.4","sub":"IB average · 2025"}},
  {"name":"Marlborough College Malaysia","location":"Johor, Malaysia","type":"IB + A-level","known":"The Malaysian campus of Marlborough College, at Iskandar Puteri.","tags":["boarding"],"fact":"IB average 34.4 (Class of 2026), cohort of 71.","figure":{"main":"34.4","sub":"IB average · 2026 · cohort 71"}},
  {"name":"St Andrews International School Bangkok","location":"Bangkok, Thailand","type":"IB","known":"British-style school at Sukhumvit 71 offering the IB Diploma.","tags":[],"fact":"IB average 34.4 (Class of 2025), 96% pass.","figure":{"main":"34.4","sub":"IB average · 2025"}},
  {"name":"Australian International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":"IB average 34.9 (Class of 2025), in the November examination session.","figure":{"main":"34.9","sub":"IB average · 2025"}},
  {"name":"Stamford American International School","location":"Singapore","type":"IB + AP","known":"American school at Woodleigh offering IB and AP.","tags":[],"fact":"IB average 34.9 (Class of 2026); 35.0 in 2025.","figure":{"main":"34.9","sub":"IB average · 2026"}},
  {"name":"International School of Kuala Lumpur","location":"Kuala Lumpur, Malaysia","type":"IB + AP","known":"Kuala Lumpur's American school, at Ampang Hilir.","tags":[],"fact":"IB average 34.2 (Class of 2025), 129 candidates; AP mean 4.1.","figure":{"main":"34.2","sub":"IB average · 2025"}},
  {"name":"Saint Maur International School","location":"Japan","type":"International school","known":"Founded in 1872 in Yokohama, one of Japan's oldest international schools.","tags":[],"fact":"IB average 34.2 (Class of 2025), 29 candidates, 100% pass.","figure":{"main":"34.2","sub":"IB average · 2025"}},
  {"name":"UNIS Hanoi","location":"Hanoi, Vietnam","type":"IB continuum","known":"The United Nations school in Hanoi, at Ciputra.","tags":[],"fact":"IB average 34.0 (Class of 2025), 97% pass.","figure":{"main":"34.0","sub":"IB average · 2025"}},
  {"name":"International School Ho Chi Minh City","location":"Ho Chi Minh City, Vietnam","type":"IB continuum","known":"Vietnam's first international school, in Thao Dien.","tags":[],"fact":"IB average 34.0 (Class of 2025), 87 Diploma candidates, 98% pass.","figure":{"main":"34.0","sub":"IB average · 2025"}},
  {"name":"Yokohama International School","location":"Yokohama, Japan","type":"IB continuum","known":"IB continuum school in the Yamate district of Yokohama.","tags":[],"fact":"IB average 34.0 (Class of 2024), 63 candidates, 97% pass.","figure":{"main":"34.0","sub":"IB average · 2024"}},
  {"name":"Osaka International School of Kwansei Gakuin","location":"Osaka, Japan","type":"IB continuum","known":"IB continuum school in Minoh, Osaka.","tags":[],"fact":"IB average 34.0 (Class of 2026), 100% pass; 35.0 in 2025.","figure":{"main":"34.0","sub":"IB average · 2026"}},
  {"name":"Nexus International School Malaysia","location":"Putrajaya, Malaysia","type":"IB","known":"The Malaysian campus of the Nexus group, at Putrajaya.","tags":[],"fact":"IB average 34.0 (Class of 2026).","figure":{"main":"34.0","sub":"IB average · 2026"}},
  {"name":"XCL World Academy","location":"Singapore","type":"IB","known":"IB school at Yishun, Singapore.","tags":[],"fact":"IB average 34.0 (Class of 2026), cohort of 52; 33.2 in 2025.","figure":{"main":"34.0","sub":"IB average · 2026 · cohort 52"}},
  {"name":"Seoul Foreign School","location":"Seoul, South Korea","type":"IB + A-level","known":"Seoul's oldest international school, at Yeonhui-dong; tiered here because its published figure is four cycles old.","tags":[],"fact":"IB average 36.0 (Class of 2022), 98% pass — tiered on the age of the evidence, not the number.","figure":{"main":"36.0","sub":"IB average · 2022"}},
  {"name":"Bangkok International Preparatory And Secondary School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":"52% A*/A at A-level (2025), cohort of 95.","figure":{"main":"52%","sub":"A-level A*/A · 2025"}},
  {"name":"Concordia International School Shanghai","location":"Shanghai, China","type":"AP (American)","known":"American AP school in Jinqiao, Pudong — no IB is offered.","tags":[],"fact":"AP mean 4.21 (2025), about 95% of candidates scoring 3+; no IB offered.","figure":{"main":"4.21","sub":"AP mean score · 2025"}},
];

const ASIA_TIER_C = [
  {"name":"JBCN International School, Oshiwara","location":"Mumbai, India","type":"IB","known":"The Oshiwara campus of the JBCN group — held here so one brand is not ranked twice; the Parel campus carries the brand at No. 12.","tags":[],"fact":"IB average 39.0 (Class of 2026), cohort of 30 — not ranked on, to avoid double-counting the JBCN brand."},
  {"name":"Fairview International School","location":"Kuala Lumpur, Malaysia","type":"IB","known":"IB school at Wangsa Maju, Kuala Lumpur.","tags":[],"fact":"IB average 38.0 (Class of 2026) on a cohort of 22 — too small to rank on."},
  {"name":"Sinarmas World Academy","location":"Jakarta, Indonesia","type":"IB","known":"IB school at BSD City, Jakarta.","tags":[],"fact":"IB average 38.1 (Class of 2026) on a cohort of 19 — too small to rank on."},
  {"name":"Dulwich College Shanghai Puxi","location":"Shanghai, China","type":"IB","known":"The Puxi campus of Dulwich in Shanghai — held here because the brand is already ranked through Pudong, and its cohort is very small.","tags":[],"fact":"IB average 37.2 (Class of 2026) on a cohort of 11 — too small to rank on."},
  {"name":"Hong Kong International School","location":"Hong Kong","type":"AP (American)","known":"Hong Kong's flagship American school, at Tai Tam and Repulse Bay.","tags":[],"fact":"No cohort average is published. Placed on CIS/WASC accreditation, the scale of its AP programme and its destinations — the city's flagship American school."},
  {"name":"International School Manila","location":"Manila, Philippines","type":"IB + AP","known":"Manila's long-established international school at Bonifacio Global City.","tags":[],"fact":"No cohort average is published. Placed on CIS/WASC accreditation and university destinations."},
  {"name":"Chadwick International","location":"Incheon, South Korea","type":"IB continuum","known":"Four-programme IB school in Songdo, Incheon.","tags":[],"fact":"No published IB average exists. Placed on four-programme IB authorisation, WASC accreditation and destinations."},
  {"name":"Taipei American School","location":"Taipei, Taiwan","type":"AP + IB","known":"Taipei's American school at Tianmu, offering AP and IB pathways.","tags":[],"fact":"No IB average is published; AP evidence only — 96% of AP candidates scored 3+ (2024)."},
  {"name":"International French School (Singapore)","location":"Singapore","type":"International school","known":"Singapore's French international school, teaching the French national curriculum.","tags":[],"fact":"No aggregated outcome figure is published. Placed on its AEFE network status and CIS accreditation."},
  {"name":"British International School, Phuket","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":"No cohort average is published. Placed on CIS accreditation and IB Diploma provision."},
];

const AUSTRALIA_SCHOOLS = [{"name":"North Sydney Boys High School","location":"Crows Nest, NSW","type":"Government selective school","known":"Fully selective government boys' school in Crows Nest — first in New South Wales on the 2025 HSC success rate.","tags":["academics"],"fact":"2025 senior result — 71.6% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries.","why":"First in New South Wales in 2025: 71.6% of its HSC exam entries earned the top band."},{"name":"James Ruse Agricultural High School","location":"Carlingford, NSW","type":"Government selective school","known":"Fully selective government agricultural high school in Carlingford — NSW's long-running HSC leader, second in 2025 and still first for top-band results per student.","tags":["academics"],"fact":"2025 senior result — 70.43% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries.","why":"Second in 2025 at 70.43% — and first in the state for top-band results per student: 705 Band 6/E4 results from 158 Year 12 students."},{"name":"Sydney Grammar School","location":"Darlinghurst, NSW","type":"Independent secondary school","known":"Independent boys' school in Darlinghurst, founded in 1854 — the most Band 6 results of any NSW school in 2025.","tags":["academics"],"fact":"2025 senior result — 60.99% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries.","why":"Third in 2025, and the most top-band results of any school in the state: 763."},{"name":"North Sydney Girls High School","location":"Crows Nest, NSW","type":"Government selective school","known":"Government selective school in Crows Nest, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 60.46% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Normanhurst Boys High School","location":"Normanhurst, NSW","type":"Government selective school","known":"Government selective school in Normanhurst, NSW — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 57.73% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Sydney Boys High School","location":"Moore Park, NSW","type":"Government selective school","known":"Government selective school in Moore Park, NSW — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 54.19% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Baulkham Hills High School","location":"Baulkham Hills, NSW","type":"Government selective school","known":"Government selective school in Baulkham Hills, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 51.53% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Hornsby Girls High School","location":"Hornsby, NSW","type":"Government selective school","known":"Government selective school in Hornsby, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 51.05% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"St Aloysius' College","location":"Kirribilli, NSW","type":"Catholic secondary school","known":"Catholic secondary school in Kirribilli, NSW — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 48.03% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Reddam House","location":"Woollahra, NSW","type":"Independent secondary school","known":"Independent secondary school in Woollahra, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 46.99% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Abbotsleigh","location":"Wahroonga, NSW","type":"Independent secondary school","known":"Independent secondary school in Wahroonga, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 45.58% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Ascham School","location":"Edgecliff, NSW","type":"Independent secondary school","known":"Independent secondary school in Edgecliff, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 45.43% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Sydney Girls High School","location":"Moore Park, NSW","type":"Government selective school","known":"Government selective school in Moore Park, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 44.24% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Ravenswood School for Girls","location":"Gordon, NSW","type":"Independent secondary school","known":"Independent secondary school in Gordon, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 42.68% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Conservatorium High School","location":"Sydney, NSW","type":"Government specialist school","known":"Government specialist school in Sydney, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 42.55% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Presbyterian Ladies' College, Sydney","location":"Croydon, NSW","type":"Independent secondary school","known":"Independent secondary school in Croydon, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 42.41% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Penrith Selective High School","location":"Penrith, NSW","type":"Government selective school","known":"Government selective school in Penrith, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 41.66% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Pymble Ladies' College","location":"Pymble, NSW","type":"Independent secondary school","known":"Independent secondary school in Pymble, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 40.63% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Roseville College","location":"Roseville, NSW","type":"Independent secondary school","known":"Independent secondary school in Roseville, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 40.58% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Fort Street High School","location":"Petersham, NSW","type":"Government selective school","known":"Government selective school in Petersham, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 40.20% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"SCEGGS Darlinghurst","location":"Darlinghurst, NSW","type":"Independent secondary school","known":"Independent secondary school in Darlinghurst, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 39.02% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Al-Faisal College","location":"Auburn, NSW","type":"Independent secondary school","known":"Independent secondary school in Auburn, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 38.87% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Merewether High School","location":"Broadmeadow, NSW","type":"Government selective school","known":"Government selective school in Broadmeadow, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 38.71% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Meriden School","location":"Strathfield, NSW","type":"Independent secondary school","known":"Independent secondary school in Strathfield, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 38.11% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Northern Beaches Secondary College Manly Campus","location":"North Curl Curl, NSW","type":"Government selective school","known":"Government selective school in North Curl Curl, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 38.01% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Girraween High School","location":"Girraween, NSW","type":"Government selective school","known":"Government selective school in Girraween, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 37.83% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Shore School","location":"North Sydney, NSW","type":"Independent secondary school","known":"Independent secondary school in North Sydney, NSW — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 37.59% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Alpha Omega Senior College","location":"Auburn, NSW","type":"Independent secondary school","known":"Independent secondary school in Auburn, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 36.07% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Knox Grammar School","location":"Wahroonga, NSW","type":"Independent secondary school","known":"Independent secondary school in Wahroonga, NSW — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 35.97% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Loreto Kirribilli","location":"Kirribilli, NSW","type":"Catholic secondary school","known":"Catholic secondary school in Kirribilli, NSW — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 35.44% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Caringbah High School","location":"Caringbah, NSW","type":"Government selective school","known":"Government selective school in Caringbah, NSW — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 34.36% (HSC success rate). Band 6 and E4 results as a share of all HSC exam entries."},{"name":"Ballarat Clarendon College","location":"Ballarat, VIC","type":"Independent secondary school","known":"Independent co-educational school in Ballarat — Victoria's strongest VCE cohort of 2025, achieved with open entry and no entrance tests.","tags":["boarding"],"fact":"2025 senior result — 35.0% (VCE study scores at 40 or above). Median study score 37.","why":"First in Victoria in 2025 — the strongest VCE cohort in the state, from a school with open entry and no entrance tests."},{"name":"Mac.Robertson Girls' High School","location":"Albert Park, VIC","type":"Government selective school","known":"Victoria's selective government girls' school at Albert Park — entry by examination, Years 9 to 12.","tags":["academics"],"fact":"2025 senior result — 34.7% (VCE study scores at 40 or above). Median study score 37.","why":"Second in 2025: 34.7% of study scores at 40 or above, at a median of 37, from a cohort of 571 — the largest at this level."},{"name":"Nossal High School","location":"Berwick, VIC","type":"Government selective school","known":"Government selective school in Berwick, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 32.4% (VCE study scores at 40 or above). Median study score 37."},{"name":"Haileybury Girls College","location":"Keysborough, VIC","type":"Independent secondary school","known":"Independent secondary school in Keysborough, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 31.2% (VCE study scores at 40 or above). Median study score 36."},{"name":"Ruyton Girls' School","location":"Kew, VIC","type":"Independent secondary school","known":"Independent secondary school in Kew, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 30.9% (VCE study scores at 40 or above). Median study score 36."},{"name":"Melbourne Girls' Grammar","location":"South Yarra, VIC","type":"Independent secondary school","known":"Independent secondary school in South Yarra, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 30.4% (VCE study scores at 40 or above). Median study score 36."},{"name":"Melbourne High School","location":"South Yarra, VIC","type":"Government selective school","known":"Victoria's selective government boys' school in South Yarra — entry by examination, Years 9 to 12.","tags":["academics"],"fact":"2025 senior result — 29.9% (VCE study scores at 40 or above). Median study score 36."},{"name":"Melbourne Grammar School","location":"Melbourne, VIC","type":"Independent secondary school","known":"Independent secondary school in Melbourne, VIC — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 29.3% (VCE study scores at 40 or above). Median study score 36."},{"name":"Huntingtower School","location":"Mount Waverley, VIC","type":"Independent secondary school","known":"Independent secondary school in Mount Waverley, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 27.7% (VCE study scores at 40 or above). Median study score 36."},{"name":"Camberwell Girls' Grammar School","location":"Canterbury, VIC","type":"Independent secondary school","known":"Independent secondary school in Canterbury, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 27.5% (VCE study scores at 40 or above). Median study score 36."},{"name":"Fintona Girls' School","location":"Balwyn, VIC","type":"Independent secondary school","known":"Independent primary & secondary school in Balwyn, VIC.","tags":[],"fact":"2025 senior result — 26.8% (VCE study scores at 40 or above). Median study score 35."},{"name":"Haileybury College","location":"Keysborough, VIC","type":"Independent secondary school","known":"Independent secondary school in Keysborough, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 26.5% (VCE study scores at 40 or above). Median study score 35."},{"name":"Mount Scopus Memorial College","location":"Burwood, VIC","type":"Independent secondary school","known":"Independent secondary school in Burwood, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 25.5% (VCE study scores at 40 or above). Median study score 36."},{"name":"Suzanne Cory High School","location":"Werribee, VIC","type":"Government selective school","known":"Government selective school in Werribee, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 25.0% (VCE study scores at 40 or above). Median study score 35."},{"name":"Bialik College","location":"Hawthorn, VIC","type":"Independent secondary school","known":"Independent secondary school in Hawthorn, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 24.8% (VCE study scores at 40 or above). Median study score 36."},{"name":"Loreto Mandeville Hall","location":"Toorak, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Toorak, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 24.7% (VCE study scores at 40 or above). Median study score 36."},{"name":"Korowa Anglican Girls' School","location":"Glen Iris, VIC","type":"Independent secondary school","known":"Independent secondary school in Glen Iris, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 24.5% (VCE study scores at 40 or above). Median study score 34."},{"name":"Leibler Yavneh College","location":"Elsternwick, VIC","type":"Independent secondary school","known":"Independent secondary school in Elsternwick, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 24.1% (VCE study scores at 40 or above). Median study score 36."},{"name":"Presbyterian Ladies' College, Melbourne","location":"Burwood, VIC","type":"Independent secondary school","known":"Independent secondary school in Burwood, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 24.1% (VCE study scores at 40 or above). Median study score 35."},{"name":"Yarra Valley Grammar School","location":"Ringwood, VIC","type":"Independent secondary school","known":"Independent secondary school in Ringwood, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 23.8% (VCE study scores at 40 or above). Median study score 35."},{"name":"St Kevin's College","location":"Toorak, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Toorak, VIC — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 23.6% (VCE study scores at 40 or above). Median study score 35."},{"name":"Methodist Ladies' College","location":"Kew, VIC","type":"Independent secondary school","known":"Independent secondary school in Kew, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 23.2% (VCE study scores at 40 or above). Median study score 35."},{"name":"Firbank Grammar School","location":"Brighton, VIC","type":"Independent secondary school","known":"Independent secondary school in Brighton, VIC — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 23.0% (VCE study scores at 40 or above). Median study score 34."},{"name":"Lauriston Girls' School","location":"Armadale, VIC","type":"Independent secondary school","known":"An independent girls' school in Armadale, Melbourne, founded in 1901.","tags":[],"fact":"2025 senior result — 22.9% (VCE study scores at 40 or above). Median study score 35."},{"name":"Caulfield Grammar School","location":"St Kilda East, VIC","type":"Independent secondary school","known":"Independent secondary school in St Kilda East, VIC — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 22.6% (VCE study scores at 40 or above). Median study score 35."},{"name":"Brisbane Girls Grammar School","location":"Spring Hill, QLD","type":"Independent secondary school","known":"Independent girls' school in Spring Hill, founded in 1875 — the highest median ATAR published by any Queensland school in 2025.","tags":["academics"],"fact":"2025 senior result — 96.45 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort.","why":"The highest median ATAR published by any Queensland school in 2025: 96.45, with a fifth of its students at 99 or above."},{"name":"Whitsunday Anglican School","location":"Beaconsfield, QLD","type":"Independent secondary school","known":"Independent secondary school in Beaconsfield, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 96.0 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort.","why":"Second on published median ATAR at 96.0 — and the highest share of 99+ results in the state, 28% (a small regional cohort)."},{"name":"Brisbane Grammar School","location":"Spring Hill, QLD","type":"Independent secondary school","known":"Independent boys' school in Spring Hill, founded in 1868 — eight of its students scored the perfect 99.95 ATAR in 2025, the most in Queensland.","tags":["academics"],"fact":"2025 senior result — 95.0 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"St Aidan's Anglican Girls' School","location":"Corinda, QLD","type":"Independent secondary school","known":"Independent secondary school in Corinda, QLD — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 94.95 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Queensland Academy for Science Mathematics and Technology","location":"Toowong, QLD","type":"Government selective school","known":"Selective state academy in Toowong teaching the IB Diploma — Queensland's specialist science and mathematics school.","tags":["academics"],"fact":"2025 senior result — 94.75 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"All Hallows' School","location":"Fortitude Valley, QLD","type":"Catholic secondary school","known":"A Catholic girls' school in Brisbane, founded in 1861 by the Sisters of Mercy.","tags":[],"fact":"2025 senior result — 93.4 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Matthew Flinders Anglican College","location":"Buderim, QLD","type":"Independent secondary school","known":"Independent secondary school in Buderim, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 92.45 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Canterbury College","location":"Waterford, QLD","type":"Independent secondary school","known":"Independent secondary school in Waterford, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 91.4 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"John Paul College","location":"Daisy Hill, QLD","type":"Independent secondary school","known":"Independent secondary school in Daisy Hill, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 91.0 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Townsville Grammar School","location":"Townsville, QLD","type":"Independent secondary school","known":"Independent secondary school in Townsville, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 91.0 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"St Joseph's College, Gregory Terrace","location":"Spring Hill, QLD","type":"Catholic secondary school","known":"Catholic secondary school in Spring Hill, QLD — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 91.0 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Anglican Church Grammar School","location":"East Brisbane, QLD","type":"Independent secondary school","known":"Independent secondary school in East Brisbane, QLD — a boys' secondary school.","tags":["academics"],"fact":"2025 senior result — 90.85 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"St Peters Lutheran College","location":"Indooroopilly, QLD","type":"Independent secondary school","known":"Independent secondary school in Indooroopilly, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 90.5 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"St Margaret's Anglican Girls School","location":"Ascot, QLD","type":"Independent secondary school","known":"An Anglican girls' school in Ascot, Brisbane, founded in 1895.","tags":[],"fact":"The school does not publish a median ATAR; it is placed by standing. Year 7 to Year 12; Girls"},{"name":"Brisbane State High School","location":"South Brisbane, QLD","type":"Government selective school","known":"Queensland's flagship state school in South Brisbane — the state's best-known selective-entry government school, and its largest.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing. Year 7 to Year 12; Coed"},{"name":"Somerset College","location":"Mudgeeraba, QLD","type":"Independent secondary school","known":"Independent secondary school in Mudgeeraba, QLD — a co-educational secondary school.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing. Year 7 to Year 12; Coed"},{"name":"St Joseph's Nudgee College","location":"Boondall, QLD","type":"Catholic secondary school","known":"A Catholic boys' day and boarding school in Boondall, Brisbane, founded in 1891.","tags":[],"fact":"2025 senior result — 88.6 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"The Gap State High School","location":"The Gap, QLD","type":"Government secondary school","known":"Government secondary school in The Gap, QLD — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 86.8 (median ATAR). Median ATAR published by the school for its 2025 graduating cohort."},{"name":"Queensland Academy for Creative Industries","location":"Kelvin Grove, QLD","type":"Government selective school","known":"Government selective school in Kelvin Grove, QLD — a co-educational secondary school.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing. Year 7 to Year 12; Coed"},{"name":"Kelvin Grove State College","location":"Kelvin Grove, QLD","type":"Government secondary school","known":"Government secondary school in Kelvin Grove, QLD — a co-educational secondary school.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing. Year 7 to Year 12; Coed"},{"name":"Perth Modern School","location":"Subiaco, WA","type":"Government selective school","known":"Western Australia's only fully selective government school, in Subiaco — a record 83 of its students scored an ATAR of 99 or above in 2025.","tags":["academics"],"fact":"2025 senior result — 23 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings.","why":"First in Western Australia: its students placed in the top band in 23 of the 49 ATAR courses in 2025, and a record 83 of them scored 99 or above."},{"name":"Rossmoyne Senior High School","location":"Rossmoyne, WA","type":"Government secondary school","known":"Government secondary school in Rossmoyne, WA — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 19 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Christ Church Grammar School","location":"Claremont, WA","type":"Independent secondary school","known":"Independent secondary school in Claremont, WA — a boys' secondary school.","tags":["academics","boarding"],"fact":"2025 senior result — 17 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Methodist Ladies' College","location":"Claremont, WA","type":"Independent secondary school","known":"Independent secondary school in Claremont, WA — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 15 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Shenton College","location":"Shenton Park, WA","type":"Government secondary school","known":"Government secondary school in Shenton Park, WA — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 15 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Bob Hawke College","location":"Subiaco, WA","type":"Government secondary school","known":"Government secondary school in Subiaco, WA — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 13 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"St Hilda's Anglican School for Girls","location":"Mosman Park, WA","type":"Independent secondary school","known":"Independent secondary school in Mosman Park, WA — a girls' secondary school.","tags":["academics","boarding"],"fact":"2025 senior result — 13 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Hale School","location":"Wembley Downs, WA","type":"Independent secondary school","known":"Independent secondary school in Wembley Downs, WA — a boys' secondary school.","tags":["academics","boarding"],"fact":"2025 senior result — 13 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Willetton Senior High School","location":"Willetton, WA","type":"Government secondary school","known":"Government secondary school in Willetton, WA — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 13 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Penrhos College","location":"Como, WA","type":"Independent secondary school","known":"Independent secondary school in Como, WA — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 12 of 49 (ATAR courses with top-band students). Courses in which the school's students placed in the state's top band, from the state curriculum authority's listings."},{"name":"Wilderness School","location":"Medindie, SA","type":"Independent secondary school","known":"Independent girls' school in Medindie, Adelaide — the highest median ATAR published in South Australia in 2025, with a fifth of its students at 99 or above.","tags":["academics"],"fact":"2025 senior result — 96.7 (median ATAR). Median ATAR published by the school for its 2025 SACE cohort.","why":"The highest median ATAR published in South Australia in 2025: 96.7, with 21% of students at 99 or above."},{"name":"St Peter's Collegiate Girls' School","location":"Stonyfell, SA","type":"Independent secondary school","known":"Independent secondary school in Stonyfell, SA — a girls' secondary school.","tags":["academics"],"fact":"2025 senior result — 94.0 (median ATAR). Median ATAR published by the school for its 2025 SACE cohort."},{"name":"St Peter's College","location":"St Peters, SA","type":"Independent secondary school","known":"Independent boys' school in St Peters, Adelaide, founded in 1847 — four of its students scored the perfect 99.95 ATAR in 2025, the most in South Australia.","tags":["academics"],"fact":"2025 senior result — 91.33 (median ATAR). Median ATAR published by the school for its 2025 SACE cohort."},{"name":"Pulteney Grammar School","location":"Adelaide, SA","type":"Independent secondary school","known":"Independent secondary school in Adelaide, SA — a co-educational secondary school.","tags":["academics"],"fact":"2025 senior result — 89.2 (median ATAR). Median ATAR published by the school for its 2025 SACE cohort."},{"name":"Walford Anglican School for Girls","location":"Hyde Park, SA","type":"Independent secondary school","known":"Independent secondary school in Hyde Park, SA — a girls' secondary school.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing — 12% of its 2025 students scored an ATAR of 99 or above, the third-highest share in the state. Year 7 to Year 12; Girls"},{"name":"Glenunga International High School","location":"Glenunga, SA","type":"Government secondary school","known":"Government school in Glenunga, Adelaide — South Australia's best-known public school for the IB Diploma.","tags":["academics"],"fact":"2025 senior result — 85.2 (median ATAR). Median ATAR published by the school for its 2025 SACE cohort."},{"name":"Pembroke School","location":"Kensington Park, SA","type":"Independent secondary school","known":"Independent secondary school in Kensington Park, SA — a co-educational secondary school.","tags":["academics"],"fact":"The school does not publish a median ATAR; it is placed by standing among Adelaide's leading independent schools. Year 7 to Year 12; Coed"},{"name":"Narrabundah College","location":"Griffith, ACT","type":"Government secondary school","known":"Government senior college in Canberra for Years 11 and 12 — the ACT's best-known school for ATAR and IB results.","tags":["academics"],"fact":"A government senior college for Years 11 and 12 only — the whole school is built around senior results. Coed","why":"The ACT's best-known senior college — a government school for Years 11 and 12 only, built entirely around senior results."},{"name":"Canberra Grammar School","location":"Red Hill, ACT","type":"Independent secondary school","known":"Independent school in Red Hill, Canberra, founded in 1929 — the ACT's leading independent school.","tags":["academics"],"fact":"Year 7 to Year 12; Coed. The territory publishes no school-by-school senior results table."},{"name":"Radford College","location":"Bruce, ACT","type":"Independent secondary school","known":"Independent secondary school in Bruce, ACT — a co-educational secondary school.","tags":["academics"],"fact":"Year 7 to Year 12; Coed. The territory publishes no school-by-school senior results table."},{"name":"The Hutchins School","location":"Sandy Bay, TAS","type":"Independent secondary school","known":"Independent boys' school in Sandy Bay, Hobart, founded in 1846 — one of Australia's oldest schools.","tags":["academics"],"fact":"Year 7 to Year 12; Boys. Tasmania publishes no school-by-school senior results table."},{"name":"The Friends' School","location":"North Hobart, TAS","type":"Independent secondary school","known":"Independent Quaker school in North Hobart, founded in 1887 — Tasmania's largest independent school.","tags":["academics"],"fact":"Year 7 to Year 12; Coed. Tasmania publishes no school-by-school senior results table."},{"name":"Darwin High School","location":"Darwin, NT","type":"Government secondary school","known":"Government school on Bullocky Point, Darwin — the Northern Territory's best-known senior school.","tags":["academics"],"fact":"Senior secondary schooling in Darwin; Coed. The territory publishes no school-by-school senior results table."},{"name":"Casuarina Senior College","location":"Casuarina, NT","type":"Government secondary school","known":"Government senior college in Darwin's northern suburbs, specialising in Years 10 to 12.","tags":["academics"],"fact":"Senior secondary schooling in Darwin; Coed. The territory publishes no school-by-school senior results table."}];

const CANADA_HIGH_SCHOOLS = [{"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"why":"Tops this block with a published report-card score of 10.0 out of 10.","fact":"Grades: JK-12","score":10,"stats":{"students":708}},{"name":"Southridge School","location":"Surrey, British Columbia","type":"Independent school","known":"Independent school in Surrey, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":10},{"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":["boarding"],"fact":"Grades: 9-12","score":9.8},{"name":"Meadowridge School","location":"Maple Ridge, British Columbia","type":"Independent school","known":"Independent school in Maple Ridge, British Columbia, covering grades Junior Kindergarten to Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten to Grade 12","score":9.4},{"name":"St. George's School","location":"Vancouver, British Columbia","type":"Independent school","known":"A boys' day and boarding school in Vancouver, founded in 1930.","tags":["boarding"],"fact":"Grades: K-12","score":9.4,"stats":{"students":1151,"campus":"Two campuses in Dunbar, Vancouver"}},{"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12","score":9.2},{"name":"Mulgrave School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12","score":9.2},{"name":"Southpointe Academy","location":"Tsawwassen, British Columbia","type":"Independent school","known":"Independent school in Tsawwassen, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":9.1},{"name":"King David High School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 8-12.","tags":[],"fact":"Grades: 8-12","score":8.7},{"name":"Glenlyon Norfolk School","location":"Victoria, British Columbia","type":"Independent school","known":"A day and boarding school in Victoria, British Columbia; an IB World School.","tags":["boarding"],"fact":"Grades: JK-12","score":8.4},{"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12","score":7.9},{"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia","type":"Independent school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":["boarding"],"fact":"Grades: 8-12","score":7.4,"stats":{"students":550,"campus":"Wooded 270-acre campus at Shawnigan Lake"}},{"name":"Queen Margaret's School","location":"Duncan, British Columbia","type":"Independent school","known":"A girls' day and boarding school in Duncan, British Columbia, founded in 1921.","tags":["boarding"],"fact":"Grades: Day Grades: Preschool-Grade 12, Boarding: Grades 8-12"},{"name":"Island Pacific School","location":"Bowen Island, British Columbia","type":"Independent school","known":"Independent school in Bowen Island, British Columbia, covering grades 6-9.","tags":[],"fact":"Grades: 6-9"},{"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"Grades: JrK3-Grade 12"},{"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Fraser Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 1-12.","tags":[],"fact":"Grades: 1-12"},{"name":"Kenneth Gordon Maplewood School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"why":"Tops this block with a published report-card score of 9.6 out of 10.","fact":"Grades: K-12","score":9.6},{"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"Grades: 7-12","score":9.5},{"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":8.4},{"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":6.2},{"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"Grades: Preschool to Grade 12","stats":{"students":388}},{"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":["boarding"],"fact":"Grades: 9-12"},{"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":["boarding"],"why":"Placed first in this block on boarding provision and longevity — founded in 1820.","fact":"Grades: K-12"},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":["boarding"],"fact":"Grades: 2 year-old Childcare to grade 12"},{"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Agincourt Collegiate Institute","location":"Agincourt, Ontario","type":"Public secondary school","known":"Public secondary school in Agincourt, Ontario, covering grades 9-12.","tags":[],"why":"Tops this block with a published report-card score of 8.4 out of 10.","fact":"Grades 9-12; Toronto DSB","score":8.4,"stats":{"students":1460}},{"name":"Corpus Christi Catholic Secondary School","location":"Burlington, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Burlington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton CDSB","score":8.1,"stats":{"students":1140}},{"name":"Belle River District High School","location":"Belle River, Ontario","type":"Public secondary school","known":"Public secondary school in Belle River, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Greater Essex County DSB","score":7.7},{"name":"Aldershot High School","location":"Burlington, Ontario","type":"Public secondary school","known":"Public secondary school in Burlington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton DSB","score":7.6},{"name":"Almonte District High School","location":"Almonte, Ontario","type":"Public secondary school","known":"Public secondary school in Almonte, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB","score":7.3},{"name":"J Clarke Richardson Collegiate Institute","location":"Ajax, Ontario","type":"Public secondary school","known":"Public secondary school in Ajax, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB","score":7.2},{"name":"Mayfield Secondary School","location":"Caledon, Ontario","type":"Public secondary school","known":"Public secondary school in Caledon, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Peel DSB","score":7.2},{"name":"Acton District School","location":"Acton, Ontario","type":"Public secondary school","known":"Public secondary school in Acton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton DSB","score":7},{"name":"Ancaster High School","location":"Ancaster, Ontario","type":"Public secondary school","known":"Public secondary school in Ancaster, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hamilton-Wentworth DSB","score":7},{"name":"AYSP/Brampton Centennial S.S.","location":"Brampton, Ontario","type":"Public secondary school","known":"Public secondary school in Brampton, Ontario.","tags":[],"fact":"Grades No Grades Applicable; Peel DSB","score":7},{"name":"Barrie North Collegiate Institute","location":"Barrie, Ontario","type":"Public secondary school","known":"Public secondary school in Barrie, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB","score":7},{"name":"Glengarry District High School","location":"Alexandria, Ontario","type":"Public secondary school","known":"Public secondary school in Alexandria, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB","score":7},{"name":"Assumption College School High School","location":"Brantford, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Brantford, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Brant Haldimand Norfolk CDSB","score":6.9},{"name":"Brockville Collegiate Institute","location":"Brockville, Ontario","type":"Public secondary school","known":"Public secondary school in Brockville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB","score":6.9},{"name":"Northern Lakes High School","location":"Atikokan, Ontario","type":"Public secondary school","known":"Public secondary school in Atikokan, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Rainy River DSB","score":6.8},{"name":"Arnprior District High School","location":"Arnprior, Ontario","type":"Public secondary school","known":"Public secondary school in Arnprior, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Renfrew County DSB","score":6.7},{"name":"Bracebridge and Muskoka Lakes Secondary School","location":"Bracebridge, Ontario","type":"Public secondary school","known":"Public secondary school in Bracebridge, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Trillium Lakelands DSB","score":6.7},{"name":"Humberview Secondary School","location":"Bolton, Ontario","type":"Public secondary school","known":"Public secondary school in Bolton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Peel DSB","score":6.6},{"name":"Bowmanville High School","location":"Bowmanville, Ontario","type":"Public secondary school","known":"Public secondary school in Bowmanville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB","score":6.4},{"name":"Medway High School","location":"Arva, Ontario","type":"Public secondary school","known":"Public secondary school in Arva, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Thames Valley DSB","score":6.3},{"name":"Banting Memorial High School","location":"Alliston, Ontario","type":"Public secondary school","known":"Public secondary school in Alliston, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB","score":6.1},{"name":"North Star High School","location":"Amherstburg, Ontario","type":"Public secondary school","known":"Public secondary school in Amherstburg, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Greater Essex County DSB","score":5.9},{"name":"Waterloo-Oxford District Secondary School","location":"Baden, Ontario","type":"Public secondary school","known":"Public secondary school in Baden, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Waterloo Region DSB","score":5.9},{"name":"Bradford District High School","location":"Bradford, Ontario","type":"Public secondary school","known":"Public secondary school in Bradford, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB","score":5.8},{"name":"Bayside Secondary School","location":"Belleville, Ontario","type":"Public secondary school","known":"Public secondary school in Belleville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hastings & Prince Edward DSB","score":5.7},{"name":"East Northumberland Secondary School","location":"Brighton, Ontario","type":"Public secondary school","known":"Public secondary school in Brighton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB","score":5.7},{"name":"Ajax High School","location":"Ajax, Ontario","type":"Public secondary school","known":"Public secondary school in Ajax, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB","score":5.4},{"name":"Robert F Hall Catholic Secondary School","location":"Caledon East, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Caledon East, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Dufferin-Peel CDSB","score":5.4},{"name":"AYSP/Bramalea S.S.","location":"Brampton, Ontario","type":"Public secondary school","known":"Public secondary school in Brampton, Ontario.","tags":[],"fact":"Grades No Grades Applicable; Peel DSB","score":5},{"name":"Nottawasaga Pines Secondary School","location":"Angus, Ontario","type":"Public secondary school","known":"Public secondary school in Angus, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB","score":5},{"name":"Blenheim District High School","location":"Blenheim, Ontario","type":"Public secondary school","known":"Public secondary school in Blenheim, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Lambton Kent DSB","score":4.8},{"name":"East Elgin Secondary School","location":"Aylmer, Ontario","type":"Public secondary school","known":"Public secondary school in Aylmer, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Thames Valley DSB","score":4.6},{"name":"Brock High School","location":"Cannington, Ontario","type":"Public secondary school","known":"Public secondary school in Cannington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB","score":4.5},{"name":"Tagwi Secondary School","location":"Avonmore, Ontario","type":"Public secondary school","known":"Public secondary school in Avonmore, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB","score":4.4},{"name":"Madawaska Valley District School - Secondary District High School","location":"Barry's Bay, Ontario","type":"Public secondary school","known":"Public secondary school in Barry's Bay, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Renfrew County DSB","score":4.3},{"name":"W C Eaket Secondary School","location":"Blind River, Ontario","type":"Public secondary school","known":"Public secondary school in Blind River, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Algoma DSB","score":4.1},{"name":"Athens District High School","location":"Athens, Ontario","type":"Public secondary school","known":"Public secondary school in Athens, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB","score":3.9},{"name":"North Hastings High School","location":"Bancroft, Ontario","type":"Public secondary school","known":"Public secondary school in Bancroft, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hastings & Prince Edward DSB","score":3.5},{"name":"Pickering College","location":"Newmarket, Ontario","type":"Independent school","known":"A day and boarding school in Newmarket, Ontario, founded in 1842.","tags":["boarding"],"fact":"Grades: K-12"},{"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":["boarding"],"fact":"Grades: Pre-Kindergarten to Grade 12"},{"name":"Lakefield College School","location":"Lakefield, Ontario","type":"Independent school","known":"A day and boarding school in Ontario founded in 1879, known for its lakeside campus and outdoor education.","tags":["boarding"],"fact":"Grades: 9-12"},{"name":"Ridley College","location":"St. Catharines, Ontario","type":"Independent school","known":"Independent school in St. Catharines, Ontario, covering grades JK to Grade 12 (PG).","tags":["boarding"],"fact":"Grades: JK to Grade 12 (PG)","stats":{"students":883}},{"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":["boarding"],"fact":"Grades: 3 to 12"},{"name":"Havergal College","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day and boarding school in Toronto, founded in 1894.","tags":["boarding"],"fact":"Grades: K-12","stats":{"students":1050,"campus":"22-acre campus in Toronto"}},{"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":"Grades: JK-12","stats":{"students":910}},{"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":["boarding"],"fact":"Grades: 7-12","stats":{"students":803,"campus":"60-acre campus on Lake Ontario in Oakville","facilities":"Arena, playing fields, tennis courts, 20m swimming pool"}},{"name":"Elmwood School","location":"Ottawa, Ontario","type":"Independent school","known":"A girls' day school in Ottawa, founded in 1915.","tags":["boarding"],"fact":"Grades: K-12"},{"name":"Rosseau Lake College","location":"Rosseau, Ontario","type":"Independent school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"Hillfield Strathallan College","location":"Hamilton, Ontario","type":"Independent school","known":"Independent school in Hamilton, Ontario, covering grades PreK-12, Montessori aged 1.8 -9.","tags":[],"fact":"Grades: PreK-12, Montessori aged 1.8 -9"},{"name":"Crescent School","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day school in Toronto, founded in 1913.","tags":[],"fact":"Grades: 3-12"},{"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Grades: Preschool (age 2) - Grade 12"},{"name":"Holy Trinity School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Greenwood College School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"ACCESS Program","location":"Aurora, Ontario","type":"Public secondary school","known":"Public secondary school in Aurora, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; York Region DSB"},{"name":"Frontenac Youth Services","location":"Bowmanvill, Ontario","type":"Public secondary school","known":"Public secondary school in Bowmanvill, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB"},{"name":"Kingsway College School","location":"Etobicoke, Ontario","type":"Independent school","known":"Independent school in Etobicoke, Ontario, covering grades JK to Grade 12.","tags":[],"fact":"Grades: JK to Grade 12"},{"name":"Lauremont School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades 18 Months to Grade 12.","tags":[],"fact":"Grades: 18 Months to Grade 12"},{"name":"Lycée Français de Toronto","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 1/2 - Grade 12.","tags":[],"fact":"Grades: Age 2 1/2 - Grade 12"},{"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"why":"Tops this block with a published report-card score of 9.9 out of 10.","fact":"Grades: K-11","score":9.9},{"name":"The Study","location":"Montreal, Quebec","type":"Independent school","known":"A girls' day school in Montreal, founded in 1915.","tags":[],"fact":"Grades: K-11","score":9.9},{"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"Stanstead College","location":"Stanstead, Quebec","type":"Independent school","known":"A day and boarding school in Stanstead, Quebec, founded in 1872.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"Grades: K-12"},{"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Grades: K-12","stats":{"students":580}},{"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"The Sacred Heart School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"West Island College Montreal","location":"Dollard des Ormeaux, Quebec","type":"Independent school","known":"Independent school in Dollard des Ormeaux, Quebec, covering grades 7-11.","tags":[],"fact":"Grades: 7-11"},{"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":["boarding"],"fact":"Grades: 6-12"},{"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage","boarding"],"why":"The oldest school on this list — founded in 1788.","fact":"Grades: 6-12"},{"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Grades: Jr. Primary - Grade 12"},{"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Grades: Preschool & Pre-Primary-Grade 12"},{"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades: K-9"}];

const CANADA_PRIVATE_SCHOOLS = [{"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"why":"Tops this block with a published report-card score of 10.0 out of 10.","fact":"Grades: JK-12","score":10,"stats":{"students":708}},{"name":"Southridge School","location":"Surrey, British Columbia","type":"Independent school","known":"Independent school in Surrey, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":10},{"name":"West Point Grey Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades Junior Kindergarten-Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten-Grade 12","score":10,"stats":{"students":927}},{"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":["boarding"],"fact":"Grades: 9-12","score":9.8},{"name":"York House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1932.","tags":[],"fact":"Grades: JK - Grade 12","score":9.6,"stats":{"students":656}},{"name":"Meadowridge School","location":"Maple Ridge, British Columbia","type":"Independent school","known":"Independent school in Maple Ridge, British Columbia, covering grades Junior Kindergarten to Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten to Grade 12","score":9.4},{"name":"St. George's School","location":"Vancouver, British Columbia","type":"Independent school","known":"A boys' day and boarding school in Vancouver, founded in 1930.","tags":["boarding"],"fact":"Grades: K-12","score":9.4,"stats":{"students":1151,"campus":"Two campuses in Dunbar, Vancouver"}},{"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12","score":9.2},{"name":"Mulgrave School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12","score":9.2},{"name":"Southpointe Academy","location":"Tsawwassen, British Columbia","type":"Independent school","known":"Independent school in Tsawwassen, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":9.1},{"name":"King David High School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 8-12.","tags":[],"fact":"Grades: 8-12","score":8.7},{"name":"Stratford Hall","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":8.7,"stats":{"students":540}},{"name":"St. John's School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades JK-Grade 12.","tags":[],"fact":"Grades: JK-Grade 12","score":8.6,"stats":{"students":500}},{"name":"Glenlyon Norfolk School","location":"Victoria, British Columbia","type":"Independent school","known":"A day and boarding school in Victoria, British Columbia; an IB World School.","tags":["boarding"],"fact":"Grades: JK-12","score":8.4},{"name":"St. Michaels University School","location":"Victoria, British Columbia","type":"Independent school","known":"Independent school in Victoria, British Columbia, covering grades JK-12.","tags":["boarding"],"fact":"Grades: JK-12","score":8.1},{"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12","score":7.9},{"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia","type":"Independent school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":["boarding"],"fact":"Grades: 8-12","score":7.4,"stats":{"students":550,"campus":"Wooded 270-acre campus at Shawnigan Lake"}},{"name":"Queen Margaret's School","location":"Duncan, British Columbia","type":"Independent school","known":"A girls' day and boarding school in Duncan, British Columbia, founded in 1921.","tags":["boarding"],"fact":"Grades: Day Grades: Preschool-Grade 12, Boarding: Grades 8-12"},{"name":"Island Pacific School","location":"Bowen Island, British Columbia","type":"Independent school","known":"Independent school in Bowen Island, British Columbia, covering grades 6-9.","tags":[],"fact":"Grades: 6-9"},{"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"Grades: JrK3-Grade 12"},{"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Fraser Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 1-12.","tags":[],"fact":"Grades: 1-12"},{"name":"Kenneth Gordon Maplewood School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Urban Academy","location":"New Westminster, British Columbia","type":"Independent school","known":"Independent school in New Westminster, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Vancouver Talmud Torah","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades Preschool - 7.","tags":[],"fact":"Grades: Preschool - 7"},{"name":"Calgary French & International School","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta profile | website.","tags":[],"why":"Tops this block with a published report-card score of 9.6 out of 10.","fact":"Grades:","score":9.6},{"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":9.6},{"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"Grades: 7-12","score":9.5},{"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":8.4},{"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12","score":6.2},{"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"Grades: Preschool to Grade 12","stats":{"students":388}},{"name":"River Valley School","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades pre-Junior Kindergarten - Grade 6.","tags":[],"fact":"Grades: pre-Junior Kindergarten - Grade 6"},{"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":["boarding"],"fact":"Grades: 9-12"},{"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":["boarding"],"why":"Placed first in this block on boarding provision and longevity — founded in 1820.","fact":"Grades: K-12"},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":["boarding"],"fact":"Grades: 2 year-old Childcare to grade 12"},{"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Upper Canada College","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day and boarding school in Toronto, founded in 1829, among Canada's oldest schools.","tags":["heritage","boarding"],"why":"Placed first in this block on boarding provision and longevity — founded in 1829.","fact":"Grades: JK-12","stats":{"students":1280,"campus":"35-acre Forest Hill campus in Toronto","facilities":"Double-pad arena, track, robotics innovation lab"}},{"name":"Pickering College","location":"Newmarket, Ontario","type":"Independent school","known":"A day and boarding school in Newmarket, Ontario, founded in 1842.","tags":["boarding"],"fact":"Grades: K-12"},{"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":["boarding"],"fact":"Grades: Pre-Kindergarten to Grade 12"},{"name":"Trinity College School","location":"Port Hope, Ontario","type":"Independent school","known":"A day and boarding school in Port Hope, Ontario, founded in 1865.","tags":["boarding"],"fact":"Grades: 5-12","stats":{"students":580}},{"name":"The Bishop Strachan School","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto founded in 1867; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":"Grades: K-12","stats":{"students":950}},{"name":"Trafalgar Castle School","location":"Whitby, Ontario","type":"Independent school","known":"A girls' day and boarding school in Whitby, Ontario, founded in 1874.","tags":["boarding"],"fact":"Grades: 4-12"},{"name":"Lakefield College School","location":"Lakefield, Ontario","type":"Independent school","known":"A day and boarding school in Ontario founded in 1879, known for its lakeside campus and outdoor education.","tags":["boarding"],"fact":"Grades: 9-12"},{"name":"Ridley College","location":"St. Catharines, Ontario","type":"Independent school","known":"Independent school in St. Catharines, Ontario, covering grades JK to Grade 12 (PG).","tags":["boarding"],"fact":"Grades: JK to Grade 12 (PG)","stats":{"students":883}},{"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":["boarding"],"fact":"Grades: 3 to 12"},{"name":"Havergal College","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day and boarding school in Toronto, founded in 1894.","tags":["boarding"],"fact":"Grades: K-12","stats":{"students":1050,"campus":"22-acre campus in Toronto"}},{"name":"St. Andrew's College","location":"Aurora, Ontario","type":"Independent school","known":"A boys' day and boarding school in Aurora, Ontario, founded in 1899.","tags":["boarding"],"fact":"Grades: 5-12","stats":{"students":660}},{"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":"Grades: JK-12","stats":{"students":910}},{"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":["boarding"],"fact":"Grades: 7-12","stats":{"students":803,"campus":"60-acre campus on Lake Ontario in Oakville","facilities":"Arena, playing fields, tennis courts, 20m swimming pool"}},{"name":"Elmwood School","location":"Ottawa, Ontario","type":"Independent school","known":"A girls' day school in Ottawa, founded in 1915.","tags":["boarding"],"fact":"Grades: K-12"},{"name":"Rosseau Lake College","location":"Rosseau, Ontario","type":"Independent school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"St. Mildred's-Lightbourn School","location":"Oakville, Ontario","type":"Independent school","known":"Independent school in Oakville, Ontario, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Hillfield Strathallan College","location":"Hamilton, Ontario","type":"Independent school","known":"Independent school in Hamilton, Ontario, covering grades PreK-12, Montessori aged 1.8 -9.","tags":[],"fact":"Grades: PreK-12, Montessori aged 1.8 -9"},{"name":"St. Clement's School","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day school in Toronto, founded in 1901.","tags":[],"fact":"Grades: 1-12"},{"name":"University of Toronto Schools","location":"Toronto, Ontario","type":"Independent school","known":"A laboratory school affiliated with the University of Toronto, founded in 1910.","tags":[],"fact":"Grades: 7-12"},{"name":"Crescent School","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day school in Toronto, founded in 1913.","tags":[],"fact":"Grades: 3-12"},{"name":"Royal St. George's College","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 3-12.","tags":[],"fact":"Grades: 3-12"},{"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Grades: Preschool (age 2) - Grade 12"},{"name":"TFS - Canada's International School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 - Grade 12.","tags":[],"fact":"Grades: Age 2 - Grade 12","stats":{"students":1500}},{"name":"The York School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12","stats":{"students":755}},{"name":"Holy Trinity School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Greenwood College School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"Heritage Community Christian School","location":"Addison, Ontario","type":"Private school","known":"Private school in Addison, Ontario.","tags":[],"fact":"Elem/Sec; Offers credits toward the Ontario Secondary School Diploma (OSSD)"},{"name":"Kingsway College School","location":"Etobicoke, Ontario","type":"Independent school","known":"Independent school in Etobicoke, Ontario, covering grades JK to Grade 12.","tags":[],"fact":"Grades: JK to Grade 12"},{"name":"Lauremont School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades 18 Months to Grade 12.","tags":[],"fact":"Grades: 18 Months to Grade 12"},{"name":"Lycée Français de Toronto","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 1/2 - Grade 12.","tags":[],"fact":"Grades: Age 2 1/2 - Grade 12"},{"name":"St. Anne's School","location":"Aurora, Ontario","type":"Independent school","known":"Independent school in Aurora, Ontario profile | website.","tags":[],"fact":"Grades:"},{"name":"St. John's-Kilmarnock School","location":"Waterloo Region (Breslau), Ontario","type":"Independent school","known":"Independent school in Waterloo Region (Breslau), Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"The Country Day School","location":"King, Ontario","type":"Independent school","known":"Independent school in King, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"The Leo Baeck Day School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario profile | website.","tags":[],"fact":"Grades:"},{"name":"The Sterling Hall School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8","stats":{"ratio":"7:1"}},{"name":"Kempenfelt Bay School","location":"Innisfil, Ontario","type":"Independent school","known":"Independent school in Innisfil, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Bannockburn Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Toddler-Grade 6.","tags":[],"fact":"Grades: Toddler-Grade 6"},{"name":"Brackendale Montessori","location":"Ajax, Ontario","type":"Private school","known":"Private school in Ajax, Ontario.","tags":[],"fact":"Elementary"},{"name":"Exceptional Learning Centre","location":"Ajax, Ontario","type":"Private school","known":"Private school in Ajax, Ontario.","tags":[],"fact":"Elementary"},{"name":"Lakeview Montessori School","location":"Tecumseh, Ontario","type":"Independent school","known":"Independent school in Tecumseh, Ontario, covering grades Infant - 8.","tags":[],"fact":"Grades: Infant - 8"},{"name":"Matthews Hall","location":"London, Ontario","type":"Independent school","known":"Independent school in London, Ontario, covering grades JK-8.","tags":[],"fact":"Grades: JK-8"},{"name":"Montcrest School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Netivot HaTorah Day School","location":"Thornhill, Ontario","type":"Independent school","known":"Independent school in Thornhill, Ontario, covering grades Pre-Nursery - 8.","tags":[],"fact":"Grades: Pre-Nursery - 8"},{"name":"Paul Penna Downtown Jewish Day School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Robbins Hebrew Academy","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Nursery-8.","tags":[],"fact":"Grades: Nursery-8"},{"name":"The Mabin School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades JK-6.","tags":[],"fact":"Grades: JK-6"},{"name":"The Rosedale Day School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"why":"Tops this block with a published report-card score of 9.9 out of 10.","fact":"Grades: K-11","score":9.9},{"name":"The Study","location":"Montreal, Quebec","type":"Independent school","known":"A girls' day school in Montreal, founded in 1915.","tags":[],"fact":"Grades: K-11","score":9.9},{"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"Stanstead College","location":"Stanstead, Quebec","type":"Independent school","known":"A day and boarding school in Stanstead, Quebec, founded in 1872.","tags":["boarding"],"fact":"Grades: 7-12"},{"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"Grades: K-12"},{"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Grades: K-12","stats":{"students":580}},{"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"The Sacred Heart School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"West Island College Montreal","location":"Dollard des Ormeaux, Quebec","type":"Independent school","known":"Independent school in Dollard des Ormeaux, Quebec, covering grades 7-11.","tags":[],"fact":"Grades: 7-11"},{"name":"Academie Solomon Schechter Academy","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades Junior PreK-6.","tags":[],"fact":"Grades: Junior PreK-6"},{"name":"The Priory School","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-6.","tags":[],"fact":"Grades: K-6"},{"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":["boarding"],"fact":"Grades: 6-12"},{"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage","boarding"],"why":"The oldest school on this list — founded in 1788.","fact":"Grades: 6-12"},{"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Grades: Jr. Primary - Grade 12"},{"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Grades: Preschool & Pre-Primary-Grade 12"},{"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades: K-9"}];

const UK_GRAMMAR_SCHOOLS = [{"name":"Queen Elizabeth's School, Barnet","location":"Barnet, London","type":"Grammar school · Boys","known":"A boys' grammar school in Barnet, founded in 1573 by Queen Elizabeth I.","tags":["academics","heritage"],"fact":"The school's Eric Shearly Memorial Hall is named after a former pupil and master who dedicated 76 years of his life to Queen Elizabeth's.","city":"Barnet","region":"London","a8":85.6,"aps":52.7,"why":"The highest A-level average points of any grammar school in England (52.7), with Attainment 8 of 85.6.","stats":{"students":1321,"ratio":"15.85:1","campus":"30-acre campus on Queen's Road, Barnet, on the edge of the Green Belt","facilities":"Swimming pool (25m, 8 lanes), Multi-purpose sports hall, Science laboratories, Music rooms, Concert/assembly hall"}},{"name":"Wilson's School","location":"Wallington, London","type":"Grammar school · Boys","known":"A boys' grammar school in Wallington, south London — its Attainment 8 of 86.9 is the second-highest in England.","tags":["academics"],"fact":"During the Second World War Wilson's was evacuated to a camp school at Itchingfield in Sussex, and for the only period in its history it became a boarding school.","city":"Wallington","region":"London","a8":86.9,"aps":50.6,"why":"Attainment 8 of 86.9 — the second-highest in England — and A-level average points of 50.6.","stats":{"students":1327,"ratio":"16.2:1","campus":"Wallington site occupied since 1975, built partly on the site of the former Croydon Airport","facilities":"Sports hall, Gymnasium, Lecture theatre, Astroturf pitches, Cricket nets, Music centre (Britton Centre)"}},{"name":"The Tiffin Girls' School","location":"Kingston upon Thames, London","type":"Grammar school · Girls","known":"Selective state grammar school in Kingston upon Thames for girls aged 11–18.","tags":["academics"],"fact":"Founded in 1880, The Tiffin Girls' School is now in its 146th year and has more than 350 students in its sixth form.","city":"Kingston upon Thames","region":"London","a8":85.3,"aps":49.6,"why":"Attainment 8 of 85.3, third-highest in England, with A-level average points of 49.6.","stats":{"students":1267,"ratio":"17.72:1","facilities":"Sports centre (opened 2022), Dance studio, Lecture/drama theatre, Music suite, Astroturf pitch, Science laboratories (13)"}},{"name":"St Olave's and St Saviour's Grammar School","location":"Orpington, London","type":"Grammar school · Boys","known":"Selective state grammar school in Orpington, Bromley for boys aged 11–18.","tags":["academics"],"fact":"St Olave's received its royal charter in 1571 and stood in Southwark for nearly 400 years before moving to Orpington in 1968.","city":"Orpington","region":"London","a8":83.6,"aps":50.3,"why":"Attainment 8 of 83.6 and the fifth-highest A-level average points of any grammar school (50.3).","stats":{"students":1084,"ratio":"17.83:1","campus":"Grade II listed buildings set within 20 acres of greenery in Orpington","facilities":"Floodlit all-weather pitch, Sports halls, Gymnasium, Cricket nets, Tennis courts, Eton Fives courts"}},{"name":"The Henrietta Barnett School","location":"Hampstead Garden Suburb, London","type":"Grammar school · Girls","known":"A girls' grammar school in Hampstead Garden Suburb, founded in 1911.","tags":["academics"],"fact":"The school was founded in 1911 by Dame Henrietta Barnett, the social reformer who created Hampstead Garden Suburb, where the school still stands.","city":"Hampstead Garden Suburb","region":"London","a8":87.3,"aps":48.6,"why":"The highest Attainment 8 in England — 87.3 in the latest final tables.","stats":{"students":812,"ratio":"15.68:1","campus":"Grade II* listed Lutyens-designed buildings around Central Square in Hampstead Garden Suburb","facilities":"Science laboratories, Sports courts, Art studios, Music and drama wing, Library, Multi-use games area"}},{"name":"Pate's Grammar School","location":"Cheltenham, Gloucestershire","type":"Grammar school · Mixed","known":"Selective state grammar school in Cheltenham, Gloucestershire for mixed aged 11–18.","tags":["academics"],"fact":"The present school was created in 1986 when Pate's Grammar School for Girls left its Albert Road site to merge with the boys' grammar school at Princess Elizabeth Way.","city":"Cheltenham","region":"Gloucestershire","a8":82.7,"aps":50.8,"why":"The third-highest A-level average points of any grammar school (50.8), with Attainment 8 of 82.7.","stats":{"students":1288,"ratio":"16.66:1","campus":"Spacious modern campus in west Cheltenham with extensive sports fields","facilities":"Sports centre, Astroturf hockey pitch, Climbing wall, Fitness suite, Performing arts building, Cricket nets"}},{"name":"Colchester Royal Grammar School","location":"Colchester, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Colchester, Essex for boys aged 11–18.","tags":["academics","boarding"],"fact":"CRGS is one of very few state boarding grammar schools: around 30 sixth-form boarders live in two houses on the site.","city":"Colchester","region":"Essex","a8":82.1,"aps":51.3,"why":"The second-highest A-level average points of any grammar school (51.3).","stats":{"students":1073,"ratio":"15.97:1","campus":"Secured grounds full of trees and mature gardens half a mile from Colchester city centre, with extensive playing fields a short walk away","facilities":"Boarding (sixth form), Outdoor heated swimming pool, Sports hall, Fitness suite, Science laboratories, Library"}},{"name":"King Edward VI Grammar School, Chelmsford","location":"Chelmsford, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Chelmsford, Essex for mixed aged 11–18.","tags":["academics"],"fact":"The school has formed part of the history of Chelmsford since its foundation in 1551 under King Edward VI, whose name it still bears.","city":"Chelmsford","region":"Essex","a8":83.3,"aps":49.1,"why":"Attainment 8 of 83.3 with A-level average points of 49.1.","stats":{"students":1153,"ratio":"17.65:1","campus":"Broomfield Road site in Chelmsford, with 30-acre playing fields at Bedford Fields in Broomfield","facilities":"Sports hall, Theatre, Music school with concert hall and recording studio, Dance studio, Tennis courts, Science laboratories"}},{"name":"Reading School","location":"Reading, Berkshire","type":"Grammar school · Boys","known":"A boys' grammar school in Reading, founded in 1125 as part of Reading Abbey, among England's oldest schools.","tags":["academics","heritage","boarding"],"fact":"Reading School describes itself in its own published annual report as the only state school offering boys' lacrosse.","city":"Reading","region":"Berkshire","a8":83,"aps":49,"why":"Attainment 8 of 83.0 — and one of the few grammar schools in England with boarders.","stats":{"students":1138,"ratio":"16.04:1","campus":"Erleigh Road site centred on Grade II listed buildings, including the main building, the chapel and South House","facilities":"Boarding, Chapel, Fitness suite, Gymnasium, Science centre, Music school"}},{"name":"Altrincham Grammar School for Girls","location":"Altrincham, Greater Manchester","type":"Grammar school · Girls","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":["academics"],"fact":"The school has doubled as a film set: the BBC filmed the CBBC series All at Sea in its Main Hall, and Netflix used the school as a location for its series Safe.","city":"Altrincham","region":"Greater Manchester","a8":80.6,"aps":48.9,"why":"Attainment 8 of 80.6 with A-level average points of 48.9, in the Trafford selective system.","stats":{"students":1381,"ratio":"17.37:1","campus":"Spread across three sites a few minutes apart in Bowdon, Altrincham","facilities":"Sports hall (four-court), Dance studio, All-weather hockey pitches, Netball and tennis courts, Science laboratories, Library"}},{"name":"Nonsuch High School for Girls","location":"Cheam, London","type":"Grammar school · Girls","known":"Selective state grammar school in Sutton for girls aged 11–18.","tags":["academics"],"fact":"The school opened in May 1938 and is named after Nonsuch Palace, the 'unequalled' palace Henry VIII built 400 years earlier, beside whose park it stands.","city":"Cheam","region":"London","a8":80.5,"aps":47.8,"stats":{"students":1494,"ratio":"18.17:1","campus":"22 acres of grounds on the edge of Nonsuch Park, Cheam","facilities":"Indoor swimming pool (25m), Sports hall, Floodlit astroturf pitch, Dance studio, Science laboratories (13), Astronomy dome"}},{"name":"King Edward VI School","location":"Stratford-upon-Avon, Warwickshire","type":"Grammar school · Boys","known":"A boys' grammar school in Stratford-upon-Avon, refounded in 1553 and long associated with William Shakespeare, who is believed to have studied there.","tags":["academics","heritage"],"fact":"William Shakespeare is believed to have attended the school between about the ages of seven and fourteen, and since 1893 pupils have processed through the town each year to lay flowers on his grave at Holy Trinity Church.","city":"Stratford-upon-Avon","region":"Warwickshire","a8":83.3,"aps":46.4,"stats":{"students":879,"ratio":"17.54:1","campus":"Historic Church Street site in Stratford-upon-Avon, including the 15th-century Guildhall and Guild Chapel, with 20 acres of sports grounds","facilities":"Cricket squares, Rugby pitches, Running track, Science building, 15th-century Guildhall"}},{"name":"Chelmsford County High School for Girls","location":"Chelmsford, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Chelmsford, Essex for girls aged 11–18.","tags":["academics"],"fact":"The school held its official opening ceremony on 1 May 1907, with Miss Mabel Vernon-Harcourt as its first headmistress.","city":"Chelmsford","region":"Essex","a8":80.7,"aps":47.2,"stats":{"students":1275,"ratio":"16.25:1","facilities":"Swimming pool (indoor, heated), Sports hall, Dance studio, Fitness suite, All-weather pitch, Music recording studio"}},{"name":"Sutton Grammar School","location":"Sutton, London","type":"Grammar school · Boys","known":"Selective state grammar school in Sutton for boys aged 11–18.","tags":["academics"],"fact":"Sutton Grammar School provides ball boys for the Wimbledon Championships every year.","city":"Sutton","region":"London","a8":80.3,"aps":47.6,"stats":{"students":1061,"ratio":"16.56:1","campus":"Compact main site in Sutton town centre, with 27-acre Walch Memorial Playing Fields in Cheam","facilities":"Sports hall, Outdoor swimming pool, Science laboratories, Drama studio, Library, Playing fields"}},{"name":"Tiffin School","location":"Kingston upon Thames, London","type":"Grammar school · Boys","known":"Selective state grammar school in Kingston upon Thames for boys aged 11–18.","tags":["academics"],"fact":"Tiffin School was founded in 1880 from a bequest by brothers John and Thomas Tiffin and opened under its first headmaster, C. J. Grist, after whom its Grist's playing fields are named.","city":"Kingston upon Thames","region":"London","a8":79.1,"aps":49.4,"stats":{"students":1478,"ratio":"17.43:1","campus":"Queen Elizabeth Road site in Kingston upon Thames, plus the 29-acre Grist's playing fields in East Molesey near Hampton Court","facilities":"Sports hall, Gym and fitness studios, Dance studios, Multi-use games area, Rowing boat club on the Thames, Lecture theatre"}},{"name":"The Latymer School","location":"London, London","type":"Grammar school · Mixed","known":"Selective state grammar school in London, Enfield for mixed aged 11–18.","tags":["academics"],"fact":"The school traces its origin to Edward Latymer's 1624 bequest, which undertook to provide 'eight poore boies' of Edmonton each year with clothing and education.","city":"London","region":"London","a8":80.1,"aps":47.3,"stats":{"students":1355,"ratio":"17.23:1","facilities":"Performing arts centre (Mills Building), Great Hall, Drama studio (Seward Studio), Sports hall, Fitness suite, Outdoor pursuits centre in Snowdonia"}},{"name":"Kendrick School","location":"Reading, Berkshire","type":"Grammar school · Girls","known":"A girls' grammar school in Reading, founded in 1877.","tags":["academics"],"fact":"A portrait of the school's founder, the Reading clothier John Kendrick, rescued from the Oracle workhouse his bequest had built, still hangs in the school hall.","city":"Reading","region":"Berkshire","a8":84,"aps":44.5,"stats":{"students":939,"ratio":"18.19:1","campus":"Compact site on London Road in central Reading, occupied since 1927","facilities":"Swimming pool (20m, indoor heated), Sports hall, Dance studio, Fitness suite, Gymnasium, Floodlit tennis/netball courts"}},{"name":"King Edward VI Camp Hill School for Girls","location":"Birmingham, West Midlands","type":"Grammar school · Girls","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["academics","heritage"],"fact":"The girls' school shares its Kings Heath campus with King Edward VI Camp Hill School for Boys next door, and the two schools share facilities including the large sports hall.","city":"Birmingham","region":"West Midlands","a8":80.4,"aps":46.7,"stats":{"students":1118,"ratio":"17.87:1","campus":"Extensive landscaped site in Kings Heath, Birmingham, on the former estate of the Cartland family, shared with King Edward VI Camp Hill School for Boys","facilities":"Science laboratories (11), Music centre, Sports hall, Dance studio, Swimming pool, Art and design studios"}},{"name":"Colyton Grammar School","location":"Colyton, Devon","type":"Grammar school · Mixed","known":"Selective state grammar school in Colyton, Devon for mixed aged 11–18.","tags":["academics"],"fact":"Girls were first admitted to Colyton in 1913, when Winifred Tolman and Una Gill became the school's first female pupils.","city":"Colyton","region":"Devon","a8":78.8,"aps":47.7,"stats":{"students":1083,"ratio":"16.33:1","campus":"Open campus of over 18 acres in the village of Colyford, East Devon","facilities":"Sports hall, 3G sports pitch, Swimming pool, Music building, Drama studio, Library"}},{"name":"The Blue Coat School","location":"Liverpool, Merseyside","type":"Grammar school · Mixed","known":"Selective state grammar school in Liverpool for mixed aged 11–18.","tags":["academics"],"fact":"The school began in 1708 as the Liverpool Blue Coat Hospital, a charity school founded by sea captain Bryan Blundell, and its original 1718 city-centre building is now the Bluecoat arts centre.","city":"Liverpool","region":"Merseyside","a8":79.5,"aps":47.3,"stats":{"students":1232,"ratio":"18.29:1","campus":"Historic Wavertree site in Liverpool, centred on the original building with its chapel and clock tower","facilities":"Sports hall, Dance studio, Multi-use games area, Science laboratories, Recording studio, Library"}},{"name":"Colchester County High School for Girls","location":"Colchester, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Colchester, Essex for girls aged 11–18.","tags":["academics"],"fact":"The school's mSchool building houses an 'iLab' innovation laboratory, one of the few in the UK outside a university.","city":"Colchester","region":"Essex","a8":80.6,"aps":45.3,"stats":{"students":1198,"ratio":"17.8:1","facilities":"Swimming pool (heated), Sports hall, Gymnasium, Fitness suite, Dance studio, Lecture theatre"}},{"name":"Wallington High School for Girls","location":"Wallington, London","type":"Grammar school · Girls","known":"Selective state grammar school in Wallington, Sutton for girls aged 11–18.","tags":["academics"],"fact":"Wallington runs a distinctive enrichment programme of five dedicated off-timetable days every year, when students take part in visits and activities beyond the normal curriculum.","city":"Wallington","region":"London","a8":80.5,"aps":45.5,"stats":{"students":1548,"ratio":"18.22:1","campus":"11 acres of school grounds set in Green Belt land on Woodcote Road, Wallington","facilities":"Sports hall, Activity studio, Gymnasium, Fitness suite, Tennis and netball courts, Drama studios"}},{"name":"The Judd School","location":"Tonbridge, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Tonbridge, Kent, founded in 1888 by the Skinners' Company.","tags":["academics"],"fact":"On 31 December 1944 The Judd School became the first school in the country to be awarded voluntary-aided grammar school status under the Butler Education Act.","city":"Tonbridge","region":"Kent","a8":78.4,"aps":47.6,"stats":{"students":1541,"campus":"Brook Street site in Tonbridge with 26 acres of playing fields, including seven rugby pitches and two cricket squares","facilities":"Sports hall, Gymnasium, Outdoor swimming pool, Rifle range, Tennis courts, Science laboratories"}},{"name":"Dartford Grammar School","location":"Dartford, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Dartford, Kent, and one of the country's first state schools to build its sixth form around the IB Diploma.","tags":["academics"],"fact":"The school's performing arts centre is named after its most famous old boy and was opened by Sir Mick Jagger in March 2000.","city":"Dartford","region":"Kent","a8":79.9,"stats":{"students":1576,"ratio":"16.84:1","campus":"West Hill site in Dartford, occupied since 1866","facilities":"Performing arts centre (Mick Jagger Centre), Sports hall (Becket Sports Centre), Fitness studio, Recording studio, Dance studio, Drama studio"}},{"name":"Stratford Girls' Grammar School","location":"Stratford-upon-Avon, Warwickshire","type":"Grammar school · Girls","known":"A girls' grammar school in Stratford-upon-Avon, Warwickshire — the girls' counterpart to the King Edward VI School.","tags":["academics"],"fact":"The school exists because headmistress Miss E. B. Williams and governor Mrs T. Waldron campaigned that Stratford's lack of a grammar school for girls was 'unjust and divisive'; it opened in 1958 with a first year of just 60 pupils.","city":"Stratford-upon-Avon","region":"Warwickshire","a8":80.6,"aps":44.9,"stats":{"students":853,"campus":"Built around Shottery Manor, a Grade II* listed manor house parts of which date from the 14th century, in its former orchards and gardens","facilities":"Sports hall, Fitness suite, Drama studio, Science laboratories, Music centre, Shottery Manor sixth form centre"}},{"name":"Wallington County Grammar School","location":"Wallington, London","type":"Grammar school · Boys","known":"Selective state grammar school in Wallington, Sutton for boys aged 11–18.","tags":[],"fact":"The school opened on 19 September 1927, which was the 33rd birthday of its first headmaster, W. T. Hutchins.","city":"Wallington","region":"London","a8":77.7,"aps":47.6,"stats":{"students":1119,"ratio":"17.45:1","campus":"Set in nine acres of parkland in Sutton","facilities":"Sports hall, Science labs, Weights training room, Floodlit all-weather pitch"}},{"name":"Newstead Wood School","location":"Orpington, London","type":"Grammar school · Girls","known":"Selective state grammar school in Orpington, Bromley for girls aged 11–18.","tags":[],"fact":"The school opened in September 1954 as Orpington Grammar School for Girls, with its first pupils taught temporarily at Midfield Girls' School before the move to the present site on 23 September 1957.","city":"Orpington","region":"London","a8":82.8,"aps":43.5,"stats":{"students":1347,"ratio":"18.48:1","facilities":"Sixth Form block, Music block, Technology block, Engineering suite, Sports hall, Tennis centre"}},{"name":"Dr Challoner's High School","location":"Amersham, Buckinghamshire","type":"Grammar school · Girls","known":"A girls' grammar school in Amersham, Buckinghamshire — the sister school of Dr Challoner's Grammar School.","tags":[],"fact":"The school opened on 11 September 1962 before its buildings were finished, and was officially opened by Princess Marina, Duchess of Kent, on 7 May 1964.","city":"Amersham","region":"Buckinghamshire","a8":79.1,"aps":45.7,"stats":{"students":1391,"ratio":"18.65:1","facilities":"Sports hall, Gym, Drama studio, Tennis courts, Netball courts, Sixth Form Centre"}},{"name":"St Michael's Catholic Grammar School","location":"London, London","type":"Grammar school · Girls","known":"Selective state grammar school in London, Barnet for girls aged 11–18.","tags":[],"fact":"The school was founded after Archbishop Bourne asked the Sisters of the Poor Child Jesus to come from Southam and Simpelveld in the Netherlands, and the Sisters opened a small boarding and day school in North Finchley in 1909.","city":"London","region":"London","a8":77.8,"aps":46.9,"stats":{"students":908,"ratio":"15.77:1","facilities":"Science labs, Sports hall, Library, Language laboratory, Music suite, Sixth Form Centre"}},{"name":"Altrincham Grammar School for Boys","location":"Altrincham, Greater Manchester","type":"Grammar school · Boys","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":[],"fact":"The school opened on 12 April 1912 as Altrincham County High School for Boys with just 57 pupils and three members of staff.","city":"Altrincham","region":"Greater Manchester","a8":78.5,"aps":45.5,"stats":{"students":1432,"ratio":"18.4:1","facilities":"Physics Centre, Sixth Form Centre, Stamford Hall, Science labs, Sports facilities"}},{"name":"Langley Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Langley, Slough for mixed aged 11–18.","tags":[],"fact":"An £18 million rebuilding programme completed in autumn 2021 replaced the school's original 1956 buildings under the Government's Priority Schools Building Programme.","city":"Slough","region":"Berkshire","a8":77.6,"aps":45.5,"stats":{"students":1284,"ratio":"16.3:1","campus":"16-acre site in Langley, close to the M4 and M40","facilities":"Sports centre, All-weather pitch, Sixth Form Centre, Lecture theatre, Science labs, Library"}},{"name":"Sutton Coldfield Grammar School for Girls","location":"Sutton Coldfield, West Midlands","type":"Grammar school · Girls","known":"A girls' grammar school in Sutton Coldfield, Birmingham.","tags":[],"fact":"When the school opened in September 1929 as Sutton Coldfield High School, its first intake was just 150 girls.","city":"Sutton Coldfield","region":"West Midlands","a8":79.4,"aps":44.3,"stats":{"students":1236,"ratio":"17.76:1","facilities":"Science labs, Sports hall, Library, Dance studio, Art and design studios, Independent Learning Centre"}},{"name":"King Edward VI Camp Hill School for Boys","location":"Birmingham, West Midlands","type":"Grammar school · Boys","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"The original school opened at Camp Hill, close to Birmingham city centre, in 1883 and moved to Kings Heath in 1956 because the original site had become too small for a growing school.","city":"Birmingham","region":"West Midlands","a8":75.7,"aps":47,"stats":{"students":1059,"ratio":"19.94:1","campus":"Shares a campus in Kings Heath with its sister school, King Edward VI Camp Hill School for Girls","facilities":"Swimming pool, Sports hall, Tennis courts, Science labs, Library, Sixth Form block"}},{"name":"Upton Court Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"The school began as Slough Secondary School in 1912, split into separate boys' and girls' grammar schools in 1936, and reunited as a co-educational school in 1982.","city":"Slough","region":"Berkshire","a8":79.9,"aps":43.2,"stats":{"students":1155,"ratio":"20.82:1","facilities":"4-court sports hall, Multi-use games areas, Sixth Form Centre, Science labs, Performing arts facilities"}},{"name":"Woodford County High School","location":"Woodford Green, London","type":"Grammar school · Girls","known":"Selective state grammar school in Woodford Green, Redbridge for girls aged 11–18.","tags":[],"fact":"The school opened on 29 September 1919 with seven teachers welcoming 110 girls into Highams Manor, a house built in 1768.","city":"Woodford Green","region":"London","a8":80.1,"aps":42.8,"stats":{"students":1237,"ratio":"18.45:1","campus":"Centred on Highams Manor, a house built in 1768, with extensive grounds designed by Humphry Repton","facilities":"Sports hall, Dance studio, Science labs, Netball courts, Running track, Sixth Form study facilities"}},{"name":"Sale Grammar School","location":"Sale, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Sale, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"The present school was opened by Princess Alexandra in 1991, formed by the merger of Sale Boys' Grammar School and Sale Girls' Grammar School.","city":"Sale","region":"Greater Manchester","a8":76.1,"aps":45.3,"stats":{"students":1352,"ratio":"17.33:1","facilities":"Sports hall, All-weather pitch, Drama studio, Library, Sixth Form centre, Science block"}},{"name":"Tonbridge Grammar School","location":"Tonbridge, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Tonbridge, Kent, whose sixth form centres on the IB Diploma.","tags":[],"fact":"The school opened on 24 January 1905 on the top floor of Tonbridge Library with just 19 pupils.","city":"Tonbridge","region":"Kent","a8":77.2,"stats":{"students":1150,"ratio":"18.06:1","campus":"5 acres in Deakin Leas, Tonbridge","facilities":"Sports hall, Drama and dance studio, Fitness suite, All-weather hockey pitch, Science labs, Sixth Form centre (IBarn)"}},{"name":"Sir Thomas Rich's School","location":"Gloucester, Gloucestershire","type":"Grammar school · Boys","known":"A boys' grammar school in Gloucester, founded under the will of Sir Thomas Rich in the seventeenth century.","tags":[],"fact":"Sixth Form prefects at the school are still called 'Observators', after the oldest boy who supervised the others when the Master was away in the school's early centuries.","city":"Gloucester","region":"Gloucestershire","a8":77.2,"aps":44.1,"stats":{"students":1240,"ratio":"17.86:1","facilities":"Indoor swimming pool, Sports hall, Fitness suite, Drama studio, Learning Resource Centre, Science labs"}},{"name":"Bishop Vesey's Grammar School","location":"Sutton Coldfield, West Midlands","type":"Grammar school · Boys","known":"Selective state grammar school in Sutton Coldfield, Birmingham for boys aged 11–18.","tags":[],"fact":"Founded in 1527 by Bishop John Vesey, a close adviser of Henry VIII, the school still celebrates Founder's Day every October at Holy Trinity Church, where Vesey's tomb stands.","city":"Sutton Coldfield","region":"West Midlands","a8":77.1,"aps":44.4,"stats":{"students":1455,"ratio":"23.26:1","facilities":"Sports hall, Music centre, STEM block, Learning Resource Centre"}},{"name":"St Ambrose College","location":"Altrincham, Greater Manchester","type":"Grammar school · Boys","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":[],"fact":"The college began with De La Salle Brothers and pupils evacuated from Les Vauxbelets College in Guernsey, who arrived in Hale in 1940 ahead of the German occupation of the Channel Islands.","city":"Altrincham","region":"Greater Manchester","a8":76.2,"aps":44.5,"stats":{"students":1096,"facilities":"Swimming pool, Sports hall, 4G pitch, Lecture theatre, Tennis courts, Fitness suite"}},{"name":"Westcliff High School for Boys","location":"Westcliff-on-Sea, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for boys aged 11–18.","tags":[],"fact":"The school opened on 27 April 1920 as The Commercial Secondary School with 109 boys and girls on the register.","city":"Westcliff-on-Sea","region":"Essex","a8":77.6,"aps":43.3,"stats":{"students":1309,"ratio":"17.81:1","facilities":"Sports hall, Gymnasium, Fitness suite, Squash courts, Cricket squares, Sixth Form building"}},{"name":"Beaconsfield High School","location":"Beaconsfield, Buckinghamshire","type":"Grammar school · Girls","known":"Selective state grammar school in Beaconsfield, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"The Duchess of Kent officially opened the school in October 1967 and returned 50 years later, in May 2017, to open its new science laboratories for the Golden Jubilee.","city":"Beaconsfield","region":"Buckinghamshire","a8":75.9,"aps":43.9,"stats":{"students":1283,"ratio":"18.35:1","facilities":"Sports hall, Athletics track, Astroturf pitch, Netball courts, Language lab, Science labs"}},{"name":"Dr Challoner's Grammar School","location":"Amersham, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in Amersham, Buckinghamshire, founded in 1624 under the will of Dr Robert Chaloner.","tags":[],"fact":"The school's double-l name is thought to come from a spelling mistake: a church vestry minute-taker in 1624 wrote founder Robert Chaloner's name as 'Challoner'.","city":"Amersham","region":"Buckinghamshire","a8":73.9,"aps":47.4,"stats":{"students":1384,"ratio":"18.13:1","facilities":"Floodlit astroturf pitch, Tennis courts, Climbing wall, Drama studio, Indoor cricket nets, Sixth Form Centre"}},{"name":"King Edward VI Five Ways School","location":"Birmingham, West Midlands","type":"Grammar school · Mixed","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"On 1 September 1939 the whole school was evacuated to Monmouth School, where it shared facilities during the early years of the Second World War.","city":"Birmingham","region":"West Midlands","a8":75.9,"aps":43.4,"stats":{"students":1324,"ratio":"20.8:1","campus":"30-acre site at Bartley Green overlooking Bartley Reservoir, opened in 1958","facilities":"Swimming pool, Sports hall, Eton Fives courts, Climbing wall, Sixth Form centre, Library"}},{"name":"Chesham Grammar School","location":"Chesham, Buckinghamshire","type":"Grammar school · Mixed","known":"A mixed grammar school in Chesham, Buckinghamshire, drawing pupils from across the Chilterns.","tags":[],"fact":"The school's first log book records that headmaster Sidney Chapman opened the school on 17 April 1947 with one assistant master and just six boys.","city":"Chesham","region":"Buckinghamshire","a8":74,"aps":46.3,"stats":{"students":1331,"ratio":"18.63:1","facilities":"Library, Drama block, Sixth Form centre (Curtis Centre), Leisure centre, Art block, Technology building"}},{"name":"The Royal Grammar School, High Wycombe","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in High Wycombe, Buckinghamshire, with a history stretching back to the sixteenth century.","tags":[],"fact":"The Queen's Hall at the school was opened by Queen Elizabeth II in 1962, the 400th anniversary of the school's Royal Charter.","city":"High Wycombe","region":"Buckinghamshire","a8":73.9,"aps":46.2,"stats":{"students":1451,"ratio":"18.07:1","facilities":"Indoor swimming pool, Sports hall, All-weather pitch, Boarding house, Music centre, Science block"}},{"name":"Wolverhampton Girls' High School","location":"Wolverhampton, West Midlands","type":"Grammar school · Girls","known":"Selective state grammar school in Wolverhampton for girls aged 11–18.","tags":[],"fact":"When the school opened in September 1911 it included a kindergarten for five- and six-year-olds, and the last boys did not leave until 1923.","city":"Wolverhampton","region":"West Midlands","a8":75.4,"aps":43,"stats":{"students":1211,"ratio":"18.85:1","facilities":"Sixth Form Centre, Lecture theatre, Performing arts studio, Science labs, Library, Sports hall"}},{"name":"Stroud High School","location":"Stroud, Gloucestershire","type":"Grammar school · Girls","known":"A girls' grammar school in Stroud, Gloucestershire.","tags":[],"fact":"The school's five houses — Arundel, Capel, Griffin, Kimmin and Stanley — are all named after mills in the Stroud valleys.","city":"Stroud","region":"Gloucestershire","a8":76.9,"aps":41.6,"stats":{"students":1144,"ratio":"19.3:1","facilities":"Science block, Dance studio, Music centre, ICT suites, Recording studio, Sixth Form block"}},{"name":"The Royal Latin School","location":"Buckingham, Buckinghamshire","type":"Grammar school · Mixed","known":"A mixed grammar school in Buckingham, founded in 1423 — one of the oldest schools in the country.","tags":[],"fact":"Founded in 1423 in the chantry chapel of St John the Baptist, the school is the oldest in Buckinghamshire and celebrated its 600th anniversary in 2023.","city":"Buckingham","region":"Buckinghamshire","a8":73.5,"aps":45.7,"stats":{"students":1326,"ratio":"20.26:1","facilities":"Discovery Centre science labs, 3G pitch, Fitness suite, Sports hall, Lecture theatre, Library"}},{"name":"Herschel Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"The school's Northampton Avenue site was previously 'Timbertown', an area of temporary houses built before the Second World War.","city":"Slough","region":"Berkshire","a8":75.8,"aps":41.7,"stats":{"students":1062,"ratio":"18.25:1","facilities":"Sports centre, Astroturf pitch, Tennis courts, Indoor badminton courts, Dance studio, Sixth Form block"}},{"name":"Aylesbury High School","location":"Aylesbury, Buckinghamshire","type":"Grammar school · Girls","known":"Selective state grammar school in Aylesbury, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"Aylesbury High traces its origins to a 1598 endowment of £8 a year by Sir Henry Lee for the education of Aylesbury boys.","city":"Aylesbury","region":"Buckinghamshire","a8":74.3,"aps":43,"stats":{"students":1368,"facilities":"Sports hall, Sixth Form centre"}},{"name":"Newport Girls' High School","location":"Newport, Shropshire","type":"Grammar school · Girls","known":"Selective state grammar school in Newport, Telford and Wrekin for girls aged 11–18.","tags":[],"fact":"In the 1980s each year group at Newport Girls' High had just 32 girls; since 2021 its year groups have numbered 120.","city":"Newport","region":"Shropshire","a8":75.3,"aps":41.8,"stats":{"students":884,"facilities":"Music suite, Recording studio, Multi-purpose hall, Drama studio, Science labs, Computing suite"}},{"name":"Bexley Grammar School","location":"Bexley, London","type":"Grammar school · Mixed","known":"Selective state grammar school in Welling, Bexley for mixed aged 11–18.","tags":[],"fact":"Bexley Grammar School was opened in 1955 by the local MP, Edward Heath, and its Heath Building, completed in 2000, is named after the future Prime Minister.","city":"Bexley","region":"London","a8":74.7,"stats":{"students":1504}},{"name":"Ilford County High School","location":"Ilford, London","type":"Grammar school · Boys","known":"Selective state grammar school in Ilford, Redbridge for boys aged 11–18.","tags":[],"fact":"Ilford County High's former pupils are known as Old Parkonians because the school began in 1901 as Park Higher Grade School, moving to its Fremantle Road site in 1935.","city":"Ilford","region":"London","a8":75.7,"aps":41.2,"stats":{"students":1115}},{"name":"Loreto Grammar School","location":"Altrincham, Greater Manchester","type":"Grammar school · Girls","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":[],"fact":"Loreto Grammar belongs to a worldwide network of more than 120 Loreto schools educating some 70,000 students, a community founded by the 17th-century nun Mary Ward.","city":"Altrincham","region":"Greater Manchester","a8":73.7,"aps":43.6,"stats":{"students":1075}},{"name":"Southend High School for Girls","location":"Southend-on-Sea, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"Southend High School for Girls celebrates the school's birthday just before October half term, when presents are given to the school — clocks are a popular gift — and the school song, Jerusalem, is sung.","city":"Southend-on-Sea","region":"Essex","a8":75,"aps":41.6,"stats":{"students":1312}},{"name":"Heckmondwike Grammar School","location":"Heckmondwike, West Yorkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Heckmondwike, Kirklees for mixed aged 11–18.","tags":[],"fact":"Heckmondwike's sixth form centre, opened in January 2019, is named the Jo Cox Centre in memory of the school's former Head Girl, the MP Jo Cox.","city":"Heckmondwike","region":"West Yorkshire","a8":80.2,"aps":39.2,"stats":{"students":1522,"facilities":"Sports hall, All-weather pitch, Science labs, ICT suite, Jo Cox Sixth Form Centre"}},{"name":"Chislehurst and Sidcup Grammar School","location":"Sidcup, London","type":"Grammar school · Mixed","known":"Selective state grammar school in Sidcup, Bexley for mixed aged 11–18.","tags":[],"fact":"Chislehurst and Sidcup Grammar School opened in autumn 1931 and has occupied three different sites in its history.","city":"Sidcup","region":"London","a8":75.6,"aps":41.2,"stats":{"students":1561,"facilities":"Sixth Form study facility, Lecture theatre, Sports pavilion, Gymnasium, Drama block, Music block"}},{"name":"Sir William Borlase's Grammar School","location":"Marlow, Buckinghamshire","type":"Grammar school · Mixed","known":"A mixed grammar school in Marlow, Buckinghamshire, founded in 1624.","tags":[],"fact":"Sir William Borlase's Grammar School was founded in 1624 on its present site by Sir William Borlase in memory of his son Henry.","city":"Marlow","region":"Buckinghamshire","a8":72.4,"aps":44.8,"stats":{"students":1222,"facilities":"Sports hall"}},{"name":"Lancaster Royal Grammar School","location":"Lancaster, Lancashire","type":"Grammar school · Boys","known":"Selective state grammar school in Lancaster, Lancashire for mixed aged 11–18.","tags":["boarding"],"fact":"Lancaster Royal Grammar School's first known boarder, Adam de Preston, is mentioned in a court case in 1292.","city":"Lancaster","region":"Lancashire","a8":74.1,"aps":42.3,"stats":{"students":1294,"campus":"Split site in Lancaster: a lower site on East Road and an upper site between Wyresdale Road and Quernmore Road","facilities":"Boarding, Sports hall, Science laboratories, Technology centre, Cricket field and pavilion"}},{"name":"St Bernard's Catholic Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"St Bernard's was founded in October 1897 by Bernardine Cistercian Sisters who had arrived from France, starting with 12 French girls and 2 English girls, and its Guardian Angels Day has been celebrated since that first year.","city":"Slough","region":"Berkshire","a8":77.3,"aps":40,"stats":{"students":1178}},{"name":"Aylesbury Grammar School","location":"Aylesbury, Buckinghamshire","type":"Grammar school · Boys","known":"Selective state grammar school in Aylesbury, Buckinghamshire for boys aged 11–18.","tags":[],"fact":"Aylesbury Grammar School was founded by Sir Henry Lee in 1598 as a free school for Aylesbury, and its girls moved next door to the newly created Aylesbury High School in 1959.","city":"Aylesbury","region":"Buckinghamshire","a8":74.5,"aps":41.4,"stats":{"students":1346,"facilities":"Science laboratories, Sixth Form Centre, Library, Fitness suite"}},{"name":"Bishop Wordsworth's Church of England Grammar School","location":"Salisbury, Wiltshire","type":"Grammar school · Boys","known":"Selective state grammar school in Salisbury, Wiltshire for boys aged 11–18.","tags":[],"fact":"Bishop Wordsworth's was founded in 1890 by Bishop John Wordsworth and began life in the Bishop's Palace with just 40 pupils.","city":"Salisbury","region":"Wiltshire","a8":73.1,"aps":43.6,"stats":{"students":1193,"campus":"In Salisbury Cathedral Close, with buildings spanning the seventeenth to twenty-first centuries","facilities":"Drama studio, Sports hall with fitness suite, Science laboratories, Art school, Sixth Form centre"}},{"name":"Westcliff High School for Girls","location":"Westcliff-on-Sea, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"In 2012 Westcliff High School for Girls switched its student desktop computers to Linux, managed in-house by its own IT team, a move later written up as a European Commission open-source case study.","city":"Westcliff-on-Sea","region":"Essex","a8":75.6,"aps":40.7,"stats":{"students":1354}},{"name":"Wycombe High School","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Girls","known":"A girls' grammar school in High Wycombe, Buckinghamshire.","tags":[],"fact":"Wycombe High School opened in September 1901 with only 18 fee-paying pupils and 3 staff under its first headmistress, Mary Christie.","city":"High Wycombe","region":"Buckinghamshire","a8":73.9,"aps":42.2,"stats":{"students":1371,"facilities":"Technology block, Sports block, Drama block, Library, Music centre, Recording studio"}},{"name":"Ripon Grammar School","location":"Ripon, North Yorkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Ripon, North Yorkshire for mixed aged 11–18.","tags":["boarding"],"fact":"Ripon Grammar was re-founded in 1555 under a royal charter of Queen Mary, though the school traces its origins back to Saxon times.","city":"Ripon","region":"North Yorkshire","a8":70.9,"aps":44.5,"stats":{"students":957,"campus":"23 acres of school grounds in Ripon, including its two boarding houses","facilities":"Boarding"}},{"name":"Stretford Grammar School","location":"Manchester, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Stretford, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"Stretford Grammar began as two separate schools on the same site — the girls' school opened in 1923, five years before the boys' school in 1928.","city":"Manchester","region":"Greater Manchester","a8":74.4,"aps":41,"stats":{"students":956,"campus":"Set within 15 acres of green space in Stretford"}},{"name":"South Wilts Grammar School","location":"Salisbury, Wiltshire","type":"Grammar school · Girls","known":"Selective state grammar school in Salisbury, Wiltshire for girls aged 11–18.","tags":[],"fact":"South Wilts Grammar School opened on 14 September 1927 with 207 girls and 13 teachers, most of whom had transferred from Bishop Wordsworth's School.","city":"Salisbury","region":"Wiltshire","a8":77,"aps":39.5,"stats":{"students":1200,"facilities":"All-weather running track, Gym, Theatre, Drama studio, Music block, Library"}},{"name":"Lawrence Sheriff School","location":"Rugby, Warwickshire","type":"Grammar school · Boys","known":"Selective state grammar school in Rugby, Warwickshire for boys aged 11–18.","tags":[],"fact":"Lawrence Sheriff School opened in 1878 on Rugby's Market Field to preserve Lawrence Sheriff's original bequest of free education for local boys after Rugby School became a fee-paying public school.","city":"Rugby","region":"Warwickshire","a8":75.1,"aps":40.5,"stats":{"students":1200,"facilities":"Sports hall, Sixth Form Centre, Library, Science laboratories, Playing fields"}},{"name":"Townley Grammar School","location":"Bexleyheath, London","type":"Grammar school · Girls","known":"Selective state grammar school in Bexleyheath, Bexley for girls aged 11–18.","tags":[],"fact":"Townley Grammar was one of the schools featured in the 2018 BBC documentary Grammar Schools: Who Will Get In?, which followed pupils through the 11-plus process.","city":"Bexleyheath","region":"London","a8":75,"aps":40.6,"stats":{"students":1669,"campus":"Constructed on a 17-acre site in Bexleyheath","facilities":"Townley Theatre, Recording studio, Sports hall, Science laboratories, Fitness suite, Dance studio"}},{"name":"Tunbridge Wells Girls' Grammar School","location":"Tunbridge Wells, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Tunbridge Wells, Kent.","tags":[],"fact":"The school's theatre, the Linda Wybar Theatre, was built with donations from school families through the TWGGS Fund.","city":"Tunbridge Wells","region":"Kent","a8":73.4,"aps":42.3,"stats":{"students":1123,"facilities":"Theatre, Sports hall, All-weather pitch, Sixth Form centre, Fitness studio, Science laboratories"}},{"name":"The King's School, Grantham","location":"Grantham, Lincolnshire","type":"Grammar school · Boys","known":"A boys' grammar school in Grantham, Lincolnshire — the school Isaac Newton attended.","tags":[],"fact":"Sir Isaac Newton was a pupil at The King's School in the 1650s, before leaving for Trinity College, Cambridge.","city":"Grantham","region":"Lincolnshire","a8":72.7,"aps":43,"stats":{"students":1221,"campus":"Historic Brook Street site with buildings dating back to 1497, plus a separate 23-acre sports facility a short walk away"}},{"name":"Queen Mary's Grammar School","location":"Walsall, West Midlands","type":"Grammar school · Boys","known":"Selective state grammar school in Walsall for boys aged 11–18.","tags":[],"fact":"Queen Mary's oldest possession is the copy of Virgil's Aeneid presented to the school by its first known headmaster, Master Petypher.","city":"Walsall","region":"West Midlands","a8":74.2,"aps":40.9,"stats":{"students":1399,"campus":"Mayfield site in Walsall; nine and a half acres of land were bought there in 1913 and the school moved onto the site in 1965","facilities":"Sixth Form Centre, Science laboratories, Field centre in Snowdonia"}},{"name":"Rugby High School","location":"Rugby, Warwickshire","type":"Grammar school · Girls","known":"Selective state grammar school in Rugby, Warwickshire for girls aged 11–18.","tags":[],"fact":"In Rugby High School's early days, classroom pens were filled from desktop inkwells that had to be topped up daily by a pupil appointed as ink monitor.","city":"Rugby","region":"Warwickshire","a8":74.9,"aps":40.3,"stats":{"students":927,"facilities":"Sports hall, Drama studios, Music centre, Science laboratories, Playing fields"}},{"name":"King Edward VI Handsworth School","location":"Birmingham, West Midlands","type":"Grammar school · Girls","known":"A girls' grammar school in Handsworth, Birmingham, part of the city's King Edward VI foundation.","tags":[],"fact":"The school's main building, designed by P. B. Chatwin and opened in 1911 for the merger of three King Edward VI girls' schools, was Grade II* listed in May 2025.","city":"Birmingham","region":"West Midlands","a8":74.2,"aps":40.8,"stats":{"students":1365,"facilities":"Music centre in a converted church, Sports hall, Library, Sixth Form Centre, Playing fields"}},{"name":"Dartford Grammar School for Girls","location":"Dartford, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Dartford, Kent, serving the north-west of the county.","tags":[],"fact":"The school founded its own multi-academy trust, The Areté Trust, when it converted to academy status in June 2017.","city":"Dartford","region":"Kent","a8":75.5,"aps":39.8,"stats":{"students":1257,"ratio":"16.16:1","facilities":"Swimming pool, Sports hall, Fitness suite, Sixth Form Centre"}},{"name":"Invicta Grammar School","location":"Maidstone, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Maidstone, Kent, the county town.","tags":[],"fact":"Invicta began life as a Technical School for Girls in the early 1940s and moved onto land at Vinters Park in Maidstone in the mid-1960s.","city":"Maidstone","region":"Kent","a8":70.8,"aps":43.3,"stats":{"students":1670,"ratio":"17.65:1","campus":"Set within the Valley Invicta Academies Trust's main campus in Maidstone, shared with sister schools in the trust","facilities":"Sports halls (two), Multi-purpose sports courts"}},{"name":"Lancaster Girls' Grammar School","location":"Lancaster, Lancashire","type":"Grammar school · Girls","known":"Selective state grammar school in Lancaster, Lancashire for girls aged 11–18.","tags":[],"fact":"Lancaster Girls' Grammar School opened in 1907 at the Storey Institute with just 73 girls on roll, moving to its current Regent Street site in 1914.","city":"Lancaster","region":"Lancashire","a8":73.4,"aps":41.3,"stats":{"students":1038,"ratio":"18.97:1","campus":"City-centre site on Regent Street, Lancaster: the original Edwardian building plus a purpose-built Sixth Form Centre, with playing fields a short walk away","facilities":"Sixth Form Centre, Playing fields"}},{"name":"Churston Ferrers Grammar School Academy","location":"Brixham, Devon","type":"Grammar school · Mixed","known":"Selective state grammar school in Brixham, Torbay for mixed aged 11–18.","tags":[],"fact":"Churston Ferrers has been co-educational from the day it opened in 1957, which was unusual for a grammar school of that era.","city":"Brixham","region":"Devon","a8":71.2,"aps":43,"stats":{"students":1062,"ratio":"16.98:1","campus":"Grounds uniquely bisected by the historic heritage steam railway line, with extensive playing fields","facilities":"Fitness suite, Sports hall, The Cube study centre, Sixth Form Centre, Science laboratories"}},{"name":"Sir Henry Floyd Grammar School","location":"Aylesbury, Buckinghamshire","type":"Grammar school · Mixed","known":"A mixed grammar school in Aylesbury, Buckinghamshire.","tags":[],"fact":"The school's summer concert is held each July at the Waterside Theatre in Aylesbury, giving students the chance to perform in a large professional theatre.","city":"Aylesbury","region":"Buckinghamshire","a8":73.2,"aps":41.5,"stats":{"students":1353,"ratio":"17.48:1","facilities":"Conditioning suite, Climbing wall"}},{"name":"John Hampden Grammar School","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in High Wycombe, Buckinghamshire, named for the parliamentarian John Hampden.","tags":[],"fact":"John Hampden Grammar School was established in 1893 as the Schools of Science and Art to support High Wycombe's local furniture industry, and only became a grammar school in 1970.","city":"High Wycombe","region":"Buckinghamshire","a8":72.3,"aps":42.2,"stats":{"students":1281,"ratio":"19.12:1","facilities":"Innovation Hub, Design Technology workshops, Science laboratories"}},{"name":"Bournemouth School","location":"Bournemouth, Dorset","type":"Grammar school · Boys","known":"Selective state grammar school in Bournemouth, Bournemouth, Christchurch and Poole for boys aged 11–18.","tags":[],"fact":"Founded in 1901, Bournemouth School was graded Outstanding in all areas by Ofsted in February 2024.","city":"Bournemouth","region":"Dorset","a8":74.2,"aps":40.2,"stats":{"students":1320,"ratio":"18.78:1"}},{"name":"Southend High School for Boys","location":"Southend-on-Sea, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Southend-on-Sea for boys aged 11–18.","tags":[],"fact":"In 2006 Southend High School for Boys became a Leading Edge school, in recognition of its programmes for improving learning and encouraging innovation.","city":"Southend-on-Sea","region":"Essex","a8":73.8,"aps":40.8,"stats":{"students":1332,"ratio":"17.54:1","campus":"Site on Prittlewell Chase, within walking distance of Prittlewell station and the centre of Southend"}},{"name":"The Skinners' School","location":"Tunbridge Wells, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Tunbridge Wells, Kent, founded by the Skinners' Company in 1887.","tags":[],"fact":"Skinners' was founded in 1887 by the Worshipful Company of Skinners, one of the City of London's original twelve livery companies, and remains part of the Company's family of schools.","city":"Tunbridge Wells","region":"Kent","a8":70.8,"aps":42.7,"stats":{"students":1149,"ratio":"16.98:1","campus":"On the northern side of Royal Tunbridge Wells, with 20 acres of sports pitches","facilities":"Sports hall, Theatre (Byng Hall), Sixth Form Centre, Library, Modern languages centre"}},{"name":"Haberdashers' Adams","location":"Newport, Shropshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Newport, Telford and Wrekin for mixed aged 11–18.","tags":["boarding"],"fact":"Haberdashers' Adams was founded in 1656, during the Interregnum, with permission from Oliver Cromwell, and the Haberdashers' Company was appointed as its governors in perpetuity.","city":"Newport","region":"Shropshire","a8":71.8,"aps":41.3,"stats":{"students":1090,"ratio":"18.08:1","facilities":"Boarding"}},{"name":"Urmston Grammar School","location":"Urmston, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Urmston, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"Urmston Grammar was one of the first schools in England to convert to academy status, in September 2010.","city":"Urmston","region":"Greater Manchester","a8":71.7,"aps":41.3,"stats":{"students":1137,"ratio":"16.21:1","facilities":"Theatre, Fitness suite, Astroturf pitch, Sports hall, Music room"}},{"name":"Sir Joseph Williamson's Mathematical School","location":"Rochester, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Rochester, Kent, founded as a mathematical school — its name still carries that original brief.","tags":[],"fact":"The school was founded in 1701 under Sir Joseph Williamson's will to educate young men who would go on to work at the famous Chatham Dockyard.","city":"Rochester","region":"Kent","a8":69.5,"aps":42.3,"stats":{"students":1555,"ratio":"20.34:1","campus":"30-acre site on Maidstone Road, Rochester, to which the school moved in the 1960s","facilities":"Indoor swimming pool, Astroturf pitch, Sports hall, Gym, Science laboratories, Playing fields"}},{"name":"Wirral Grammar School for Girls","location":"Bebington, Merseyside","type":"Grammar school · Girls","known":"A girls' grammar school in Bebington, on the Wirral.","tags":[],"fact":"The school completed an £11 million, five-year redevelopment of its site, while its main buildings still date from its opening in 1931.","city":"Bebington","region":"Merseyside","a8":69.3,"aps":42.3,"stats":{"students":1224,"ratio":"16.71:1","facilities":"Science laboratories, Sports hall, Dance studio, Fitness suite, Studio theatre, Library"}},{"name":"The Crypt School","location":"Gloucester, Gloucestershire","type":"Grammar school · Mixed","known":"A mixed grammar school in Gloucester, one of the city's historic grammar schools, founded in the sixteenth century.","tags":[],"fact":"Founded in 1539, The Crypt admitted girls to its main school for the first time in September 2018 and is now Gloucester's only co-educational selective school.","city":"Gloucester","region":"Gloucestershire","a8":72.7,"aps":40.2,"stats":{"students":1100,"ratio":"17.2:1","campus":"Set in nearly 30 acres of grounds in Gloucester","facilities":"Sports hall, Sports pavilion, Tennis and netball courts, Sixth Form facilities"}},{"name":"King Edward VI Handsworth Grammar School for Boys","location":"Birmingham, West Midlands","type":"Grammar school · Boys","known":"A boys' grammar school in Handsworth, Birmingham, part of the King Edward VI foundation of schools in the city.","tags":[],"fact":"Handsworth Grammar School opened in 1862 with 59 boys and is the oldest surviving selective school in Birmingham; its original 1862 building is still in use today.","city":"Birmingham","region":"West Midlands","a8":72,"aps":40.5,"stats":{"students":1054,"ratio":"17.23:1","campus":"Grove Lane site in Handsworth, Birmingham, with extensive playing fields just under two miles away","facilities":"Sports hall, Sixth Form Centre, Library / Learning Hub, Astroturf pitch, 3G pitch, Science laboratories"}},{"name":"Bacup and Rawtenstall Grammar School","location":"Rossendale, Lancashire","type":"Grammar school · Mixed","known":"Selective state grammar school in Rossendale, Lancashire for mixed aged 11–18.","tags":[],"fact":"In June 2026 Bacup and Rawtenstall Grammar School became the first school in the North West to be awarded 'Exceptional', the highest grade, in all seven areas under Ofsted's new inspection framework.","city":"Rossendale","region":"Lancashire","a8":73.3,"aps":39.6,"stats":{"students":1087,"ratio":"18.48:1","campus":"Hillside site overlooking the Rossendale Valley in Waterfoot, between Bacup and Rawtenstall"}},{"name":"Clitheroe Royal Grammar School","location":"Clitheroe, Lancashire","type":"Grammar school · Mixed","known":"Selective state grammar school in Clitheroe, Lancashire for mixed aged 11–18.","tags":[],"fact":"Founded in 1554 by Letters Patent of King Philip and Queen Mary, the school's original endowment is still held by its Foundation, which has donated over £1.6 million to the school since 2012.","city":"Clitheroe","region":"Lancashire","a8":74.4,"aps":38.1,"stats":{"students":1496,"ratio":"17.56:1","campus":"Two sites in Clitheroe about half a mile apart: the Sixth Form Centre in the historic York Street buildings and the Main School on Chatburn Road"}},{"name":"Devonport High School for Girls","location":"Plymouth, Devon","type":"Grammar school · Girls","known":"Selective state grammar school in Plymouth for girls aged 11–18.","tags":[],"fact":"A specialist Language College since 2005, Devonport High School for Girls teaches French, German, Spanish, Chinese and Latin and has a dedicated language laboratory.","city":"Plymouth","region":"Devon","a8":73.8,"aps":38.8,"stats":{"students":971,"ratio":"16.54:1","campus":"Green site overlooking Plymouth's Central Park, about two miles from the city centre","facilities":"Language laboratory"}},{"name":"Alcester Grammar School","location":"Alcester, Warwickshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Alcester, Warwickshire for mixed aged 11–18.","tags":[],"fact":"Alcester Grammar School became an academy on 1 April 2011, the first school in south Warwickshire to achieve academy status.","city":"Alcester","region":"Warwickshire","a8":73.7,"aps":39.1,"stats":{"students":1299,"ratio":"18.73:1","facilities":"Sports hall, Gym / dance studio, Fitness room, Athletics track (400m), Tennis courts, Playing fields"}},{"name":"Parkstone Grammar School","location":"Poole, Dorset","type":"Grammar school · Girls","known":"Selective state grammar school in Poole, Bournemouth, Christchurch and Poole for girls aged 11–18.","tags":[],"fact":"Parkstone's sixth formers benefit from a formal collaboration with Poole Grammar School for Boys, which lets the two schools offer an extensive shared A Level curriculum.","city":"Poole","region":"Dorset","a8":68.5,"aps":41.8,"stats":{"students":1241,"ratio":"18.13:1"}},{"name":"Marling School","location":"Stroud, Gloucestershire","type":"Grammar school · Boys","known":"Selective state grammar school in Stroud, Gloucestershire for boys aged 11–18.","tags":[],"fact":"Marling School has educated young people since 1887 and was the founding school of the Cotswold Beacon Academy Trust.","city":"Stroud","region":"Gloucestershire","a8":73.9,"aps":38.3,"stats":{"students":1082,"ratio":"17.92:1","campus":"Extensive site in Stroud in the Cotswolds, with some facilities shared with the neighbouring girls' grammar school, Stroud High School"}},{"name":"Queen Mary's High School","location":"Walsall, West Midlands","type":"Grammar school · Girls","known":"Selective state grammar school in Walsall for girls aged 11–18.","tags":[],"fact":"Using Selective Schools Expansion Fund funding, Queen Mary's lowered its qualifying score for disadvantaged local children, and disadvantaged pupils have made up around 29% of admissions in Years 7 to 9.","city":"Walsall","region":"West Midlands","a8":73.5,"aps":38.8,"stats":{"students":949,"ratio":"18.55:1","facilities":"Fitness suite"}},{"name":"Burnham Grammar School","location":"Burnham, Buckinghamshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough, Buckinghamshire for mixed aged 11–18.","tags":[],"fact":"Burnham Grammar School won the Wolfson Foundation's secondary school award in 2021, which funded an exceptionally well-resourced science department in its new building.","city":"Burnham","region":"Buckinghamshire","a8":70.1,"aps":40.8,"stats":{"students":1262,"ratio":"20.13:1","campus":"Brand-new school building on the Hogfair Lane site in Burnham, occupied from October 2021","facilities":"Science laboratories"}},{"name":"Highworth Grammar School","location":"Ashford, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Ashford, Kent.","tags":[],"fact":"A former Music Specialist School, Highworth's music department includes a recording studio and a block of ten practice rooms.","city":"Ashford","region":"Kent","a8":70.8,"aps":40,"stats":{"students":1553,"ratio":"17.36:1","facilities":"Sports hall, Performing arts studios, Music technology suite and recording studio, Science labs (10), D&T suites, ICT suites"}},{"name":"Torquay Girls' Grammar School","location":"Torquay, Devon","type":"Grammar school · Girls","known":"Selective state grammar school in Torquay, Torbay for girls aged 11–18.","tags":[],"fact":"Torquay Girls' Grammar School was ranked 3rd in Devon and 99th nationally for academic results in the 2025 Sunday Times Schools Guide.","city":"Torquay","region":"Devon","a8":68.6,"aps":40.9,"stats":{"students":1058,"ratio":"19.46:1","facilities":"Library, Amphitheatre, Lecture theatre"}}];

const UK_ENGLAND_SCHOOLS = [{"name":"Wilson's School","location":"Wallington, London","type":"Grammar school · Boys","known":"A boys' grammar school in Wallington, south London — its Attainment 8 of 86.9 is the second-highest in England.","tags":["academics"],"fact":"Progress 8 +1.27 in the latest published tables (2023/24)","city":"Wallington","region":"London","a8":86.9,"p8":1.27,"why":"Attainment 8 of 86.9 — second-highest in England — with progress of +1.27, so its pupils also move further than almost any school's."},{"name":"St Olave's and St Saviour's Grammar School","location":"Orpington, London","type":"Grammar school · Boys","known":"Selective state grammar school in Orpington, Bromley for boys aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.27 in the latest published tables (2023/24)","city":"Orpington","region":"London","a8":83.6,"p8":1.27,"why":"Attainment 8 of 83.6 paired with progress of +1.27, one of the strongest progress scores of any grammar school."},{"name":"Queen Elizabeth's School, Barnet","location":"Barnet, London","type":"Grammar school · Boys","known":"A boys' grammar school in Barnet, founded in 1573 by Queen Elizabeth I.","tags":["academics"],"fact":"Progress 8 +1.22 in the latest published tables (2023/24)","city":"Barnet","region":"London","a8":85.6,"p8":1.22,"why":"Attainment 8 of 85.6 and the highest A-level average points in the country (52.7)."},{"name":"King Edward VI School","location":"Stratford-upon-Avon, Warwickshire","type":"Grammar school · Boys","known":"A boys' grammar school in Stratford-upon-Avon, refounded in 1553 and long associated with William Shakespeare, who is believed to have studied there.","tags":["academics"],"fact":"Progress 8 +1.21 in the latest published tables (2023/24)","city":"Stratford-upon-Avon","region":"Warwickshire","a8":83.3,"p8":1.21,"why":"Attainment 8 of 83.3 with progress of +1.21 — elite on both measures."},{"name":"Michaela Community School","location":"Wembley, London","type":"Free school · Mixed","known":"A free school in Wembley, famous for its strict routines — its pupils record the highest progress in England in the latest published tables.","tags":["academics"],"fact":"Progress 8 +2.56 in the latest published tables (2023/24)","city":"Wembley","region":"London","a8":77.6,"p8":2.56,"why":"The highest Progress 8 in England: +2.56 in the latest published tables — its pupils gain more than two and a half grades per subject beyond expectation."},{"name":"Altrincham Grammar School for Boys","location":"Altrincham, Greater Manchester","type":"Grammar school · Boys","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.32 in the latest published tables (2023/24)","city":"Altrincham","region":"Greater Manchester","a8":78.5,"p8":1.32,"why":"The highest progress of any grammar school (+1.32), with Attainment 8 of 78.5."},{"name":"The Henrietta Barnett School","location":"Hampstead Garden Suburb, London","type":"Grammar school · Girls","known":"A girls' grammar school in Hampstead Garden Suburb, founded in 1911.","tags":["academics"],"fact":"Progress 8 +1.09 in the latest published tables (2023/24)","city":"Hampstead Garden Suburb","region":"London","a8":87.3,"p8":1.09,"why":"The highest Attainment 8 in England — 87.3 in the latest final tables."},{"name":"King Edward VI Grammar School, Chelmsford","location":"Chelmsford, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Chelmsford, Essex for mixed aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.11 in the latest published tables (2023/24)","city":"Chelmsford","region":"Essex","a8":83.3,"p8":1.11,"why":"Attainment 8 of 83.3 and A-level average points of 49.1."},{"name":"Sutton Grammar School","location":"Sutton, London","type":"Grammar school · Boys","known":"Selective state grammar school in Sutton for boys aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.16 in the latest published tables (2023/24)","city":"Sutton","region":"London","a8":80.3,"p8":1.16,"why":"Progress of +1.16 with Attainment 8 of 80.3 — Sutton's grammars dominate their borough."},{"name":"Kendrick School","location":"Reading, Berkshire","type":"Grammar school · Girls","known":"A girls' grammar school in Reading, founded in 1877.","tags":["academics"],"fact":"Progress 8 +1.07 in the latest published tables (2023/24)","city":"Reading","region":"Berkshire","a8":84,"p8":1.07,"why":"Attainment 8 of 84.0 — the highest of any school outside London — with progress of +1.07."},{"name":"The Tiffin Girls' School","location":"Kingston upon Thames, London","type":"Grammar school · Girls","known":"Selective state grammar school in Kingston upon Thames for girls aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.06 in the latest published tables (2023/24)","city":"Kingston upon Thames","region":"London","a8":85.3,"p8":1.06},{"name":"Colchester Royal Grammar School","location":"Colchester, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Colchester, Essex for boys aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.09 in the latest published tables (2023/24)","city":"Colchester","region":"Essex","a8":82.1,"p8":1.09},{"name":"Newstead Wood School","location":"Orpington, London","type":"Grammar school · Girls","known":"Selective state grammar school in Orpington, Bromley for girls aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.05 in the latest published tables (2023/24)","city":"Orpington","region":"London","a8":82.8,"p8":1.05},{"name":"Stratford Girls' Grammar School","location":"Stratford-upon-Avon, Warwickshire","type":"Grammar school · Girls","known":"A girls' grammar school in Stratford-upon-Avon, Warwickshire — the girls' counterpart to the King Edward VI School.","tags":["academics"],"fact":"Progress 8 +1.07 in the latest published tables (2023/24)","city":"Stratford-upon-Avon","region":"Warwickshire","a8":80.6,"p8":1.07},{"name":"Dartford Grammar School","location":"Dartford, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Dartford, Kent, and one of the country's first state schools to build its sixth form around the IB Diploma.","tags":["academics"],"fact":"Progress 8 +1.11 in the latest published tables (2023/24)","city":"Dartford","region":"Kent","a8":79.9,"p8":1.11},{"name":"Dr Challoner's High School","location":"Amersham, Buckinghamshire","type":"Grammar school · Girls","known":"A girls' grammar school in Amersham, Buckinghamshire — the sister school of Dr Challoner's Grammar School.","tags":["academics"],"fact":"Progress 8 +1.11 in the latest published tables (2023/24)","city":"Amersham","region":"Buckinghamshire","a8":79.1,"p8":1.11},{"name":"Pate's Grammar School","location":"Cheltenham, Gloucestershire","type":"Grammar school · Mixed","known":"Selective state grammar school in Cheltenham, Gloucestershire for mixed aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.01 in the latest published tables (2023/24)","city":"Cheltenham","region":"Gloucestershire","a8":82.7,"p8":1.01},{"name":"Nonsuch High School for Girls","location":"Cheam, London","type":"Grammar school · Girls","known":"Selective state grammar school in Sutton for girls aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.02 in the latest published tables (2023/24)","city":"Cheam","region":"London","a8":80.5,"p8":1.02},{"name":"Sutton Coldfield Grammar School for Girls","location":"Sutton Coldfield, West Midlands","type":"Grammar school · Girls","known":"A girls' grammar school in Sutton Coldfield, Birmingham.","tags":["academics"],"fact":"Progress 8 +1.05 in the latest published tables (2023/24)","city":"Sutton Coldfield","region":"West Midlands","a8":79.4,"p8":1.05},{"name":"Altrincham Grammar School for Girls","location":"Altrincham, Greater Manchester","type":"Grammar school · Girls","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.01 in the latest published tables (2023/24)","city":"Altrincham","region":"Greater Manchester","a8":80.6,"p8":1.01},{"name":"Tauheedul Islam Girls' High School","location":"Blackburn, Lancashire","type":"Muslim faith school · Girls","known":"A girls' school in Blackburn that has topped national progress tables in several years, including the latest published one.","tags":["academics"],"fact":"Progress 8 +2.05 in the latest published tables (2023/24)","city":"Blackburn","region":"Lancashire","a8":72.3,"p8":2.05},{"name":"Colchester County High School for Girls","location":"Colchester, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Colchester, Essex for girls aged 11–18.","tags":["academics"],"fact":"Progress 8 +0.99 in the latest published tables (2023/24)","city":"Colchester","region":"Essex","a8":80.6,"p8":0.99},{"name":"Heckmondwike Grammar School","location":"Heckmondwike, West Yorkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Heckmondwike, Kirklees for mixed aged 11–18.","tags":["academics"],"fact":"Progress 8 +1.00 in the latest published tables (2023/24)","city":"Heckmondwike","region":"West Yorkshire","a8":80.2,"p8":1},{"name":"King Edward VI Camp Hill School for Boys","location":"Birmingham, West Midlands","type":"Grammar school · Boys","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["academics"],"fact":"Progress 8 +1.09 in the latest published tables (2023/24)","city":"Birmingham","region":"West Midlands","a8":75.7,"p8":1.09},{"name":"Dr Challoner's Grammar School","location":"Amersham, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in Amersham, Buckinghamshire, founded in 1624 under the will of Dr Robert Chaloner.","tags":["academics"],"fact":"Progress 8 +1.18 in the latest published tables (2023/24)","city":"Amersham","region":"Buckinghamshire","a8":73.9,"p8":1.18},{"name":"St Ambrose College","location":"Altrincham, Greater Manchester","type":"Grammar school · Boys","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":[],"fact":"Progress 8 +1.04 in the latest published tables (2023/24)","city":"Altrincham","region":"Greater Manchester","a8":76.2,"p8":1.04},{"name":"King Edward VI Camp Hill School for Girls","location":"Birmingham, West Midlands","type":"Grammar school · Girls","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":[],"fact":"Progress 8 +0.96 in the latest published tables (2023/24)","city":"Birmingham","region":"West Midlands","a8":80.4,"p8":0.96},{"name":"Colyton Grammar School","location":"Colyton, Devon","type":"Grammar school · Mixed","known":"Selective state grammar school in Colyton, Devon for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.99 in the latest published tables (2023/24)","city":"Colyton","region":"Devon","a8":78.8,"p8":0.99},{"name":"The Royal Grammar School, High Wycombe","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in High Wycombe, Buckinghamshire, with a history stretching back to the sixteenth century.","tags":[],"fact":"Progress 8 +1.13 in the latest published tables (2023/24)","city":"High Wycombe","region":"Buckinghamshire","a8":73.9,"p8":1.13},{"name":"St Michael's Catholic Grammar School","location":"London, London","type":"Grammar school · Girls","known":"Selective state grammar school in London, Barnet for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.98 in the latest published tables (2023/24)","city":"London","region":"London","a8":77.8,"p8":0.98},{"name":"Wallington High School for Girls","location":"Wallington, London","type":"Grammar school · Girls","known":"Selective state grammar school in Wallington, Sutton for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.92 in the latest published tables (2023/24)","city":"Wallington","region":"London","a8":80.5,"p8":0.92},{"name":"Wallington County Grammar School","location":"Wallington, London","type":"Grammar school · Boys","known":"Selective state grammar school in Wallington, Sutton for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.95 in the latest published tables (2023/24)","city":"Wallington","region":"London","a8":77.7,"p8":0.95},{"name":"Mercia School","location":"Sheffield, South Yorkshire","type":"Free school · Mixed","known":"A free school in Sheffield whose pupils record the second-highest progress in England in the latest published tables.","tags":[],"fact":"Progress 8 +2.09 in the latest published tables (2023/24)","city":"Sheffield","region":"South Yorkshire","a8":68.1,"p8":2.09},{"name":"Loreto Grammar School","location":"Altrincham, Greater Manchester","type":"Grammar school · Girls","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":[],"fact":"Progress 8 +1.06 in the latest published tables (2023/24)","city":"Altrincham","region":"Greater Manchester","a8":73.7,"p8":1.06},{"name":"The King's School, Grantham","location":"Grantham, Lincolnshire","type":"Grammar school · Boys","known":"A boys' grammar school in Grantham, Lincolnshire — the school Isaac Newton attended.","tags":[],"fact":"Progress 8 +1.10 in the latest published tables (2023/24)","city":"Grantham","region":"Lincolnshire","a8":72.7,"p8":1.1},{"name":"Ark Greenwich Free School","location":"Greenwich, London","type":"Free school · Mixed","known":"A free school in Greenwich whose pupils make some of the strongest progress in London.","tags":[],"fact":"Progress 8 +1.43 in the latest published tables (2023/24)","city":"Greenwich","region":"London","a8":68.2,"p8":1.43},{"name":"Reading School","location":"Reading, Berkshire","type":"Grammar school · Boys","known":"A boys' grammar school in Reading, founded in 1125 as part of Reading Abbey, among England's oldest schools.","tags":[],"fact":"Progress 8 +0.89 in the latest published tables (2023/24)","city":"Reading","region":"Berkshire","a8":83,"p8":0.89},{"name":"Westcliff High School for Boys","location":"Westcliff-on-Sea, Essex","type":"Grammar school · Boys","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.93 in the latest published tables (2023/24)","city":"Westcliff-on-Sea","region":"Essex","a8":77.6,"p8":0.93},{"name":"St Bernard's Catholic Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.93 in the latest published tables (2023/24)","city":"Slough","region":"Berkshire","a8":77.3,"p8":0.93},{"name":"Beaconsfield High School","location":"Beaconsfield, Buckinghamshire","type":"Grammar school · Girls","known":"Selective state grammar school in Beaconsfield, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.95 in the latest published tables (2023/24)","city":"Beaconsfield","region":"Buckinghamshire","a8":75.9,"p8":0.95},{"name":"Menorah High School for Girls","location":"Neasden, London","type":"Jewish faith school · Girls","known":"An Orthodox Jewish girls' school in north-west London combining very high attainment with exceptional progress.","tags":[],"fact":"Progress 8 +1.58 in the latest published tables (2023/24)","city":"Neasden","region":"London","a8":66.7,"p8":1.58},{"name":"Sir Thomas Rich's School","location":"Gloucester, Gloucestershire","type":"Grammar school · Boys","known":"A boys' grammar school in Gloucester, founded under the will of Sir Thomas Rich in the seventeenth century.","tags":[],"fact":"Progress 8 +0.91 in the latest published tables (2023/24)","city":"Gloucester","region":"Gloucestershire","a8":77.2,"p8":0.91},{"name":"Ashcroft Technology Academy","location":"Putney, London","type":"Academy · Mixed","known":"A Putney academy sponsored by the Ashcroft Charitable Trust, with progress of +1.34.","tags":[],"fact":"Progress 8 +1.34 in the latest published tables (2023/24)","city":"Putney","region":"London","a8":66.7,"p8":1.34},{"name":"Ealing Fields High School","location":"Ealing, London","type":"Free school · Mixed","known":"A Church of England free school in Ealing whose progress score (+1.30) places it among England's strongest.","tags":[],"fact":"Progress 8 +1.30 in the latest published tables (2023/24)","city":"Ealing","region":"London","a8":66.1,"p8":1.3},{"name":"Mossbourne Community Academy","location":"Hackney, London","type":"Academy · Mixed","known":"A Hackney academy long known for turning strong discipline into strong progress — Progress 8 of +1.47 in the latest published tables.","tags":[],"fact":"Progress 8 +1.47 in the latest published tables (2023/24)","city":"Hackney","region":"London","a8":65.1,"p8":1.47},{"name":"Westcliff High School for Girls","location":"Westcliff-on-Sea, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.90 in the latest published tables (2023/24)","city":"Westcliff-on-Sea","region":"Essex","a8":75.6,"p8":0.9},{"name":"Tiffin School","location":"Kingston upon Thames, London","type":"Grammar school · Boys","known":"Selective state grammar school in Kingston upon Thames for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.86 in the latest published tables (2023/24)","city":"Kingston upon Thames","region":"London","a8":79.1,"p8":0.86},{"name":"Upton Court Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.85 in the latest published tables (2023/24)","city":"Slough","region":"Berkshire","a8":79.9,"p8":0.85},{"name":"Mossbourne Victoria Park Academy","location":"Hackney, London","type":"Academy · Mixed","known":"The second Mossbourne academy in Hackney, with progress of +1.54 in the latest published tables.","tags":[],"fact":"Progress 8 +1.54 in the latest published tables (2023/24)","city":"Hackney","region":"London","a8":64.3,"p8":1.54},{"name":"Ada Lovelace Church of England High School","location":"Ealing, London","type":"Free school · Mixed","known":"A Church of England free school in Ealing, named for the mathematician Ada Lovelace, with progress of +1.40.","tags":[],"fact":"Progress 8 +1.40 in the latest published tables (2023/24)","city":"Ealing","region":"London","a8":64.4,"p8":1.4},{"name":"Kesteven and Grantham Girls' School","location":"Grantham, Lincolnshire","type":"Grammar school · Girls","known":"Attainment 8 of 68.8 puts this school inside England's top 200 on GCSE results, and its pupils make progress of +1.04 against similar pupils nationally.","tags":[],"fact":"Progress 8 +1.04 in the latest published tables (2023/24)","city":"Grantham","region":"Lincolnshire","a8":68.8,"p8":1.04},{"name":"The Judd School","location":"Tonbridge, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Tonbridge, Kent, founded in 1888 by the Skinners' Company.","tags":[],"fact":"Progress 8 +0.85 in the latest published tables (2023/24)","city":"Tonbridge","region":"Kent","a8":78.4,"p8":0.85},{"name":"Lawrence Sheriff School","location":"Rugby, Warwickshire","type":"Grammar school · Boys","known":"Selective state grammar school in Rugby, Warwickshire for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.89 in the latest published tables (2023/24)","city":"Rugby","region":"Warwickshire","a8":75.1,"p8":0.89},{"name":"Ilford County High School","location":"Ilford, London","type":"Grammar school · Boys","known":"Selective state grammar school in Ilford, Redbridge for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.87 in the latest published tables (2023/24)","city":"Ilford","region":"London","a8":75.7,"p8":0.87},{"name":"Chesterton Community College","location":"Cambridge, Cambridgeshire","type":"Academy · Mixed","known":"A Cambridge comprehensive whose pupils make progress well above the national average (+1.05).","tags":[],"fact":"Progress 8 +1.05 in the latest published tables (2023/24)","city":"Cambridge","region":"Cambridgeshire","a8":68,"p8":1.05},{"name":"Twyford Church of England High School","location":"Acton, London","type":"Church of England school · Mixed","known":"A Church of England school in Acton with a long record of strong progress (+1.08).","tags":[],"fact":"Progress 8 +1.08 in the latest published tables (2023/24)","city":"Acton","region":"London","a8":67.1,"p8":1.08},{"name":"The Skinners' School","location":"Tunbridge Wells, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Tunbridge Wells, Kent, founded by the Skinners' Company in 1887.","tags":[],"fact":"Progress 8 +0.99 in the latest published tables (2023/24)","city":"Tunbridge Wells","region":"Kent","a8":70.8,"p8":0.99},{"name":"Denmark Road High School","location":"Gloucester, Gloucestershire","type":"Grammar school · Girls","known":"Attainment 8 of 72.9 puts this school inside England's top 200 on GCSE results, and its pupils make progress of +0.93 against similar pupils nationally.","tags":[],"fact":"Progress 8 +0.93 in the latest published tables (2023/24)","city":"Gloucester","region":"Gloucestershire","a8":72.9,"p8":0.93},{"name":"Wycombe High School","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Girls","known":"A girls' grammar school in High Wycombe, Buckinghamshire.","tags":[],"fact":"Progress 8 +0.90 in the latest published tables (2023/24)","city":"High Wycombe","region":"Buckinghamshire","a8":73.9,"p8":0.9},{"name":"Stroud High School","location":"Stroud, Gloucestershire","type":"Grammar school · Girls","known":"A girls' grammar school in Stroud, Gloucestershire.","tags":[],"fact":"Progress 8 +0.85 in the latest published tables (2023/24)","city":"Stroud","region":"Gloucestershire","a8":76.9,"p8":0.85},{"name":"Dame Alice Owen's School","location":"Potters Bar, Hertfordshire","type":"Partially selective school · Mixed","known":"A partially selective school in Potters Bar — part of its intake is chosen by entrance test, the rest by distance.","tags":[],"fact":"Progress 8 +0.92 in the latest published tables (2023/24)","city":"Potters Bar","region":"Hertfordshire","a8":72.9,"p8":0.92},{"name":"Wembley High Technology College","location":"North Wembley, London","type":"Academy · Mixed","known":"A Wembley academy whose pupils make exceptional progress (+1.43) from its intake.","tags":[],"fact":"Progress 8 +1.43 in the latest published tables (2023/24)","city":"North Wembley","region":"London","a8":63.5,"p8":1.43},{"name":"JFS","location":"Kenton, London","type":"Jewish faith school · Mixed","known":"A Jewish comprehensive in Kenton — one of the largest Jewish schools in Europe, and one of London's strongest state schools on both measures.","tags":[],"fact":"Progress 8 +1.16 in the latest published tables (2023/24)","city":"Kenton","region":"London","a8":64.6,"p8":1.16},{"name":"Hasmonean High School for Girls","location":"Hendon, London","type":"Jewish faith school · Girls","known":"An Orthodox Jewish girls' school in Hendon, pairing high attainment with progress of +1.21.","tags":[],"fact":"Progress 8 +1.21 in the latest published tables (2023/24)","city":"Hendon","region":"London","a8":63.7,"p8":1.21},{"name":"The Grey Coat Hospital","location":"Westminster, London","type":"Church of England school · Girls","known":"A Church of England girls' school in Westminster, founded in 1698, still in the heart of the city.","tags":[],"fact":"Progress 8 +1.04 in the latest published tables (2023/24)","city":"Westminster","region":"London","a8":66.6,"p8":1.04},{"name":"Eden Girls' School, Coventry","location":"Coventry, West Midlands","type":"Muslim faith school · Girls","known":"A Muslim girls' school in Coventry whose progress score (+1.52) is among the highest in England, from a lower attainment base than the grammars above it.","tags":[],"fact":"Progress 8 +1.52 in the latest published tables (2023/24)","city":"Coventry","region":"West Midlands","a8":62.6,"p8":1.52},{"name":"Aylesbury Grammar School","location":"Aylesbury, Buckinghamshire","type":"Grammar school · Boys","known":"Selective state grammar school in Aylesbury, Buckinghamshire for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.86 in the latest published tables (2023/24)","city":"Aylesbury","region":"Buckinghamshire","a8":74.5,"p8":0.86},{"name":"West London Free School","location":"Hammersmith, London","type":"Free school · Mixed","known":"Attainment 8 of 69.2 puts this school inside England's top 200 on GCSE results, and its pupils make progress of +0.96 against similar pupils nationally.","tags":[],"fact":"Progress 8 +0.96 in the latest published tables (2023/24)","city":"Hammersmith","region":"London","a8":69.2,"p8":0.96},{"name":"The Cardinal Vaughan Memorial RC School","location":"Holland Park, London","type":"Catholic school · Boys","known":"A Catholic boys' school in Holland Park, known for its music as well as its results.","tags":[],"fact":"Progress 8 +1.00 in the latest published tables (2023/24)","city":"Holland Park","region":"London","a8":67.2,"p8":1},{"name":"Sandringham School","location":"St Albans, Hertfordshire","type":"Academy · Mixed","known":"A large St Albans academy with attainment and progress both well above average.","tags":[],"fact":"Progress 8 +1.06 in the latest published tables (2023/24)","city":"St Albans","region":"Hertfordshire","a8":65.1,"p8":1.06},{"name":"Woodford County High School","location":"Woodford Green, London","type":"Grammar school · Girls","known":"Selective state grammar school in Woodford Green, Redbridge for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.79 in the latest published tables (2023/24)","city":"Woodford Green","region":"London","a8":80.1,"p8":0.79},{"name":"Chislehurst and Sidcup Grammar School","location":"Sidcup, London","type":"Grammar school · Mixed","known":"Selective state grammar school in Sidcup, Bexley for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.82 in the latest published tables (2023/24)","city":"Sidcup","region":"London","a8":75.6,"p8":0.82},{"name":"Avanti House School","location":"Stanmore, London","type":"Hindu faith school · Mixed","known":"A Hindu faith school in Stanmore, with progress well above the national average.","tags":[],"fact":"Progress 8 +1.10 in the latest published tables (2023/24)","city":"Stanmore","region":"London","a8":64,"p8":1.1},{"name":"Dartford Grammar School for Girls","location":"Dartford, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Dartford, Kent, serving the north-west of the county.","tags":[],"fact":"Progress 8 +0.82 in the latest published tables (2023/24)","city":"Dartford","region":"Kent","a8":75.5,"p8":0.82},{"name":"St Peter's Catholic School, Guildford","location":"Guildford, Surrey","type":"Catholic school · Mixed","known":"A Catholic school in Guildford whose pupils make progress of +1.13 — strong even by Surrey standards.","tags":[],"fact":"Progress 8 +1.13 in the latest published tables (2023/24)","city":"Guildford","region":"Surrey","a8":63.6,"p8":1.13},{"name":"Chelmsford County High School for Girls","location":"Chelmsford, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Chelmsford, Essex for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.76 in the latest published tables (2023/24)","city":"Chelmsford","region":"Essex","a8":80.7,"p8":0.76},{"name":"Sale Grammar School","location":"Sale, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Sale, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"Progress 8 +0.80 in the latest published tables (2023/24)","city":"Sale","region":"Greater Manchester","a8":76.1,"p8":0.8},{"name":"The Kingston Academy","location":"Kingston upon Thames, London","type":"Free school · Mixed","known":"A free school in Kingston upon Thames that has quickly built one of the strongest progress records in the south-west London area.","tags":[],"fact":"Progress 8 +1.16 in the latest published tables (2023/24)","city":"Kingston upon Thames","region":"London","a8":62.8,"p8":1.16},{"name":"Sir Joseph Williamson's Mathematical School","location":"Rochester, Kent","type":"Grammar school · Boys","known":"A boys' grammar school in Rochester, Kent, founded as a mathematical school — its name still carries that original brief.","tags":[],"fact":"Progress 8 +0.90 in the latest published tables (2023/24)","city":"Rochester","region":"Kent","a8":69.5,"p8":0.9},{"name":"Chesham Grammar School","location":"Chesham, Buckinghamshire","type":"Grammar school · Mixed","known":"A mixed grammar school in Chesham, Buckinghamshire, drawing pupils from across the Chilterns.","tags":[],"fact":"Progress 8 +0.84 in the latest published tables (2023/24)","city":"Chesham","region":"Buckinghamshire","a8":74,"p8":0.84},{"name":"Urmston Grammar School","location":"Urmston, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Urmston, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"Progress 8 +0.88 in the latest published tables (2023/24)","city":"Urmston","region":"Greater Manchester","a8":71.7,"p8":0.88},{"name":"The Blue Coat School","location":"Liverpool, Merseyside","type":"Grammar school · Mixed","known":"Selective state grammar school in Liverpool for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.77 in the latest published tables (2023/24)","city":"Liverpool","region":"Merseyside","a8":79.5,"p8":0.77},{"name":"South Wilts Grammar School","location":"Salisbury, Wiltshire","type":"Grammar school · Girls","known":"Selective state grammar school in Salisbury, Wiltshire for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.79 in the latest published tables (2023/24)","city":"Salisbury","region":"Wiltshire","a8":77,"p8":0.79},{"name":"Aylesbury High School","location":"Aylesbury, Buckinghamshire","type":"Grammar school · Girls","known":"Selective state grammar school in Aylesbury, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.81 in the latest published tables (2023/24)","city":"Aylesbury","region":"Buckinghamshire","a8":74.3,"p8":0.81},{"name":"Stretford Grammar School","location":"Manchester, Greater Manchester","type":"Grammar school · Mixed","known":"A mixed grammar school in Stretford, Greater Manchester, in the Trafford selective system.","tags":[],"fact":"Progress 8 +0.80 in the latest published tables (2023/24)","city":"Manchester","region":"Greater Manchester","a8":74.4,"p8":0.8},{"name":"King Edward VI Handsworth School","location":"Birmingham, West Midlands","type":"Grammar school · Girls","known":"A girls' grammar school in Handsworth, Birmingham, part of the city's King Edward VI foundation.","tags":[],"fact":"Progress 8 +0.80 in the latest published tables (2023/24)","city":"Birmingham","region":"West Midlands","a8":74.2,"p8":0.8},{"name":"The Latymer School","location":"London, London","type":"Grammar school · Mixed","known":"Selective state grammar school in London, Enfield for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.74 in the latest published tables (2023/24)","city":"London","region":"London","a8":80.1,"p8":0.74},{"name":"Gordon's School","location":"Woking, Surrey","type":"Church of England school · Mixed","known":"A state boarding school near Woking with a military heritage — pupils can board at state-school prices.","tags":[],"fact":"Progress 8 +1.02 in the latest published tables (2023/24)","city":"Woking","region":"Surrey","a8":63.6,"p8":1.02},{"name":"John Hampden Grammar School","location":"High Wycombe, Buckinghamshire","type":"Grammar school · Boys","known":"A boys' grammar school in High Wycombe, Buckinghamshire, named for the parliamentarian John Hampden.","tags":[],"fact":"Progress 8 +0.84 in the latest published tables (2023/24)","city":"High Wycombe","region":"Buckinghamshire","a8":72.3,"p8":0.84},{"name":"Langley Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Langley, Slough for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.75 in the latest published tables (2023/24)","city":"Slough","region":"Berkshire","a8":77.6,"p8":0.75},{"name":"Tonbridge Grammar School","location":"Tonbridge, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Tonbridge, Kent, whose sixth form centres on the IB Diploma.","tags":[],"fact":"Progress 8 +0.75 in the latest published tables (2023/24)","city":"Tonbridge","region":"Kent","a8":77.2,"p8":0.75},{"name":"Bishop Vesey's Grammar School","location":"Sutton Coldfield, West Midlands","type":"Grammar school · Boys","known":"Selective state grammar school in Sutton Coldfield, Birmingham for boys aged 11–18.","tags":[],"fact":"Progress 8 +0.75 in the latest published tables (2023/24)","city":"Sutton Coldfield","region":"West Midlands","a8":77.1,"p8":0.75},{"name":"Herschel Grammar School","location":"Slough, Berkshire","type":"Grammar school · Mixed","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Progress 8 +0.76 in the latest published tables (2023/24)","city":"Slough","region":"Berkshire","a8":75.8,"p8":0.76},{"name":"Upton Hall School FCJ","location":"Upton, Merseyside","type":"Grammar school · Girls","known":"Attainment 8 of 65.6 puts this school inside England's top 200 on GCSE results, and its pupils make progress of +0.91 against similar pupils nationally.","tags":[],"fact":"Progress 8 +0.91 in the latest published tables (2023/24)","city":"Upton","region":"Merseyside","a8":65.6,"p8":0.91},{"name":"Gunnersbury Catholic School","location":"Brentford, London","type":"Catholic school · Boys","known":"A Catholic boys' school in Brentford with progress close to +1.00.","tags":[],"fact":"Progress 8 +0.99 in the latest published tables (2023/24)","city":"Brentford","region":"London","a8":63.5,"p8":0.99},{"name":"The Holt School","location":"Wokingham, Berkshire","type":"Academy · Girls","known":"A girls' school in Wokingham with attainment in England's top 200 and progress close to a full grade per subject.","tags":[],"fact":"Progress 8 +0.96 in the latest published tables (2023/24)","city":"Wokingham","region":"Berkshire","a8":63.7,"p8":0.96},{"name":"Devonport High School for Girls","location":"Plymouth, Devon","type":"Grammar school · Girls","known":"Selective state grammar school in Plymouth for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.78 in the latest published tables (2023/24)","city":"Plymouth","region":"Devon","a8":73.8,"p8":0.78},{"name":"Eden Girls' School, Waltham Forest","location":"Walthamstow, London","type":"Muslim faith school · Girls","known":"A Muslim girls' school in Walthamstow, part of the same family of schools as the Coventry Eden Girls'.","tags":[],"fact":"Progress 8 +0.94 in the latest published tables (2023/24)","city":"Walthamstow","region":"London","a8":63.5,"p8":0.94},{"name":"Southend High School for Girls","location":"Southend-on-Sea, Essex","type":"Grammar school · Girls","known":"Selective state grammar school in Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"Progress 8 +0.74 in the latest published tables (2023/24)","city":"Southend-on-Sea","region":"Essex","a8":75,"p8":0.74},{"name":"Tunbridge Wells Girls' Grammar School","location":"Tunbridge Wells, Kent","type":"Grammar school · Girls","known":"A girls' grammar school in Tunbridge Wells, Kent.","tags":[],"fact":"Progress 8 +0.77 in the latest published tables (2023/24)","city":"Tunbridge Wells","region":"Kent","a8":73.4,"p8":0.77}];

const USA_PUBLIC_SCHOOLS = [{"name":"Central Magnet School","location":"Murfreesboro, TN","type":"Magnet school","known":"Selective magnet drawing students from across Rutherford County, Tennessee.","tags":[],"why":"No. 1 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":799,"ratio":"17:1"}},{"name":"Signature School","location":"Evansville, IN","type":"Charter school","known":"Charter school in downtown Evansville whose curriculum is built around AP and IB courses.","tags":[],"why":"No. 2 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":384,"ratio":"13:1"}},{"name":"Julia R. Masterman Secondary School","location":"Philadelphia, PA","type":"Magnet school","known":"Special-admission magnet in Philadelphia, founded in 1958.","tags":[],"why":"No. 3 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":496,"ratio":"22:1"}},{"name":"Davidson Academy","location":"Reno, NV","type":"Magnet school","known":"Public school for profoundly gifted students, located on the University of Nevada, Reno campus.","tags":[],"why":"No. 4 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 95%","band":"Top 10","stats":{"students":126}},{"name":"School Without Walls High School","location":"Washington, DC","type":"Magnet school","known":"Application magnet on the George Washington University campus in Washington, DC.","tags":[],"why":"No. 5 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 99%","band":"Top 10","stats":{"students":606,"ratio":"16:1"}},{"name":"Thomas Jefferson High School for Science and Technology","location":"Alexandria, VA","type":"Exam school","known":"Founded in 1985; admission is competitive and open to students across five Northern Virginia jurisdictions.","tags":[],"why":"No. 6 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":2108,"ratio":"17:1"}},{"name":"Gwinnett School of Mathematics, Science and Technology","location":"Lawrenceville, GA","type":"Magnet school","known":"STEM magnet admitting Gwinnett County students by lottery from a qualified applicant pool.","tags":[],"why":"No. 7 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":1304}},{"name":"The School for the Talented and Gifted (TAG)","location":"Dallas, TX","type":"Magnet school","known":"Dallas magnet whose students are required to complete a minimum of 11 AP courses.","tags":[],"why":"No. 8 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 100%","band":"Top 10","stats":{"students":555}},{"name":"Nikola Tesla STEM High School","location":"Redmond, WA","type":"Magnet school","known":"Lottery-admission STEM choice school in the Lake Washington School District.","tags":[],"why":"No. 9 in the published national composite of college readiness, proficiency and graduation.","fact":"","band":"Top 10","stats":{"students":605,"ratio":"21:1"}},{"name":"Science Academy STEM Magnet","location":"North Hollywood, CA","type":"Magnet school","known":"Small LAUSD STEM magnet in North Hollywood, with about 260 students in grades 9-12.","tags":[],"why":"No. 10 in the published national composite of college readiness, proficiency and graduation.","fact":"Graduation rate: 91.4%","band":"Top 10","stats":{"students":260}},{"name":"Whitney High School","location":"Cerritos, CA","type":"Magnet school","known":"Competitive-admission magnet in Cerritos serving grades 7-12.","tags":[],"fact":"Graduation rate: 98.8%","band":"Top 25","stats":{"students":696,"ratio":"26:1"}},{"name":"International Academy","location":"Bloomfield Hills, MI","type":"Magnet school","known":"Every student completes the full IB Diploma Programme.","tags":[],"fact":"Graduation rate: 99.4%","band":"Top 25","stats":{"students":1370}},{"name":"Pine View School","location":"Osprey, FL","type":"Magnet school","known":"Public school for gifted students, serving grades 2-12 in Sarasota County.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":703,"ratio":"17:1"}},{"name":"Aiken Scholars Academy","location":"Aiken, SC","type":"Magnet school","known":"Magnet high school located on the University of South Carolina Aiken campus.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":176}},{"name":"BASIS Oro Valley","location":"Oro Valley, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":234}},{"name":"BASIS Goodyear","location":"Goodyear, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":80}},{"name":"Oxford Academy","location":"Cypress, CA","type":"Magnet school","known":"Magnet serving grades 7-12; admission is by entrance examination in the Anaheim Union district.","tags":[],"fact":"Graduation rate: 98.9%","band":"Top 25","stats":{"students":817,"ratio":"25:1"}},{"name":"HCS Scholars Academy High","location":"Conway, SC","type":"Magnet school","known":"Horry County magnet located on the Coastal Carolina University campus.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":209}},{"name":"Downingtown STEM Academy","location":"Downingtown, PA","type":"Magnet school","known":"An IB World School pairing the IB Diploma with a STEM-focused curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 25","stats":{"students":962,"ratio":"14:1"}},{"name":"Haas Hall Bentonville","location":"Bentonville, AR","type":"Charter school","known":"Open-enrolment charter school; admission is by random public lottery.","tags":[],"fact":"Graduation rate: 95%","band":"Top 25","stats":{"students":277}},{"name":"International Academy of Macomb","location":"Clinton Township, MI","type":"Magnet school","known":"Macomb County's IB magnet; every student follows the IB curriculum.","tags":[],"fact":"Graduation rate: 97.9%","band":"Top 25","stats":{"students":461}},{"name":"Metro Academic and Classical High School","location":"St. Louis, MO","type":"Magnet school","known":"Selective St. Louis magnet where 99% of students take at least one AP exam.","tags":[],"fact":"Graduation rate: 98.8%","band":"Top 25","stats":{"students":317,"ratio":"14:1"}},{"name":"Academic Magnet High School","location":"North Charleston, SC","type":"Magnet school","known":"Charleston County magnet known for its two-year senior thesis requirement.","tags":[],"fact":"Graduation rate: 99.4%","band":"Top 25","stats":{"students":740,"ratio":"17:1"}},{"name":"Dr. Richard A. Vladovic Harbor Teacher Preparation Academy","location":"Wilmington, CA","type":"Magnet school","known":"LAUSD magnet preparing future teachers, run in partnership with Los Angeles Harbor College.","tags":[],"fact":"Graduation rate: 97.6%","band":"Top 25","stats":{"students":452,"ratio":"25:1"}},{"name":"Carnegie Vanguard High School","location":"Houston, TX","type":"Magnet school","known":"Houston ISD's magnet school for gifted and talented students.","tags":[],"fact":"Graduation rate: 98.5%","band":"Top 25","stats":{"students":855,"ratio":"21:1"}},{"name":"The Early College at Guilford","location":"Greensboro, NC","type":"Magnet school","known":"Early college on the Guilford College campus; students can earn up to two years of college credit.","tags":[],"fact":"Graduation rate: 95%","band":"Top 50","stats":{"students":193}},{"name":"Merrol Hyde Magnet School","location":"Hendersonville, TN","type":"Magnet school","known":"Sumner County magnet school with a K-12 campus in Hendersonville.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":239,"ratio":"15:1"}},{"name":"High Technology High School","location":"Lincroft, NJ","type":"Magnet school","known":"Monmouth County STEM magnet located on the Brookdale Community College campus.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":284,"ratio":"14:1"}},{"name":"BASIS Prescott","location":"Prescott, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 96%","band":"Top 50","stats":{"students":75}},{"name":"Northside College Preparatory High School","location":"Chicago, IL","type":"Magnet school","known":"Chicago selective-enrolment magnet; entry is through the CPS competitive admissions process.","tags":[],"fact":"Graduation rate: 96.9%","band":"Top 50","stats":{"students":1061,"ratio":"16:1"}},{"name":"Marine Academy of Science and Technology (MAST@FIU)","location":"North Miami, FL","type":"Magnet school","known":"Marine-science magnet based at Florida International University's Biscayne Bay Campus.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":489}},{"name":"Hume Fogg Magnet High School","location":"Nashville, TN","type":"Magnet school","known":"Academic magnet housed in a landmark 1916 building in downtown Nashville.","tags":[],"fact":"Graduation rate: 99.5%","band":"Top 50","stats":{"students":885,"ratio":"19:1"}},{"name":"Mansfield Frontier High School","location":"Mansfield, TX","type":"Magnet school","known":"Application-based STEM academy; incoming students must already have completed Algebra I.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":326,"ratio":"14:1"}},{"name":"Open High School","location":"Richmond, VA","type":"Magnet school","known":"Alternative magnet founded in 1970, known for student-designed study programmes.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":171}},{"name":"NeoCity Academy","location":"Kissimmee, FL","type":"Magnet school","known":"STEM magnet that opened in 2019 in Kissimmee's NeoCity development district.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":514}},{"name":"School of Science and Engineering","location":"Dallas, TX","type":"Magnet school","known":"Dallas magnet sharing the Townview Magnet Center campus with TAG and other magnets.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":505}},{"name":"Dr. T.J. Owens Gilroy Early College Academy","location":"Gilroy, CA","type":"Magnet school","known":"Early college academy on the Gavilan College campus; students can graduate with an associate degree.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":304,"ratio":"27:1"}},{"name":"BASIS Chandler","location":"Chandler, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":361}},{"name":"Archimedean Upper Conservatory Charter School","location":"Miami, FL","type":"Charter school","known":"Charter school with a Greek-language and classical studies focus.","tags":[],"fact":"Graduation rate: 98.7%","band":"Top 50","stats":{"students":306}},{"name":"Edison Academy Magnet School","location":"Edison, NJ","type":"Magnet school","known":"Middlesex County magnet for science, mathematics and engineering technologies.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":173,"ratio":"14:1"}},{"name":"International School","location":"Bellevue, WA","type":"Magnet school","known":"Bellevue choice school where all students take a core of AP and IB courses; admission by lottery.","tags":[],"fact":"","band":"Top 50","stats":{"students":317,"ratio":"19:1"}},{"name":"BASIS Mesa","location":"Mesa, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":137}},{"name":"Liberal Arts and Science Academy (LASA)","location":"Austin, TX","type":"Magnet school","known":"Austin's liberal arts and science magnet, sharing a campus with LBJ High School.","tags":[],"fact":"Graduation rate: 99.7%","band":"Top 50","stats":{"students":1616}},{"name":"Boston Latin School","location":"Boston, MA","type":"Exam school","known":"Founded in 1635, the oldest public school in the United States; admission is by entrance exam.","tags":[],"fact":"Graduation rate: 98.7%","band":"Top 50","stats":{"students":1611,"ratio":"18:1"}},{"name":"Irma Lerma Rangel Young Women's Leadership School","location":"Dallas, TX","type":"Magnet school","known":"All-girls magnet named for Texas legislator Irma Lerma Rangel.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":284}},{"name":"Eastern Technical High School","location":"Baltimore, MD","type":"Magnet school","known":"Baltimore County magnet where students enrol in career-major programmes.","tags":[],"fact":"Graduation rate: 95%","band":"Top 50","stats":{"students":1330,"ratio":"20:1"}},{"name":"West Shore Junior/Senior High School","location":"Melbourne, FL","type":"Magnet school","known":"Brevard County school of choice serving grades 7-12; students apply from across the county.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":579,"ratio":"18:1"}},{"name":"STEM Early College at N.C. A&T","location":"Greensboro, NC","type":"Magnet school","known":"Early college on the North Carolina A&T campus; students can earn up to 60 college credits.","tags":[],"fact":"Graduation rate: 95%","band":"Top 50","stats":{"students":192}},{"name":"Judge Barefoot Sanders Law Magnet","location":"Dallas, TX","type":"Magnet school","known":"Dallas magnet at the Townview campus focused on law and legal professions.","tags":[],"fact":"Graduation rate: 100%","band":"Top 50","stats":{"students":494}},{"name":"University High School","location":"Tucson, AZ","type":"Magnet school","known":"Selective Tucson magnet with a college-preparatory curriculum tied to the University of Arizona.","tags":[],"fact":"Graduation rate: 98.2%","band":"Top 50","stats":{"students":982}},{"name":"BASIS Scottsdale","location":"Scottsdale, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":311}},{"name":"BASIS Flagstaff","location":"Flagstaff, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 97.1%","band":"Top 100","stats":{"students":118}},{"name":"Benjamin Franklin High School","location":"New Orleans, LA","type":"Charter school","known":"Selective-admission charter school, long New Orleans' flagship public high school.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":1056,"ratio":"17:1"}},{"name":"Walter Payton College Preparatory High School","location":"Chicago, IL","type":"Magnet school","known":"Chicago selective-enrolment magnet named for Bears running back Walter Payton.","tags":[],"fact":"Graduation rate: 95.3%","band":"Top 100","stats":{"students":1260}},{"name":"Jose Marti Mast 6-12 Academy","location":"Hialeah, FL","type":"Magnet school","known":"STEM magnet in Hialeah with marine and environmental science themes.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":513,"ratio":"21:1"}},{"name":"Charter School of Wilmington","location":"Wilmington, DE","type":"Charter school","known":"STEM-focused charter sharing a Wilmington campus with the Cab Calloway School of the Arts.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":977}},{"name":"BASIS San Antonio - Shavano Campus","location":"San Antonio, TX","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 98.6%","band":"Top 100","stats":{"students":371}},{"name":"BASIS Tucson North","location":"Tucson, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":227}},{"name":"Union County Magnet High School","location":"Scotch Plains, NJ","type":"Magnet school","known":"Union County magnet for science, mathematics and technology.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":297,"ratio":"21:1"}},{"name":"City High Middle School","location":"Grand Rapids, MI","type":"Magnet school","known":"Grand Rapids school offering the full IB continuum (Middle Years and Diploma programmes).","tags":[],"fact":"Graduation rate: 99.1%","band":"Top 100","stats":{"students":599,"ratio":"23:1"}},{"name":"BASIS Ahwatukee","location":"Phoenix, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":196}},{"name":"BASIS Peoria","location":"Peoria, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":286}},{"name":"Stanton College Preparatory School","location":"Jacksonville, FL","type":"Magnet school","known":"Founded in 1868, Florida's oldest continuously operating high school; now an IB magnet.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":1270,"ratio":"17:1"}},{"name":"University High School","location":"Fresno, CA","type":"Charter school","known":"Charter school on the Fresno State campus, where students take university courses.","tags":[],"fact":"Graduation rate: 99.1%","band":"Top 100","stats":{"students":498}},{"name":"duPont Manual High School","location":"Louisville, KY","type":"Magnet school","known":"Louisville magnet whose five programmes include the Youth Performing Arts School conservatory.","tags":[],"fact":"Graduation rate: 98.9%","band":"Top 100","stats":{"students":1898,"ratio":"17:1"}},{"name":"Haynes Academy School for Advanced Studies","location":"Metairie, LA","type":"Magnet school","known":"Jefferson Parish magnet for advanced studies; admission requires qualifying test scores.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":498,"ratio":"28:1"}},{"name":"Coeur d'Alene Charter Academy","location":"Coeur d'Alene, ID","type":"Charter school","known":"Idaho charter school with a classical, liberal-arts curriculum.","tags":[],"fact":"Graduation rate: 97.9%","band":"Top 100","stats":{"students":230,"ratio":"19:1"}},{"name":"Albuquerque Institute of Math and Science","location":"Albuquerque, NM","type":"Charter school","known":"Charter school for grades 6-12 located on the University of New Mexico campus.","tags":[],"fact":"","band":"Top 100","stats":{"students":138}},{"name":"California Academy of Mathematics and Science","location":"Carson, CA","type":"Magnet school","known":"Magnet on the Cal State Dominguez Hills campus; students take college courses.","tags":[],"fact":"Graduation rate: 97.6%","band":"Top 100","stats":{"students":673}},{"name":"Columbus High School","location":"Columbus, GA","type":"Magnet school","known":"Public magnet for the liberal arts, founded in 1890.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":1161,"ratio":"19:1"}},{"name":"Haas Hall Academy at the Lane","location":"Rogers, AR","type":"Charter school","known":"Open-enrolment charter school; admission is by random public lottery.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":168}},{"name":"Biotechnology High School","location":"Freehold, NJ","type":"Magnet school","known":"Monmouth County magnet devoted to biotechnology and laboratory research.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":315,"ratio":"12:1"}},{"name":"Brooklyn Latin School","location":"Brooklyn, NY","type":"Exam school","known":"One of New York City's specialised high schools; admission is via the SHSAT exam.","tags":[],"fact":"Graduation rate: 99%","band":"Top 100","stats":{"students":772}},{"name":"BASIS Phoenix","location":"Phoenix, AZ","type":"Charter school","known":"Public charter school in the BASIS network, known for an accelerated, AP-heavy curriculum.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":300}},{"name":"Woodbridge Academy Magnet School","location":"Woodbridge, NJ","type":"Magnet school","known":"Middlesex County magnet for allied health and biomedical sciences.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":288,"ratio":"14:1"}},{"name":"Walnut Hills High School","location":"Cincinnati, OH","type":"Exam school","known":"Admission is by examination; the school is known for its classical, Latin-based curriculum.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":1665,"ratio":"19:1"}},{"name":"International School of Beaverton","location":"Beaverton, OR","type":"Magnet school","known":"IB school for grades 6-12 where every student pursues the IB Diploma in the final two years.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":411,"ratio":"21:1"}},{"name":"Bergen County Academies","location":"Hackensack, NJ","type":"Magnet school","known":"County magnet whose students choose one of seven specialised academies.","tags":[],"fact":"Graduation rate: 99%","band":"Top 100","stats":{"students":1130,"ratio":"12:1"}},{"name":"Gilbert Classical Academy High School","location":"Gilbert, AZ","type":"Magnet school","known":"Gilbert choice academy with a classical curriculum including Latin and Great Books seminars.","tags":[],"fact":"Graduation rate: 98.9%","band":"Top 100","stats":{"students":379,"ratio":"19:1"}},{"name":"Lane Technical High School","location":"Chicago, IL","type":"Magnet school","known":"Chicago's largest high school, and a selective-enrolment magnet.","tags":[],"fact":"Graduation rate: 95.7%","band":"Top 100","stats":{"students":4389,"ratio":"17:1"}},{"name":"Suncoast Community High School","location":"Riviera Beach, FL","type":"Magnet school","known":"Palm Beach County magnet combining IB with STEM and computer-science programmes.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":1522}},{"name":"Pacific Collegiate Charter","location":"Santa Cruz, CA","type":"Charter school","known":"Charter school founded in 1999 with a college-preparatory liberal arts curriculum.","tags":[],"fact":"Graduation rate: 94.5%","band":"Top 100","stats":{"students":336}},{"name":"Academy for Information Technology","location":"Scotch Plains, NJ","type":"Magnet school","known":"Union County magnet for information technology, on the shared UCVTS campus in Scotch Plains.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":307,"ratio":"21:1"}},{"name":"Bergen County Technical High School - Teterboro","location":"Teterboro, NJ","type":"Magnet school","known":"Career-focused technical magnet in the Bergen County school district.","tags":[],"fact":"Graduation rate: 99.4%","band":"Top 100","stats":{"students":665,"ratio":"10:1"}},{"name":"Martin Luther King Jr. Magnet School","location":"Nashville, TN","type":"Magnet school","known":"Academic magnet sharing a campus with Pearl-Cohn High School in Nashville.","tags":[],"fact":"Graduation rate: 98.8%","band":"Top 100","stats":{"students":965}},{"name":"iPreparatory Academy","location":"Miami, FL","type":"Magnet school","known":"Magnet school in Miami, Florida.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":130}},{"name":"TERRA Environmental Research Institute","location":"Miami, FL","type":"Magnet school","known":"Magnet focused on environmental research, robotics and medical sciences.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":1644,"ratio":"25:1"}},{"name":"Illinois Mathematics and Science Academy","location":"Aurora, IL","type":"Magnet school","known":"State-funded residential STEM school; students live on the Aurora campus.","tags":[],"fact":"","band":"Top 100","stats":{"students":656}},{"name":"Onslow Early College","location":"Jacksonville, NC","type":"Magnet school","known":"Early college on the Coastal Carolina Community College campus in Jacksonville, NC.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":189}},{"name":"Collegiate School Of Medicine and Bioscience","location":"St. Louis, MO","type":"Magnet school","known":"St. Louis magnet high school focused on medicine and bioscience.","tags":[],"fact":"Graduation rate: 96%","band":"Top 100","stats":{"students":332,"ratio":"16:1"}},{"name":"DeBakey High School for Health Professions","location":"Houston, TX","type":"Magnet school","known":"Health-professions magnet created with Baylor College of Medicine in Houston.","tags":[],"fact":"Graduation rate: 99%","band":"Top 100","stats":{"students":929,"ratio":"16:1"}},{"name":"Lynbrook High School","location":"San Jose, CA","type":"Public high school","known":"Public high school in San Jose, California.","tags":[],"fact":"Graduation rate: 97.8%","band":"Top 100","stats":{"students":1702,"ratio":"23:1"}},{"name":"Millennium 6-12 Collegiate Academy","location":"Tamarac, FL","type":"Magnet school","known":"High-school entry is selective, based on dual-enrolment eligibility with Broward College.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":268}},{"name":"Edgewood Jr/Sr High School","location":"Merritt Island, FL","type":"Magnet school","known":"Magnet school in Merritt Island, Florida.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":600}},{"name":"Patrick F. Taylor Science and Technology Academy","location":"Avondale, LA","type":"Magnet school","known":"Science and technology magnet academy drawing applicants from across Jefferson Parish.","tags":[],"fact":"Graduation rate: 95%","band":"Top 100","stats":{"students":498,"ratio":"20:1"}},{"name":"Design and Architecture Senior High School","location":"Miami, FL","type":"Magnet school","known":"Magnet where students specialise in design fields from architecture to fashion and film.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":486,"ratio":"18:1"}},{"name":"Richards School for Young Women Leaders","location":"Austin, TX","type":"Magnet school","known":"Austin all-girls magnet focused on STEM and leadership, named for former Texas governor Ann Richards.","tags":[],"fact":"Graduation rate: 98.9%","band":"Top 100","stats":{"students":436,"ratio":"17:1"}},{"name":"Mission San Jose High School","location":"Fremont, CA","type":"Public high school","known":"Public high school in Fremont, California.","tags":[],"fact":"Graduation rate: 95.2%","band":"Top 100","stats":{"students":1794,"ratio":"25:1"}},{"name":"Jones College Preparatory High School","location":"Chicago, IL","type":"Magnet school","known":"Chicago selective-enrolment magnet in the South Loop.","tags":[],"fact":"Graduation rate: 94.9%","band":"Top 100","stats":{"students":1954}},{"name":"Young Women's Leadership Academy","location":"San Antonio, TX","type":"Magnet school","known":"San Antonio all-girls magnet (grades 6-12) focused on STEM and leadership.","tags":[],"fact":"Graduation rate: 100%","band":"Top 100","stats":{"students":265}}];

const US_FINANCE_SCHOOLS = [{"name":"University of Pennsylvania","location":"Philadelphia, PA","type":"Private non-profit university","known":"The Wharton School — founded in 1881 as the first collegiate school of business; undergraduates take a B.S. in Economics with concentrations such as finance.","tags":["academics"],"fact":"Undergraduate finance programme placed first in published programme rankings. Wharton undergraduates graduate with a B.S. in Economics, so the school does not appear in federal 'Finance, General' degree counts.","why":"First in the published undergraduate finance-programme rankings — and first in the independent 2026 undergraduate business-school rankings too."},{"name":"New York University","location":"New York, NY","type":"Private non-profit university","known":"The Stern School of Business, in Greenwich Village — undergraduates take a B.S. in Business with a finance concentration, a short walk from Wall Street.","tags":["academics"],"fact":"Undergraduate finance programme placed second in published programme rankings; its degrees are recorded under business, not 'Finance, General'.","why":"Second in the published undergraduate finance-programme rankings, with Wall Street as its home recruiting ground."},{"name":"University of Michigan","location":"Ann Arbor, MI","type":"Public university","known":"The Ross School of Business — undergraduates take a BBA, with finance one of its most recruited concentrations.","tags":["academics"],"fact":"Undergraduate finance programme placed third in published programme rankings; its BBA degrees are not filed under 'Finance, General'.","why":"Third in the published undergraduate finance-programme rankings, and a fixture of bank and consultancy recruiting rounds."},{"name":"Massachusetts Institute of Technology","location":"Cambridge, MA","type":"Private non-profit university","known":"The Sloan School of Management — the undergraduate management degree offers a finance concentration built on MIT's quantitative strength.","tags":["academics"],"fact":"Undergraduate finance programme placed fourth in published programme rankings; the degree is recorded as management, not 'Finance, General'.","why":"Fourth in the published undergraduate finance-programme rankings — the most quantitative programme in this tier."},{"name":"The University of Texas at Austin","location":"Austin, TX","type":"Public university","known":"A public university in Austin, TX, with 417 recorded bachelor's completions in Finance, General.","tags":[],"fact":"417 bachelor's completions in Finance, General","why":"Fifth in the published undergraduate finance-programme rankings — the strongest large public programme in the tier."},{"name":"University of California, Berkeley","location":"Berkeley, CA","type":"Public university","known":"The Haas School of Business — the undergraduate business programme admits students after two years of university study, with finance among its core tracks.","tags":["academics"],"fact":"Undergraduate finance programme placed sixth in published programme rankings; its business degrees are not filed under 'Finance, General'.","why":"Sixth in the published undergraduate finance-programme rankings, and the highest-placed public programme on the US west coast."},{"name":"Boston College","location":"Chestnut Hill, MA","type":"Private non-profit university","known":"A private non-profit university in Chestnut Hill, MA, with 209 recorded bachelor's completions in Finance, General.","tags":[],"fact":"209 bachelor's completions in Finance, General","why":"Seventh in the published undergraduate finance-programme rankings."},{"name":"Carnegie Mellon University","location":"Pittsburgh, PA","type":"Private non-profit university","known":"The Tepper School of Business — a small, quantitative undergraduate business programme with a finance track.","tags":["academics"],"fact":"Undergraduate finance programme placed eighth in published programme rankings; its business degrees are not filed under 'Finance, General'.","why":"Eighth in the published undergraduate finance-programme rankings."},{"name":"Indiana University Bloomington","location":"Bloomington, IN","type":"Public university","known":"The Kelley School of Business — one of the largest undergraduate business schools in the United States, with a well-known investment banking workshop.","tags":["academics","value"],"fact":"Undergraduate finance programme placed ninth in published programme rankings.","why":"Ninth in the published undergraduate finance-programme rankings — a public-university programme placing graduates into the same banks as far costlier private rivals."},{"name":"University of North Carolina, Chapel Hill","location":"Chapel Hill, NC","type":"Public university","known":"The Kenan-Flagler Business School — undergraduates enter the business programme after their first year, with finance a leading concentration.","tags":["academics","value"],"fact":"Undergraduate finance programme placed tenth in published programme rankings.","why":"Tenth in the published undergraduate finance-programme rankings."},{"name":"University of Virginia","location":"Charlottesville, VA","type":"Public university","known":"The McIntire School of Commerce — a two-year undergraduate commerce programme entered in the third year, with a finance concentration.","tags":["academics","value"],"fact":"Placed second in the independent 2026 undergraduate business-programme rankings; its commerce degrees are not filed under 'Finance, General'.","why":"Second in the independent 2026 undergraduate business-programme rankings — the strongest public programme in that table."},{"name":"Cornell University","location":"Ithaca, NY","type":"Private non-profit university","known":"The Dyson School of Applied Economics and Management, within the SC Johnson College of Business — finance is one of its concentrations.","tags":["academics"],"fact":"Placed third in the independent 2026 undergraduate business-programme rankings; its applied economics degrees are not filed under 'Finance, General'.","why":"Third in the independent 2026 undergraduate business-programme rankings."},{"name":"University of Southern California","location":"Los Angeles, CA","type":"Private non-profit university","known":"The Marshall School of Business — the undergraduate business degree includes a finance concentration, with Los Angeles as its recruiting base.","tags":["academics"],"fact":"Placed fifth in the independent 2026 undergraduate business-programme rankings; its business degrees are not filed under 'Finance, General'.","why":"Fifth in the independent 2026 undergraduate business-programme rankings."},{"name":"Georgetown University","location":"Washington, DC","type":"Private non-profit university","known":"A private Jesuit university in Washington, DC, founded in 1789.","tags":["heritage"],"fact":"197 bachelor's completions in Finance, General","why":"Seventh in the independent 2026 undergraduate business-programme rankings, with the second-strongest career outcomes in that table."},{"name":"University of Notre Dame","location":"Notre Dame, IN","type":"Private non-profit university","known":"A private Catholic university in Indiana, founded in 1842; its Mendoza College of Business is nationally known.","tags":[],"fact":"297 bachelor's completions in Finance, General","why":"Ninth in the independent 2026 undergraduate business-programme rankings."},{"name":"Emory University","location":"Atlanta, GA","type":"Private non-profit university","known":"The Goizueta Business School — students enter the BBA programme after two years in Emory's liberal-arts core, with finance among its areas of depth.","tags":["academics"],"fact":"Placed tenth in the independent 2026 undergraduate business-programme rankings; its BBA degrees are not filed under 'Finance, General'.","why":"Tenth in the independent 2026 undergraduate business-programme rankings."},{"name":"Washington University in St. Louis","location":"St. Louis, MO","type":"Private non-profit university","known":"The Olin Business School — a small undergraduate business programme with a finance major.","tags":["academics"],"fact":"Placed eleventh in the independent 2026 undergraduate business-programme rankings.","why":"Eleventh in the independent 2026 undergraduate business-programme rankings."},{"name":"Wake Forest University","location":"Winston-Salem, NC","type":"Private non-profit university","known":"A private non-profit university in Winston-Salem, NC, with 133 recorded bachelor's completions in Finance, General.","tags":[],"fact":"133 bachelor's completions in Finance, General","why":"Thirteenth in the independent 2026 undergraduate business-programme rankings — it was last on the old size-only order, which is the clearest illustration of what that order missed."},{"name":"Villanova University","location":"Villanova, PA","type":"Private non-profit university","known":"A private non-profit university in Villanova, PA, with 214 recorded bachelor's completions in Finance, General.","tags":[],"fact":"214 bachelor's completions in Finance, General","why":"Fourteenth in the independent 2026 undergraduate business-programme rankings."},{"name":"Georgia Institute of Technology","location":"Atlanta, GA","type":"Public university","known":"The Scheller College of Business — the undergraduate business degree offers a finance concentration, in Atlanta's Midtown technology district.","tags":["academics","value"],"fact":"Placed in the top fifteen of the independent 2026 undergraduate business-programme rankings; its business degrees are not filed under 'Finance, General'.","why":"In the top fifteen of the independent 2026 undergraduate business-programme rankings."},{"name":"Ohio State University","location":"Columbus, OH","type":"Public university","known":"A public university in Columbus, OH, with 893 recorded bachelor's completions in Finance, General.","tags":[],"fact":"893 bachelor's completions in Finance, General"},{"name":"CUNY Baruch College","location":"New York, NY","type":"Public university","known":"CUNY's business college in Manhattan; its Zicklin School of Business is one of the largest business schools in the United States.","tags":[],"fact":"827 bachelor's completions in Finance, General"},{"name":"Florida State University","location":"Tallahassee, FL","type":"Public university","known":"A public university in Tallahassee, FL, with 627 recorded bachelor's completions in Finance, General.","tags":[],"fact":"627 bachelor's completions in Finance, General"},{"name":"Pennsylvania State University","location":"University Park, PA","type":"Public university","known":"A public university in University Park, PA, with 533 recorded bachelor's completions in Finance, General.","tags":[],"fact":"533 bachelor's completions in Finance, General"},{"name":"Rutgers University, New Brunswick","location":"New Brunswick, NJ","type":"Public university","known":"New Jersey's flagship public research university, founded in 1766.","tags":["heritage"],"fact":"490 bachelor's completions in Finance, General"},{"name":"Florida International University","location":"Miami, FL","type":"Public university","known":"A public university in Miami, FL, with 486 recorded bachelor's completions in Finance, General.","tags":[],"fact":"486 bachelor's completions in Finance, General"},{"name":"University of Georgia","location":"Athens, GA","type":"Public university","known":"A public university in Athens, GA, with 463 recorded bachelor's completions in Finance, General.","tags":[],"fact":"463 bachelor's completions in Finance, General"},{"name":"The University of Alabama","location":"Tuscaloosa, AL","type":"Public university","known":"A public university in Tuscaloosa, AL, with 454 recorded bachelor's completions in Finance, General.","tags":[],"fact":"454 bachelor's completions in Finance, General"},{"name":"University of South Florida","location":"Tampa, FL","type":"Public university","known":"A public university in Tampa, FL, with 428 recorded bachelor's completions in Finance, General.","tags":[],"fact":"428 bachelor's completions in Finance, General"},{"name":"Arizona State University","location":"Tempe, AZ","type":"Public university","known":"A public university in Tempe, AZ, with 427 recorded bachelor's completions in Finance, General.","tags":[],"fact":"427 bachelor's completions in Finance, General"},{"name":"Michigan State University","location":"East Lansing, MI","type":"Public university","known":"A public university in East Lansing, MI, with 398 recorded bachelor's completions in Finance, General.","tags":[],"fact":"398 bachelor's completions in Finance, General"},{"name":"University of Arkansas","location":"Fayetteville, AR","type":"Public university","known":"A public university in Fayetteville, AR, with 382 recorded bachelor's completions in Finance, General.","tags":[],"fact":"382 bachelor's completions in Finance, General"},{"name":"University of Houston","location":"Houston, TX","type":"Public university","known":"A public university in Houston, TX, with 381 recorded bachelor's completions in Finance, General.","tags":[],"fact":"381 bachelor's completions in Finance, General"},{"name":"Clemson University","location":"Clemson, SC","type":"Public university","known":"A public university in Clemson, SC, with 380 recorded bachelor's completions in Finance, General.","tags":[],"fact":"380 bachelor's completions in Finance, General"},{"name":"University of South Carolina, Columbia","location":"Columbia, SC","type":"Public university","known":"A public university in Columbia, SC, with 379 recorded bachelor's completions in Finance, General.","tags":[],"fact":"379 bachelor's completions in Finance, General"},{"name":"University of Central Florida","location":"Orlando, FL","type":"Public university","known":"A public university in Orlando, FL, with 374 recorded bachelor's completions in Finance, General.","tags":[],"fact":"374 bachelor's completions in Finance, General"},{"name":"University of Iowa","location":"Iowa City, IA","type":"Public university","known":"A public university in Iowa City, IA, with 360 recorded bachelor's completions in Finance, General.","tags":[],"fact":"360 bachelor's completions in Finance, General"},{"name":"University of Maryland-College Park","location":"College Park, MD","type":"Public university","known":"A public university in College Park, MD, with 359 recorded bachelor's completions in Finance, General.","tags":[],"fact":"359 bachelor's completions in Finance, General"},{"name":"University of North Carolina at Charlotte","location":"Charlotte, NC","type":"Public university","known":"A public university in Charlotte, NC, with 359 recorded bachelor's completions in Finance, General.","tags":[],"fact":"359 bachelor's completions in Finance, General"},{"name":"University of Minnesota, Twin Cities","location":"Minneapolis, MN","type":"Public university","known":"A public university in Minneapolis, MN, with 330 recorded bachelor's completions in Finance, General.","tags":[],"fact":"330 bachelor's completions in Finance, General"},{"name":"Virginia Polytechnic Institute and State University","location":"Blacksburg, VA","type":"Public university","known":"Virginia Tech, a large public land-grant university in Blacksburg, Virginia.","tags":[],"fact":"329 bachelor's completions in Finance, General"},{"name":"Auburn University","location":"Auburn, AL","type":"Public university","known":"A public university in Auburn, AL, with 326 recorded bachelor's completions in Finance, General.","tags":[],"fact":"326 bachelor's completions in Finance, General"},{"name":"University of Massachusetts-Amherst","location":"Amherst, MA","type":"Public university","known":"A public university in Amherst, MA, with 323 recorded bachelor's completions in Finance, General.","tags":[],"fact":"323 bachelor's completions in Finance, General"},{"name":"Miami University, Oxford","location":"Oxford, OH","type":"Public university","known":"A public university in Oxford, OH, with 319 recorded bachelor's completions in Finance, General.","tags":[],"fact":"319 bachelor's completions in Finance, General"},{"name":"Texas Tech University","location":"Lubbock, TX","type":"Public university","known":"A public university in Lubbock, TX, with 309 recorded bachelor's completions in Finance, General.","tags":[],"fact":"309 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-Madison","location":"Madison, WI","type":"Public university","known":"A public university in Madison, WI, with 306 recorded bachelor's completions in Finance, General.","tags":[],"fact":"306 bachelor's completions in Finance, General"},{"name":"The University of Tennessee-Knoxville","location":"Knoxville, TN","type":"Public university","known":"A public university in Knoxville, TN, with 305 recorded bachelor's completions in Finance, General.","tags":[],"fact":"305 bachelor's completions in Finance, General"},{"name":"Tulane University of Louisiana","location":"New Orleans, LA","type":"Private non-profit university","known":"A private non-profit university in New Orleans, LA, with 304 recorded bachelor's completions in Finance, General.","tags":[],"fact":"304 bachelor's completions in Finance, General"},{"name":"University of Cincinnati-Main Campus","location":"Cincinnati, OH","type":"Public university","known":"A public university in Cincinnati, OH, with 303 recorded bachelor's completions in Finance, General.","tags":[],"fact":"303 bachelor's completions in Finance, General"},{"name":"Fort Hays State University","location":"Hays, KS","type":"Public university","known":"A public university in Hays, KS, with 290 recorded bachelor's completions in Finance, General.","tags":[],"fact":"290 bachelor's completions in Finance, General"},{"name":"Texas A&M University-College Station","location":"College Station, TX","type":"Public university","known":"A public university in College Station, TX, with 289 recorded bachelor's completions in Finance, General.","tags":[],"fact":"289 bachelor's completions in Finance, General"},{"name":"Bentley University","location":"Waltham, MA","type":"Private non-profit university","known":"A business-focused private university in Waltham, Massachusetts, built around finance, accountancy and analytics.","tags":[],"fact":"284 bachelor's completions in Finance, General"},{"name":"Grand Canyon University","location":"Phoenix, AZ","type":"Private for-profit university","known":"A private for-profit university in Phoenix, AZ, with 281 recorded bachelor's completions in Finance, General.","tags":[],"fact":"281 bachelor's completions in Finance, General"},{"name":"Southern Methodist University","location":"Dallas, TX","type":"Private non-profit university","known":"A private non-profit university in Dallas, TX, with 280 recorded bachelor's completions in Finance, General.","tags":[],"fact":"280 bachelor's completions in Finance, General"},{"name":"University of Delaware","location":"Newark, DE","type":"Public university","known":"A public university in Newark, DE, with 277 recorded bachelor's completions in Finance, General.","tags":[],"fact":"277 bachelor's completions in Finance, General"},{"name":"University of Kentucky","location":"Lexington, KY","type":"Public university","known":"A public university in Lexington, KY, with 274 recorded bachelor's completions in Finance, General.","tags":[],"fact":"274 bachelor's completions in Finance, General"},{"name":"Florida Atlantic University","location":"Boca Raton, FL","type":"Public university","known":"A public university in Boca Raton, FL, with 271 recorded bachelor's completions in Finance, General.","tags":[],"fact":"271 bachelor's completions in Finance, General"},{"name":"University of Illinois Urbana-Champaign","location":"Champaign, IL","type":"Public university","known":"A public university in Champaign, IL, with 262 recorded bachelor's completions in Finance, General.","tags":[],"fact":"262 bachelor's completions in Finance, General"},{"name":"University of Washington, Seattle","location":"Seattle, WA","type":"Public university","known":"A public university in Seattle, WA, with 257 recorded bachelor's completions in Finance, General.","tags":[],"fact":"257 bachelor's completions in Finance, General"},{"name":"University of Connecticut","location":"Storrs, CT","type":"Public university","known":"A public university in Storrs, CT, with 252 recorded bachelor's completions in Finance, General.","tags":[],"fact":"252 bachelor's completions in Finance, General"},{"name":"The University of Texas at Dallas","location":"Richardson, TX","type":"Public university","known":"A public university in Richardson, TX, with 251 recorded bachelor's completions in Finance, General.","tags":[],"fact":"251 bachelor's completions in Finance, General"},{"name":"University of Illinois Chicago","location":"Chicago, IL","type":"Public university","known":"A public university in Chicago, IL, with 246 recorded bachelor's completions in Finance, General.","tags":[],"fact":"246 bachelor's completions in Finance, General"},{"name":"Purdue University-Main Campus","location":"West Lafayette, IN","type":"Public university","known":"A public university in West Lafayette, IN, with 244 recorded bachelor's completions in Finance, General.","tags":[],"fact":"244 bachelor's completions in Finance, General"},{"name":"Southern New Hampshire University","location":"Manchester, NH","type":"Private non-profit university","known":"A private non-profit university in Manchester, NH, with 233 recorded bachelor's completions in Finance, General.","tags":[],"fact":"233 bachelor's completions in Finance, General"},{"name":"DePaul University","location":"Chicago, IL","type":"Private non-profit university","known":"A private non-profit university in Chicago, IL, with 226 recorded bachelor's completions in Finance, General.","tags":[],"fact":"226 bachelor's completions in Finance, General"},{"name":"University of Florida","location":"Gainesville, FL","type":"Public university","known":"A public university in Gainesville, FL, with 225 recorded bachelor's completions in Finance, General.","tags":[],"fact":"225 bachelor's completions in Finance, General"},{"name":"University of Miami","location":"Coral Gables, FL","type":"Private non-profit university","known":"A private non-profit university in Coral Gables, FL, with 224 recorded bachelor's completions in Finance, General.","tags":[],"fact":"224 bachelor's completions in Finance, General"},{"name":"University of Oklahoma-Norman Campus","location":"Norman, OK","type":"Public university","known":"A public university in Norman, OK, with 221 recorded bachelor's completions in Finance, General.","tags":[],"fact":"221 bachelor's completions in Finance, General"},{"name":"Georgia State University","location":"Atlanta, GA","type":"Public university","known":"A public university in Atlanta, GA, with 219 recorded bachelor's completions in Finance, General.","tags":[],"fact":"219 bachelor's completions in Finance, General"},{"name":"Temple University","location":"Philadelphia, PA","type":"Public university","known":"A public university in Philadelphia, PA, with 218 recorded bachelor's completions in Finance, General.","tags":[],"fact":"218 bachelor's completions in Finance, General"},{"name":"Iowa State University","location":"Ames, IA","type":"Public university","known":"A public university in Ames, IA, with 215 recorded bachelor's completions in Finance, General.","tags":[],"fact":"215 bachelor's completions in Finance, General"},{"name":"University of North Texas","location":"Denton, TX","type":"Public university","known":"A public university in Denton, TX, with 212 recorded bachelor's completions in Finance, General.","tags":[],"fact":"212 bachelor's completions in Finance, General"},{"name":"Bryant University","location":"Smithfield, RI","type":"Private non-profit university","known":"A business-focused private university in Smithfield, Rhode Island.","tags":[],"fact":"210 bachelor's completions in Finance, General"},{"name":"University of Utah","location":"Salt Lake City, UT","type":"Public university","known":"A public university in Salt Lake City, UT, with 208 recorded bachelor's completions in Finance, General.","tags":[],"fact":"208 bachelor's completions in Finance, General"},{"name":"Brigham Young University","location":"Provo, UT","type":"Private non-profit university","known":"A private non-profit university in Provo, UT, with 207 recorded bachelor's completions in Finance, General.","tags":[],"fact":"207 bachelor's completions in Finance, General"},{"name":"Fairfield University","location":"Fairfield, CT","type":"Private non-profit university","known":"A private non-profit university in Fairfield, CT, with 202 recorded bachelor's completions in Finance, General.","tags":[],"fact":"202 bachelor's completions in Finance, General"},{"name":"University of Mississippi","location":"University, MS","type":"Public university","known":"A public university in University, MS, with 201 recorded bachelor's completions in Finance, General.","tags":[],"fact":"201 bachelor's completions in Finance, General"},{"name":"Texas Christian University","location":"Fort Worth, TX","type":"Private non-profit university","known":"A private non-profit university in Fort Worth, TX, with 200 recorded bachelor's completions in Finance, General.","tags":[],"fact":"200 bachelor's completions in Finance, General"},{"name":"Western Michigan University","location":"Kalamazoo, MI","type":"Public university","known":"A public university in Kalamazoo, MI, with 200 recorded bachelor's completions in Finance, General.","tags":[],"fact":"200 bachelor's completions in Finance, General"},{"name":"Washington State University","location":"Pullman, WA","type":"Public university","known":"A public university in Pullman, WA, with 196 recorded bachelor's completions in Finance, General.","tags":[],"fact":"196 bachelor's completions in Finance, General"},{"name":"The University of Tampa","location":"Tampa, FL","type":"Private non-profit university","known":"A private non-profit university in Tampa, FL, with 194 recorded bachelor's completions in Finance, General.","tags":[],"fact":"194 bachelor's completions in Finance, General"},{"name":"Lehigh University","location":"Bethlehem, PA","type":"Private non-profit university","known":"A private non-profit university in Bethlehem, PA, with 186 recorded bachelor's completions in Finance, General.","tags":[],"fact":"186 bachelor's completions in Finance, General"},{"name":"University of Arizona","location":"Tucson, AZ","type":"Public university","known":"A public university in Tucson, AZ, with 186 recorded bachelor's completions in Finance, General.","tags":[],"fact":"186 bachelor's completions in Finance, General"},{"name":"Kennesaw State University","location":"Kennesaw, GA","type":"Public university","known":"A public university in Kennesaw, GA, with 182 recorded bachelor's completions in Finance, General.","tags":[],"fact":"182 bachelor's completions in Finance, General"},{"name":"Baylor University","location":"Waco, TX","type":"Private non-profit university","known":"A private non-profit university in Waco, TX, with 181 recorded bachelor's completions in Finance, General.","tags":[],"fact":"181 bachelor's completions in Finance, General"},{"name":"Oklahoma State University-Main Campus","location":"Stillwater, OK","type":"Public university","known":"A public university in Stillwater, OK, with 177 recorded bachelor's completions in Finance, General.","tags":[],"fact":"177 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-Whitewater","location":"Whitewater, WI","type":"Public university","known":"A public university in Whitewater, WI, with 177 recorded bachelor's completions in Finance, General.","tags":[],"fact":"177 bachelor's completions in Finance, General"},{"name":"Texas State University","location":"San Marcos, TX","type":"Public university","known":"A public university in San Marcos, TX, with 176 recorded bachelor's completions in Finance, General.","tags":[],"fact":"176 bachelor's completions in Finance, General"},{"name":"University of Nebraska-Lincoln","location":"Lincoln, NE","type":"Public university","known":"A public university in Lincoln, NE, with 175 recorded bachelor's completions in Finance, General.","tags":[],"fact":"175 bachelor's completions in Finance, General"},{"name":"Grand Valley State University","location":"Allendale, MI","type":"Public university","known":"A public university in Allendale, MI, with 174 recorded bachelor's completions in Finance, General.","tags":[],"fact":"174 bachelor's completions in Finance, General"},{"name":"Santa Clara University","location":"Santa Clara, CA","type":"Private non-profit university","known":"A private non-profit university in Santa Clara, CA, with 173 recorded bachelor's completions in Finance, General.","tags":[],"fact":"173 bachelor's completions in Finance, General"},{"name":"University of Pittsburgh","location":"Pittsburgh, PA","type":"Public university","known":"A public university in Pittsburgh, PA, with 168 recorded bachelor's completions in Finance, General.","tags":[],"fact":"168 bachelor's completions in Finance, General"},{"name":"Rutgers University-Newark","location":"Newark, NJ","type":"Public university","known":"A public university in Newark, NJ, with 167 recorded bachelor's completions in Finance, General.","tags":[],"fact":"167 bachelor's completions in Finance, General"},{"name":"University of Dayton","location":"Dayton, OH","type":"Private non-profit university","known":"A private non-profit university in Dayton, OH, with 166 recorded bachelor's completions in Finance, General.","tags":[],"fact":"166 bachelor's completions in Finance, General"},{"name":"Syracuse University","location":"Syracuse, NY","type":"Private non-profit university","known":"A private non-profit university in Syracuse, NY, with 162 recorded bachelor's completions in Finance, General.","tags":[],"fact":"162 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-La Crosse","location":"La Crosse, WI","type":"Public university","known":"A public university in La Crosse, WI, with 162 recorded bachelor's completions in Finance, General.","tags":[],"fact":"162 bachelor's completions in Finance, General"},{"name":"University of Maryland Global Campus","location":"Adelphi, MD","type":"Public university","known":"A public university in Adelphi, MD, with 161 recorded bachelor's completions in Finance, General.","tags":[],"fact":"161 bachelor's completions in Finance, General"},{"name":"Illinois State University","location":"Normal, IL","type":"Public university","known":"A public university in Normal, IL, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"},{"name":"The University of Texas at San Antonio","location":"San Antonio, TX","type":"Public university","known":"A public university in San Antonio, TX, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"},{"name":"University of Kansas","location":"Lawrence, KS","type":"Public university","known":"A public university in Lawrence, KS, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"}];

const EUROPE_UNIVERSITIES = [{"name":"University of Oxford","location":"Oxford, United Kingdom","type":"University","known":"Teaching since 1096, the oldest university in the English-speaking world.","tags":["research","heritage"],"fact":"19,249 recorded publications · 3,498 in the most-cited top tenth (18.2%)","city":"Oxford","region":"United Kingdom","why":"First on one major published table and in the top six of all three — Europe's clearest all-round record."},{"name":"University of Cambridge","location":"Cambridge, United Kingdom","type":"University","known":"Founded in 1209, a collegiate university whose colleges anchor much of Britain's research output.","tags":["research","heritage"],"fact":"16,246 recorded publications · 2,916 in the most-cited top tenth (17.9%)","city":"Cambridge","region":"United Kingdom","why":"In the top six of all three published tables."},{"name":"Imperial College London","location":"London, United Kingdom","type":"University","known":"Founded in 1907, a London university devoted to science, engineering, medicine and business.","tags":["research"],"fact":"15,419 recorded publications · 2,738 in the most-cited top tenth (17.8%)","city":"London","region":"United Kingdom","why":"Second on one published table and the highest-placed European institution on it."},{"name":"ETH Zürich","location":"Zurich, Switzerland","type":"University","known":"Switzerland's federal institute of technology, founded in 1855 in Zürich.","tags":["research"],"fact":"10,983 recorded publications · 2,024 in the most-cited top tenth (18.4%)","city":"Zurich","region":"Switzerland","why":"In the global top ten on two published tables — continental Europe's strongest combined record."},{"name":"University College London","location":"London, United Kingdom","type":"University","known":"Founded in 1826, the first university institution in London and the first in England to admit students of any religion.","tags":["research"],"fact":"22,410 recorded publications · 3,618 in the most-cited top tenth (16.1%)","city":"London","region":"United Kingdom","why":"London's largest research university, and the biggest body of top-cited research in Europe: 3,618 papers in the most-cited tenth."},{"name":"Technical University of Munich","location":"Munich, Germany","type":"University","known":"Founded in 1868, one of Germany's leading technical universities.","tags":[],"fact":"11,857 recorded publications · 1,345 in the most-cited top tenth (11.3%)","city":"Munich","region":"Germany","why":"Germany's highest-placed university on the combined measure."},{"name":"The University of Edinburgh","location":"Edinburgh, United Kingdom","type":"University","known":"Founded in 1583, one of Scotland's ancient universities.","tags":["heritage"],"fact":"10,977 recorded publications · 1,614 in the most-cited top tenth (14.7%)","city":"Edinburgh","region":"United Kingdom","why":"Scotland's leading university on every published table."},{"name":"Ecole Polytechnique Fédérale de Lausanne","location":"Lausanne, Switzerland","type":"University","known":"One of Switzerland's two federal institutes of technology, based in Lausanne.","tags":["research"],"fact":"6,529 recorded publications · 1,126 in the most-cited top tenth (17.2%)","city":"Lausanne","region":"Switzerland","why":"Switzerland's second federal institute of technology, in the global top 50 on all three tables."},{"name":"Université PSL","location":"Paris, France","type":"University","known":"A research university in France; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"4,717 recorded publications · 617 in the most-cited top tenth (13.1%)","city":"Paris","region":"France","why":"Paris's collegiate university — first in France on the combined measure."},{"name":"King's College London","location":"London, United Kingdom","type":"University","known":"Founded in 1829, one of the two founding colleges of the University of London.","tags":[],"fact":"11,999 recorded publications · 1,841 in the most-cited top tenth (15.3%)","city":"London","region":"United Kingdom","why":"A top-five UK record on the combined measure, anchored by its health and life-sciences research."},{"name":"Ludwig-Maximilians-Universität München","location":"Munich, Germany","type":"University","known":"Founded in 1472, one of Germany's oldest universities, now in Munich.","tags":["heritage"],"fact":"9,539 recorded publications · 1,268 in the most-cited top tenth (13.3%)","city":"Munich","region":"Germany"},{"name":"The University of Manchester","location":"Manchester, United Kingdom","type":"University","known":"A large civic research university in Manchester, formed in 2004 from two older institutions.","tags":[],"fact":"11,746 recorded publications · 1,632 in the most-cited top tenth (13.9%)","city":"Manchester","region":"United Kingdom"},{"name":"Université Paris-Saclay (EPE)","location":"Paris, France","type":"University","known":"A research university in France; 10.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,562 recorded publications · 1,137 in the most-cited top tenth (10.8%)","city":"Paris","region":"France"},{"name":"Karolinska Institutet","location":"Stockholm, Sweden","type":"University","known":"Founded in 1810 in Stockholm, one of the world's foremost medical universities; its Nobel Assembly chooses the medicine laureates.","tags":[],"fact":"9,737 recorded publications · 1,455 in the most-cited top tenth (14.9%)","city":"Stockholm","region":"Sweden"},{"name":"Delft University of Technology","location":"Delft, Netherlands","type":"University","known":"Founded in 1842, the Netherlands' oldest and largest technical university.","tags":[],"fact":"9,089 recorded publications · 1,284 in the most-cited top tenth (14.1%)","city":"Delft","region":"Netherlands"},{"name":"London School of Economics and Political Science","location":"London, United Kingdom","type":"University","known":"Founded in 1895 in London — a specialist social-science university: economics, politics, law, finance and international relations.","tags":["academics"],"fact":"A research university in the United Kingdom; the only institution in this list devoted entirely to the social sciences.","city":"London","region":"United Kingdom"},{"name":"Institut Polytechnique de Paris","location":"Palaiseau, France","type":"Technical university","known":"Formed in 2019 at Palaiseau, south of Paris, from five French engineering schools — including École Polytechnique, founded in 1794.","tags":["academics"],"fact":"A research university in France; its founding member, École Polytechnique, has trained French scientists and engineers for more than two centuries.","city":"Palaiseau","region":"France"},{"name":"University of Amsterdam","location":"Amsterdam, Netherlands","type":"University","known":"Founded in 1632 as the Athenaeum Illustre, Amsterdam's large research university.","tags":["heritage"],"fact":"8,063 recorded publications · 1,279 in the most-cited top tenth (15.9%)","city":"Amsterdam","region":"Netherlands"},{"name":"Heidelberg University","location":"Heidelberg, Germany","type":"University","known":"Founded in 1386, Germany's oldest university.","tags":["heritage"],"fact":"9,994 recorded publications · 1,302 in the most-cited top tenth (13.0%)","city":"Heidelberg","region":"Germany"},{"name":"Katholieke Universiteit Leuven","location":"Leuven, Belgium","type":"University","known":"Founded in 1425, the oldest university in the Low Countries.","tags":["heritage"],"fact":"14,812 recorded publications · 1,978 in the most-cited top tenth (13.4%)","city":"Leuven","region":"Belgium"},{"name":"Sorbonne University","location":"Paris, France","type":"University","known":"A Paris university formed in 2018 from two older institutions, heir to the medieval Sorbonne name.","tags":[],"fact":"9,362 recorded publications · 1,123 in the most-cited top tenth (12.0%)","city":"Paris","region":"France"},{"name":"University of Copenhagen","location":"Copenhagen, Denmark","type":"University","known":"Founded in 1479, Denmark's oldest university.","tags":["heritage"],"fact":"16,518 recorded publications · 2,072 in the most-cited top tenth (12.5%)","city":"Copenhagen","region":"Denmark"},{"name":"University of Bristol","location":"Bristol, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,749 recorded publications · 1,099 in the most-cited top tenth (14.2%)","city":"Bristol","region":"United Kingdom"},{"name":"Utrecht University","location":"Utrecht, Netherlands","type":"University","known":"Founded in 1636, a major Dutch research university in Utrecht.","tags":["heritage"],"fact":"11,562 recorded publications · 1,793 in the most-cited top tenth (15.5%)","city":"Utrecht","region":"Netherlands"},{"name":"University of Glasgow","location":"Glasgow, United Kingdom","type":"University","known":"Founded in 1451, one of Scotland's four ancient universities.","tags":["heritage"],"fact":"7,294 recorded publications · 1,086 in the most-cited top tenth (14.9%)","city":"Glasgow","region":"United Kingdom"},{"name":"University of Zurich","location":"Zurich, Switzerland","type":"University","known":"Founded in 1833, Switzerland's largest university.","tags":[],"fact":"10,862 recorded publications · 1,585 in the most-cited top tenth (14.6%)","city":"Zurich","region":"Switzerland"},{"name":"Lund University","location":"Lund, Sweden","type":"University","known":"A research university in Sweden; 11.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,978 recorded publications · 1,150 in the most-cited top tenth (11.5%)","city":"Lund","region":"Sweden"},{"name":"University of Birmingham","location":"Birmingham, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,567 recorded publications · 1,272 in the most-cited top tenth (14.8%)","city":"Birmingham","region":"United Kingdom"},{"name":"KTH Royal Institute of Technology","location":"Stockholm, Sweden","type":"Technical university","known":"Founded in 1827 in Stockholm — Sweden's largest technical university, the country's main school of engineering and technology.","tags":["academics"],"fact":"A research university in Sweden; roughly a third of the country's engineers are educated here, and its research output carries it into the published world tables on every cycle.","city":"Stockholm","region":"Sweden"},{"name":"Leiden University","location":"Leiden, Netherlands","type":"University","known":"Founded in 1575, the oldest university in the Netherlands.","tags":["heritage"],"fact":"8,449 recorded publications · 1,298 in the most-cited top tenth (15.4%)","city":"Leiden","region":"Netherlands"},{"name":"The University of Warwick","location":"Coventry, United Kingdom","type":"University","known":"Founded in 1965, a campus university near Coventry known for rapid research growth.","tags":[],"fact":"5,862 recorded publications · 783 in the most-cited top tenth (13.4%)","city":"Coventry","region":"United Kingdom"},{"name":"RWTH Aachen University","location":"Aachen, Germany","type":"University","known":"A research university in Germany; 9.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,655 recorded publications · 933 in the most-cited top tenth (9.7%)","city":"Aachen","region":"Germany"},{"name":"The University of Sheffield","location":"Sheffield, United Kingdom","type":"University","known":"A research university in United Kingdom; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,730 recorded publications · 1,022 in the most-cited top tenth (13.2%)","city":"Sheffield","region":"United Kingdom"},{"name":"Freie Universität Berlin","location":"Berlin, Germany","type":"University","known":"A research university in Germany; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,527 recorded publications · 852 in the most-cited top tenth (13.0%)","city":"Berlin","region":"Germany"},{"name":"University of Groningen","location":"Groningen, Netherlands","type":"University","known":"Founded in 1614, one of the Netherlands' oldest universities.","tags":["heritage"],"fact":"10,821 recorded publications · 1,558 in the most-cited top tenth (14.4%)","city":"Groningen","region":"Netherlands"},{"name":"University of Leeds","location":"Leeds, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,010 recorded publications · 1,121 in the most-cited top tenth (14.0%)","city":"Leeds","region":"United Kingdom"},{"name":"Uppsala University","location":"Uppsala, Sweden","type":"University","known":"Founded in 1477, the oldest university in Scandinavia.","tags":["heritage"],"fact":"8,595 recorded publications · 1,001 in the most-cited top tenth (11.7%)","city":"Uppsala","region":"Sweden"},{"name":"University of Oslo","location":"Oslo, Norway","type":"University","known":"Founded in 1811, Norway's oldest university.","tags":[],"fact":"9,871 recorded publications · 1,197 in the most-cited top tenth (12.1%)","city":"Oslo","region":"Norway"},{"name":"University of Helsinki","location":"Helsinki, Finland","type":"University","known":"Founded in 1640 in Turku and later moved to Helsinki, Finland's oldest and largest university.","tags":["heritage"],"fact":"9,670 recorded publications · 1,145 in the most-cited top tenth (11.8%)","city":"Helsinki","region":"Finland"},{"name":"Aarhus University","location":"Aarhus, Denmark","type":"University","known":"A research university in Denmark; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,138 recorded publications · 1,192 in the most-cited top tenth (11.8%)","city":"Aarhus","region":"Denmark"},{"name":"University of Southampton","location":"Southampton, United Kingdom","type":"University","known":"A research university in United Kingdom; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,999 recorded publications · 909 in the most-cited top tenth (13.0%)","city":"Southampton","region":"United Kingdom"},{"name":"Wageningen University & Research","location":"Wageningen, Netherlands","type":"University","known":"A research university in Netherlands; 14.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,527 recorded publications · 931 in the most-cited top tenth (14.3%)","city":"Wageningen","region":"Netherlands"},{"name":"Humboldt-Universität zu Berlin","location":"Berlin, Germany","type":"University","known":"A research university in Germany; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,947 recorded publications · 780 in the most-cited top tenth (13.1%)","city":"Berlin","region":"Germany"},{"name":"Technical University of Denmark","location":"Lyngby, Denmark","type":"University","known":"A research university in Denmark; 12.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,934 recorded publications · 863 in the most-cited top tenth (12.4%)","city":"Lyngby","region":"Denmark"},{"name":"University of Nottingham","location":"Nottingham, United Kingdom","type":"University","known":"A research university in United Kingdom; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,404 recorded publications · 1,280 in the most-cited top tenth (12.3%)","city":"Nottingham","region":"United Kingdom"},{"name":"Queen Mary University of London","location":"London, United Kingdom","type":"University","known":"One of the most research-intensive universities in this list, in United Kingdom: 16.0% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"5,071 recorded publications · 811 in the most-cited top tenth (16.0%)","city":"London","region":"United Kingdom"},{"name":"University of Bonn","location":"Bonn, Germany","type":"University","known":"A research university in Germany; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,754 recorded publications · 678 in the most-cited top tenth (11.8%)","city":"Bonn","region":"Germany"},{"name":"Ghent University","location":"Ghent, Belgium","type":"University","known":"A research university in Belgium; 12.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,466 recorded publications · 1,523 in the most-cited top tenth (12.2%)","city":"Ghent","region":"Belgium"},{"name":"Erasmus University Rotterdam","location":"Rotterdam, Netherlands","type":"University","known":"A research university in Netherlands; 15.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,838 recorded publications · 1,344 in the most-cited top tenth (15.2%)","city":"Rotterdam","region":"Netherlands"},{"name":"University of Vienna","location":"Vienna, Austria","type":"University","known":"Founded in 1365, the oldest university in the German-speaking world.","tags":["heritage"],"fact":"5,534 recorded publications · 700 in the most-cited top tenth (12.6%)","city":"Vienna","region":"Austria"},{"name":"Stockholm University","location":"Stockholm, Sweden","type":"University","known":"Founded in 1878 — one of Sweden's largest universities, strong in the natural sciences, law and the social sciences.","tags":["academics"],"fact":"A research university in Sweden; the largest university in the Swedish capital.","city":"Stockholm","region":"Sweden"},{"name":"University of Basel","location":"Basel, Switzerland","type":"University","known":"A research university in Switzerland; 14.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,994 recorded publications · 868 in the most-cited top tenth (14.5%)","city":"Basel","region":"Switzerland"},{"name":"Trinity College Dublin, The University of Dublin","location":"Dublin, Ireland","type":"University","known":"Founded in 1592, Ireland's oldest university.","tags":["heritage"],"fact":"5,196 recorded publications · 669 in the most-cited top tenth (12.9%)","city":"Dublin","region":"Ireland"},{"name":"University of Geneva","location":"Geneva, Switzerland","type":"University","known":"A research university in Switzerland; 13.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,451 recorded publications · 893 in the most-cited top tenth (13.8%)","city":"Geneva","region":"Switzerland"},{"name":"Karlsruhe Institute of Technology","location":"Karlsruhe, Germany","type":"University","known":"A research university in Germany; 9.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,058 recorded publications · 728 in the most-cited top tenth (9.0%)","city":"Karlsruhe","region":"Germany"},{"name":"University of Bologna","location":"Bologna, Italy","type":"University","known":"Founded in 1088 and regarded as the oldest university in the Western world.","tags":["heritage"],"fact":"11,433 recorded publications · 1,268 in the most-cited top tenth (11.1%)","city":"Bologna","region":"Italy"},{"name":"Newcastle University","location":"Newcastle upon Tyne, United Kingdom","type":"University","known":"A research university in United Kingdom; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,244 recorded publications · 831 in the most-cited top tenth (13.3%)","city":"Newcastle upon Tyne","region":"United Kingdom"},{"name":"University of Liverpool","location":"Liverpool, United Kingdom","type":"University","known":"A research university in United Kingdom; 12.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,112 recorded publications · 1,027 in the most-cited top tenth (12.7%)","city":"Liverpool","region":"United Kingdom"},{"name":"University of Bern","location":"Bern, Switzerland","type":"University","known":"A research university in Switzerland; 13.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,634 recorded publications · 1,031 in the most-cited top tenth (13.5%)","city":"Bern","region":"Switzerland"},{"name":"Sapienza University of Rome","location":"Rome, Italy","type":"University","known":"Founded in 1303 in Rome, one of Europe's oldest universities and among its largest by enrolment.","tags":["heritage"],"fact":"13,937 recorded publications · 1,551 in the most-cited top tenth (11.1%)","city":"Rome","region":"Italy"},{"name":"University of Barcelona","location":"Barcelona, Spain","type":"University","known":"Founded in 1450, Catalonia's principal public university.","tags":["heritage"],"fact":"7,908 recorded publications · 870 in the most-cited top tenth (11.0%)","city":"Barcelona","region":"Spain"},{"name":"Eberhard Karls University of Tübingen","location":"Tübingen, Germany","type":"University","known":"A research university in Germany; 11.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,723 recorded publications · 651 in the most-cited top tenth (11.4%)","city":"Tübingen","region":"Germany"},{"name":"Universität Hamburg","location":"Hamburg, Germany","type":"University","known":"A research university in Germany; 11.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,512 recorded publications · 1,015 in the most-cited top tenth (11.9%)","city":"Hamburg","region":"Germany"},{"name":"University of Exeter","location":"Exeter, United Kingdom","type":"University","known":"A research university in United Kingdom; 15.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,365 recorded publications · 854 in the most-cited top tenth (15.9%)","city":"Exeter","region":"United Kingdom"},{"name":"University of Lausanne","location":"Lausanne, Switzerland","type":"University","known":"A research university in Switzerland; 13.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,475 recorded publications · 760 in the most-cited top tenth (13.9%)","city":"Lausanne","region":"Switzerland"},{"name":"University of Freiburg","location":"Freiburg, Germany","type":"University","known":"A research university in Germany; 12.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,176 recorded publications · 774 in the most-cited top tenth (12.5%)","city":"Freiburg","region":"Germany"},{"name":"Universitat Autònoma de Barcelona","location":"Barcelona, Spain","type":"University","known":"A research university in Spain; 10.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,516 recorded publications · 685 in the most-cited top tenth (10.5%)","city":"Barcelona","region":"Spain"},{"name":"Georg-August-Universität Göttingen","location":"Göttingen, Germany","type":"University","known":"A research university in Germany; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,340 recorded publications · 704 in the most-cited top tenth (13.2%)","city":"Göttingen","region":"Germany"},{"name":"Université de Paris-Cité (EPE)","location":"Paris, France","type":"University","known":"A research university in France; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,286 recorded publications · 1,632 in the most-cited top tenth (13.3%)","city":"Paris","region":"France"},{"name":"Vrije Universiteit Amsterdam","location":"Amsterdam, Netherlands","type":"University","known":"One of the most research-intensive universities in this list, in Netherlands: 16.0% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"5,831 recorded publications · 932 in the most-cited top tenth (16.0%)","city":"Amsterdam","region":"Netherlands"},{"name":"Maastricht University","location":"Maastricht, Netherlands","type":"University","known":"A research university in Netherlands; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,559 recorded publications · 872 in the most-cited top tenth (13.3%)","city":"Maastricht","region":"Netherlands"},{"name":"Technische Universität Dresden","location":"Dresden, Germany","type":"University","known":"A research university in Germany; 9.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,226 recorded publications · 717 in the most-cited top tenth (9.9%)","city":"Dresden","region":"Germany"},{"name":"University of Twente","location":"Enschede, Netherlands","type":"Technical university","known":"Founded in 1961 in Enschede — a Dutch technical university known for entrepreneurship and its campus-based model.","tags":["academics"],"fact":"A research university in the Netherlands; one of Europe's most entrepreneurial technical universities.","city":"Enschede","region":"Netherlands"},{"name":"Queen's University Belfast","location":"Belfast, United Kingdom","type":"University","known":"Founded in 1845 — Northern Ireland's leading research university, a member of the UK's Russell Group.","tags":["academics"],"fact":"A research university in the United Kingdom; the only university in Northern Ireland in this list.","city":"Belfast","region":"United Kingdom"},{"name":"Radboud University","location":"Nijmegen, Netherlands","type":"University","known":"A research university in Netherlands; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,516 recorded publications · 1,257 in the most-cited top tenth (14.8%)","city":"Nijmegen","region":"Netherlands"},{"name":"University of Cologne","location":"Cologne, Germany","type":"University","known":"A research university in Germany; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,604 recorded publications · 661 in the most-cited top tenth (11.8%)","city":"Cologne","region":"Germany"},{"name":"Universitat Pompeu Fabra","location":"Barcelona, Spain","type":"University","known":"Founded in 1990 in Barcelona — a young, compact university that has risen quickly on research in economics, law and the life sciences.","tags":["academics"],"fact":"A research university in Spain; among the youngest institutions in this list, founded only in 1990.","city":"Barcelona","region":"Spain"},{"name":"University of Leicester","location":"Leicester, United Kingdom","type":"University","known":"Founded in 1921 — a research university in England's East Midlands, known for genetics, space science and museum studies.","tags":["academics"],"fact":"A research university in the United Kingdom; its geneticists developed DNA fingerprinting in 1984.","city":"Leicester","region":"United Kingdom"},{"name":"University of Münster","location":"Münster, Germany","type":"University","known":"A research university in Germany; 12.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,518 recorded publications · 663 in the most-cited top tenth (12.0%)","city":"Münster","region":"Germany"},{"name":"Charité - Universitätsmedizin Berlin","location":"Berlin, Germany","type":"University","known":"Founded in 1710 — Berlin's university medical school, run jointly by the city's two big universities and among Europe's largest teaching hospitals.","tags":["academics"],"fact":"A research institution in Germany; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Berlin","region":"Germany"},{"name":"Politecnico di Milano","location":"Milan, Italy","type":"University","known":"A research university in Italy; 10.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,106 recorded publications · 931 in the most-cited top tenth (10.2%)","city":"Milan","region":"Italy"},{"name":"University College Dublin","location":"Dublin, Ireland","type":"University","known":"A research university in Ireland; 12.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,370 recorded publications · 805 in the most-cited top tenth (12.6%)","city":"Dublin","region":"Ireland"},{"name":"University of Bath","location":"Bath, United Kingdom","type":"University","known":"Founded in 1966 on a campus above the city of Bath — strong in engineering, management and sports science.","tags":["academics","sports"],"fact":"A research university in the United Kingdom; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Bath","region":"United Kingdom"},{"name":"Scuola Normale Superiore di Pisa","location":"Pisa, Italy","type":"University","known":"Founded in 1810 in Pisa — a tiny, intensely selective Italian graduate and undergraduate school modelled on Paris's École Normale.","tags":["academics"],"fact":"A research institution in Italy; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Pisa","region":"Italy"},{"name":"University of Würzburg","location":"Würzburg, Germany","type":"University","known":"Founded in 1402 in Bavaria — one of Germany's oldest universities, where X-rays were discovered in 1895.","tags":["academics"],"fact":"A research university in Germany; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Würzburg","region":"Germany"},{"name":"Cardiff University","location":"Cardiff, United Kingdom","type":"University","known":"A research university in United Kingdom; 12.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,006 recorded publications · 753 in the most-cited top tenth (12.5%)","city":"Cardiff","region":"United Kingdom"},{"name":"Medical University of Vienna","location":"Vienna, Austria","type":"University","known":"A research university in Austria; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,440 recorded publications · 670 in the most-cited top tenth (12.3%)","city":"Vienna","region":"Austria"},{"name":"Complutense University of Madrid","location":"Madrid, Spain","type":"University","known":"One of Spain's largest universities, in Madrid, with roots to 1293.","tags":[],"fact":"7,481 recorded publications · 651 in the most-cited top tenth (8.7%)","city":"Madrid","region":"Spain"},{"name":"University of Reading","location":"Reading, United Kingdom","type":"University","known":"Founded in 1892 — a research university west of London, known for meteorology, agriculture and food science.","tags":["academics"],"fact":"A research university in the United Kingdom; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Reading","region":"United Kingdom"},{"name":"University of Gothenburg","location":"Gothenburg, Sweden","type":"University","known":"A research university in Sweden; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,499 recorded publications · 923 in the most-cited top tenth (12.3%)","city":"Gothenburg","region":"Sweden"},{"name":"Ecole Normale Supérieure de Lyon","location":"Lyon, France","type":"University","known":"One of France's grandes écoles in Lyon — a small, highly selective school training researchers and teachers in the sciences and humanities.","tags":["academics"],"fact":"A research institution in France; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Lyon","region":"France"},{"name":"Universidad Autónoma de Madrid","location":"Madrid, Spain","type":"University","known":"A research university in Spain; 11.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,787 recorded publications · 638 in the most-cited top tenth (11.0%)","city":"Madrid","region":"Spain"},{"name":"Loughborough University","location":"Loughborough, United Kingdom","type":"University","known":"Founded in 1909 in Leicestershire — famous worldwide for sports science and for its sporting campus.","tags":["academics","sports"],"fact":"A research university in the United Kingdom; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Loughborough","region":"United Kingdom"},{"name":"Université Libre de Bruxelles","location":"Brussels, Belgium","type":"University","known":"Founded in 1834 — the French-speaking free university of Brussels, strong in medicine, physics and European studies.","tags":["academics"],"fact":"A research university in Belgium; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Brussels","region":"Belgium"},{"name":"Universidade de Lisboa","location":"Lisbon, Portugal","type":"University","known":"A research university in Portugal; 9.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,373 recorded publications · 972 in the most-cited top tenth (9.4%)","city":"Lisbon","region":"Portugal"},{"name":"Friedrich-Alexander-Universität Erlangen-Nürnberg","location":"Erlangen, Germany","type":"University","known":"A research university in Germany; 10.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,686 recorded publications · 816 in the most-cited top tenth (10.6%)","city":"Erlangen","region":"Germany"},{"name":"University of Padova","location":"Padova, Italy","type":"University","known":"Founded in 1222, one of Europe's oldest universities; Galileo taught here for eighteen years.","tags":["heritage"],"fact":"12,242 recorded publications · 1,452 in the most-cited top tenth (11.9%)","city":"Padova","region":"Italy"},{"name":"University of Porto","location":"Porto, Portugal","type":"University","known":"A research university in Portugal; 9.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,302 recorded publications · 1,005 in the most-cited top tenth (9.8%)","city":"Porto","region":"Portugal"},{"name":"Politecnico di Torino","location":"Turin, Italy","type":"University","known":"A research university in Italy; 10.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,037 recorded publications · 633 in the most-cited top tenth (10.5%)","city":"Turin","region":"Italy"},{"name":"University College Cork","location":"Cork, Ireland","type":"University","known":"Founded in 1845 — one of Ireland's national universities, in the city of Cork, known for food science and medicine.","tags":["academics"],"fact":"A research university in Ireland; it appears in only one of the three published world tables, which is why it is placed in the completion group below.","city":"Cork","region":"Ireland"}];

const WORLD_UNIVERSITIES = [{"name":"Massachusetts Institute of Technology","location":"Cambridge, United States","type":"University","known":"Founded in 1861 in Cambridge, Massachusetts, a science-and-technology institute with exceptional research output.","tags":["research"],"fact":"10,278 recorded publications · 2,378 in the most-cited top tenth (23.1%)","city":"Cambridge","region":"United States","why":"First on the combined measure: it leads one major published table outright and sits in the top three of the other two.","stats":{"students":11816,"teachers":1087,"campus":"168 acres (0.68 km2) in Cambridge, Massachusetts, extending more than a mile along the Charles River Basin, with 20 student residences and 26 acres of playing fields","facilities":"MIT Media Lab, Nuclear research reactor, Research laboratories and clean rooms, Maker spaces, MIT Museum and List Visual Arts Center"}},{"name":"Stanford University","location":"Stanford, United States","type":"University","known":"A private research university in California, founded in 1885, closely tied to the technology industry of Silicon Valley.","tags":["research"],"fact":"21,098 recorded publications · 4,195 in the most-cited top tenth (19.9%)","city":"Stanford","region":"United States","why":"In the top five of all three published tables — the most consistent record in the list after MIT.","stats":{"students":17314,"teachers":2323,"campus":"8,180 acres (3,310 hectares) on the San Francisco Peninsula, one of the largest university campuses in the United States, with nearly 700 major buildings","facilities":"Stanford Hospital and Lucile Packard Children's Hospital, SLAC National Accelerator Laboratory, Hoover Institution, Jasper Ridge Biological Preserve, Cantor Arts Center"}},{"name":"Harvard University","location":"Cambridge, United States","type":"University","known":"Founded in 1636, the oldest university in the United States and one of the most research-intensive in the world.","tags":["research","heritage"],"fact":"40,475 recorded publications · 7,770 in the most-cited top tenth (19.2%)","city":"Cambridge","region":"United States","why":"First on the research-heavy table, and still the largest single body of top-cited research on this page: 7,770 papers in the most-cited tenth.","stats":{"students":24596,"teachers":2400,"campus":"209-acre (85 ha) main campus centred on Harvard Yard in Cambridge, with adjoining campuses in Allston, Boston, and the Longwood Medical Area","facilities":"Harvard Library, the world's largest academic library system, Harvard Art Museums, Arnold Arboretum, Harvard Forest, Affiliated teaching hospitals"}},{"name":"University of Oxford","location":"Oxford, United Kingdom","type":"University","known":"Teaching since 1096, the oldest university in the English-speaking world.","tags":["research","heritage"],"fact":"19,249 recorded publications · 3,498 in the most-cited top tenth (18.2%)","city":"Oxford","region":"United Kingdom","why":"First on one major published table and in the top six of all three.","stats":{"students":26800,"teachers":8005,"campus":"No single campus: 43 colleges, permanent private halls and academic departments spread across central Oxford","facilities":"Bodleian Libraries, Ashmolean Museum, the world's oldest university museum, University of Oxford Botanic Garden, Oxford University Hospitals teaching hospitals, Oxford University Press"}},{"name":"University of Cambridge","location":"Cambridge, United Kingdom","type":"University","known":"Founded in 1209, a collegiate university whose colleges anchor much of Britain's research output.","tags":["research","heritage"],"fact":"16,246 recorded publications · 2,916 in the most-cited top tenth (17.9%)","city":"Cambridge","region":"United Kingdom","why":"In the top six of all three published tables, with the strongest research record in Europe alongside Oxford.","stats":{"students":24927,"teachers":6180,"campus":"A collegiate university of 31 constituent Colleges spread across the city of Cambridge, with departments, libraries and museums throughout the city","facilities":"Cambridge University Library, Fitzwilliam Museum, Cambridge University Botanic Garden, Addenbrooke's Hospital (Cambridge University Hospitals), Cavendish Laboratory"}},{"name":"California Institute of Technology","location":"Pasadena, United States","type":"University","known":"Founded in 1891 in Pasadena, California — a small science and engineering institute that manages the Jet Propulsion Laboratory for NASA.","tags":["academics"],"fact":"One of the smallest universities in this list by student numbers, and one of the strongest per researcher: its scientists and engineers produce a share of top-cited papers matched by few institutions anywhere.","city":"Pasadena","region":"United States","why":"In the top ten of all three published tables despite one of the smallest student bodies in this list.","stats":{"students":2270,"teachers":300,"campus":"124-acre campus in Pasadena, California, about 11 miles northeast of downtown Los Angeles","facilities":"Jet Propulsion Laboratory, managed for NASA, Palomar Observatory, W. M. Keck Observatory (co-managed), LIGO gravitational-wave observatory (co-founded and co-managed), 50+ research centers and institutes"}},{"name":"University of California, Berkeley","location":"Berkeley, United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 19.3% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,329 recorded publications · 1,989 in the most-cited top tenth (19.3%)","city":"Berkeley","region":"United States","why":"The highest-placed public university on the combined measure.","stats":{"students":45882,"teachers":3323,"campus":"1,232-acre campus in Berkeley, with a 178-acre park-like central core overlooking San Francisco Bay","facilities":"Lawrence Berkeley National Laboratory, UC Botanical Garden, Lawrence Hall of Science, Space Sciences Laboratory, University library system"}},{"name":"Princeton University","location":"Princeton, United States","type":"University","known":"Founded in 1746 in New Jersey — an Ivy League research university with a famous undergraduate college and no medical, law or business school.","tags":["academics","campus"],"fact":"Princeton's Nassau Hall served as the temporary capital of the United States in 1783, when the Continental Congress met there for four months.","city":"Princeton","region":"United States","why":"Second on one published table and in the top ten of another — placed here on standing, not on research volume.","stats":{"students":9190,"teachers":1366,"campus":"Main campus of about 600 acres in Princeton, New Jersey; the university owns 3,500 acres in Princeton and nearby municipalities in total","facilities":"Princeton Plasma Physics Laboratory, managed for the U.S. Department of Energy, Firestone Library, Princeton University Art Museum, High Meadows Environmental Institute, Lake Carnegie"}},{"name":"Imperial College London","location":"London, United Kingdom","type":"University","known":"Founded in 1907, a London university devoted to science, engineering, medicine and business.","tags":["research"],"fact":"15,419 recorded publications · 2,738 in the most-cited top tenth (17.8%)","city":"London","region":"United Kingdom","why":"Second on one published table; London's science, engineering and medicine powerhouse.","stats":{"students":23920,"teachers":4730,"campus":"Urban multi-campus university in London: the main South Kensington campus plus the White City innovation campus and hospital campuses across the capital","facilities":"Imperial College Healthcare NHS Trust teaching hospitals, White City Campus innovation hub, Research laboratories, Silwood Park ecology and evolution campus, Imperial College Business School"}},{"name":"University of Chicago","location":"Chicago, United States","type":"University","known":"Founded in 1890, known worldwide for economics, law and social-science research.","tags":[],"fact":"12,238 recorded publications · 1,878 in the most-cited top tenth (15.3%)","city":"Chicago","region":"United States","why":"In the top fifteen of all three published tables, with a famed tradition in economics, physics and law.","stats":{"students":19287,"teachers":3618,"campus":"217-acre main campus in Hyde Park, Chicago, plus academic centres in London, Paris, Beijing, Delhi, Hong Kong and Luxor","facilities":"UChicago Medicine hospital, Argonne National Laboratory (managed), Fermi National Accelerator Laboratory (co-managed), Joseph Regenstein Library, Marine Biological Laboratory affiliation"}},{"name":"ETH Zürich","location":"Zurich, Switzerland","type":"University","known":"Switzerland's federal institute of technology, founded in 1855 in Zürich.","tags":["research"],"fact":"10,983 recorded publications · 2,024 in the most-cited top tenth (18.4%)","city":"Zurich","region":"Switzerland","stats":{"students":26198,"teachers":7150,"campus":"Two main campuses in Zurich - the historic Zentrum campus in the city centre and the Hönggerberg campus - plus a department in Basel","facilities":"Swiss National Supercomputing Centre (CSCS) in Lugano, operated by ETH Zurich, ETH Library, Research laboratories, Innovation and entrepreneurship facilities, Student Project House"}},{"name":"Yale University","location":"New Haven, United States","type":"University","known":"Founded in 1701 in New Haven, Connecticut, one of the oldest universities in the United States.","tags":["research","heritage"],"fact":"14,940 recorded publications · 2,484 in the most-cited top tenth (16.6%)","city":"New Haven","region":"United States","stats":{"students":15657,"teachers":5842,"campus":"261-acre central campus in New Haven, Connecticut; total university acreage 1,108 acres including the West Campus","facilities":"Beinecke Rare Book and Manuscript Library, Yale University Art Gallery, Yale Peabody Museum, Yale New Haven Hospital teaching hospital, Yale West Campus research institutes"}},{"name":"University of Pennsylvania","location":"Philadelphia, United States","type":"University","known":"Founded in 1740 in Philadelphia; home to the Wharton School of business.","tags":["heritage"],"fact":"19,862 recorded publications · 2,995 in the most-cited top tenth (15.1%)","city":"Philadelphia","region":"United States","stats":{"students":29384,"teachers":6049,"campus":"West Philadelphia campus of 299 acres with 225 buildings, plus the 679-acre New Bolton Center veterinary campus and the 92-acre Morris Arboretum","facilities":"Hospital of the University of Pennsylvania (Penn Medicine), Morris Arboretum, 209 research centers and institutes, New Bolton Center veterinary hospital, Wharton School"}},{"name":"University College London","location":"London, United Kingdom","type":"University","known":"Founded in 1826, the first university institution in London and the first in England to admit students of any religion.","tags":["research"],"fact":"22,410 recorded publications · 3,618 in the most-cited top tenth (16.1%)","city":"London","region":"United Kingdom","stats":{"students":51315,"teachers":10400,"campus":"Urban campus centred on Bloomsbury in central London, with institutes and teaching hospitals across the capital and a second campus, UCL East, at Queen Elizabeth Olympic Park in Stratford","facilities":"University College London Hospitals teaching hospitals, UCL East campus, Grant Museum of Zoology, Bloomsbury Theatre, 100+ departments, institutes and research centres"}},{"name":"Cornell University","location":"Ithaca, United States","type":"University","known":"Founded in 1865, an Ivy League university in Ithaca, New York, combining private and land-grant colleges.","tags":[],"fact":"16,835 recorded publications · 2,632 in the most-cited top tenth (15.6%)","city":"Ithaca","region":"United States","stats":{"students":26793,"teachers":2908,"campus":"745-acre main campus on East Hill in Ithaca, New York, overlooking Cayuga Lake, plus Cornell Tech and medical campuses in New York City and a medical branch in Qatar","facilities":"Cornell Lab of Ornithology, Cornell Botanic Gardens, Veterinary teaching hospital, Cornell High Energy Synchrotron Source (CHESS), Cornell Tech campus"}},{"name":"Tsinghua University","location":"Beijing, China","type":"University","known":"Founded in 1911 in Beijing, one of China's leading science and engineering universities.","tags":["research"],"fact":"27,466 recorded publications · 4,700 in the most-cited top tenth (17.1%)","city":"Beijing","region":"China","stats":{"students":63132,"campus":"483.43 hectares in Haidian, Beijing, on the site of the former imperial gardens of the Qing dynasty","facilities":"Tsinghua University Library, TusPark science park, Tsinghua University Art Museum, Affiliated hospitals including Beijing Tsinghua Changgung Hospital, Research laboratories"}},{"name":"Peking University","location":"Beijing, China","type":"University","known":"Founded in 1898, China's first modern national university.","tags":["heritage"],"fact":"27,880 recorded publications · 3,980 in the most-cited top tenth (14.3%)","city":"Beijing","region":"China","stats":{"students":49821,"teachers":13061,"campus":"274-hectare Yan Yuan main campus in Haidian, Beijing, built around Weiming Lake and the Boya Pagoda, with additional campuses in Changping and Shenzhen","facilities":"Peking University Library, Ten affiliated hospitals, 60 research entities, University museums and archives, Research laboratories"}},{"name":"Johns Hopkins University","location":"Baltimore, United States","type":"University","known":"Founded in 1876 in Baltimore, the first research university in the United States.","tags":[],"fact":"22,714 recorded publications · 3,266 in the most-cited top tenth (14.4%)","city":"Baltimore","region":"United States","stats":{"students":30210,"ratio":"6:1","campus":"140-acre Homewood campus in Baltimore's Charles Village, with the medical campus in East Baltimore and further campuses in Washington DC, Bologna and Nanjing","facilities":"Johns Hopkins Hospital, Applied Physics Laboratory, Bloomberg School of Public Health facilities, Peabody Institute conservatory, Space Telescope Science Institute"}},{"name":"University of California, San Francisco","location":"San Francisco, United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 16.9% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"12,094 recorded publications · 2,047 in the most-cited top tenth (16.9%)","city":"San Francisco","region":"United States","stats":{"students":3139,"teachers":3870,"campus":"Two primary campuses in San Francisco - the original Parnassus Heights campus and the Mission Bay campus, opened in 2003 - with clinical sites across the city","facilities":"UCSF Medical Center, UCSF Benioff Children's Hospitals, Mission Bay research campus, Gladstone Institutes (affiliated), School clinics in dentistry and pharmacy"}},{"name":"Columbia University","location":"New York City, United States","type":"University","known":"Founded in 1754 as King's College, an Ivy League university in New York City.","tags":["research","heritage"],"fact":"15,326 recorded publications · 2,463 in the most-cited top tenth (16.1%)","city":"New York City","region":"United States","stats":{"students":35872,"teachers":4628,"campus":"Morningside Heights main campus in Manhattan, with the Manhattanville campus, the Columbia University Irving Medical Center in Washington Heights, the Lamont-Doherty Earth Observatory in Palisades and Nevis Laboratories in Irvington","facilities":"Columbia University Irving Medical Center, Lamont-Doherty Earth Observatory, Nevis Laboratories, Zuckerman Mind Brain Behavior Institute, Columbia University Libraries"}},{"name":"University of Toronto","location":"Toronto, Canada","type":"University","known":"Founded in 1827, Canada's largest research university.","tags":[],"fact":"28,575 recorded publications · 3,751 in the most-cited top tenth (13.1%)","city":"Toronto","region":"Canada","stats":{"students":103140,"teachers":16503,"campus":"Three campuses in the Greater Toronto Area: St. George in downtown Toronto, Mississauga (225 acres) and Scarborough (300 acres)","facilities":"Nine affiliated teaching hospitals, University of Toronto Libraries, Research institutes and centres, Innovation and entrepreneurship hubs, Varsity sports facilities"}},{"name":"University of California, Los Angeles","location":"Los Angeles, United States","type":"University","known":"A research university in United States; 15.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,397 recorded publications · 2,366 in the most-cited top tenth (15.4%)","city":"Los Angeles","region":"United States","stats":{"students":49013,"teachers":5700,"campus":"419-acre main campus in the Westwood community of Los Angeles","facilities":"Ronald Reagan UCLA Medical Center, Mildred E. Mathias Botanical Garden, Fowler Museum, Hammer Museum, Research laboratories"}},{"name":"National University of Singapore","location":"Singapore, Singapore","type":"University","known":"Singapore's flagship university, founded in 1905 as a medical school.","tags":["research"],"fact":"17,157 recorded publications · 2,972 in the most-cited top tenth (17.3%)","city":"Singapore","region":"Singapore","stats":{"students":45700,"teachers":2700,"campus":"Three campuses in Singapore - Kent Ridge (main, about 150 hectares), Bukit Timah and Outram","facilities":"45 university-level research institutes and centres, 2 Research Centres of Excellence, University Town residential colleges, NUS Libraries, University Health Centre and sports facilities"}},{"name":"Rockefeller University","location":"New York City, United States","type":"University","known":"Founded in 1901 in New York City — a graduate research university devoted to the biomedical sciences, with no undergraduate college.","tags":["academics"],"fact":"Share for share, its papers are among the most heavily cited of any university in the world — it leads the world on the proportion of its publications reaching the most-cited tenth.","city":"New York City","region":"United States","stats":{"students":270,"teachers":72,"campus":"16-acre urban campus on York Avenue on Manhattan's Upper East Side, between 63rd and 68th Streets, beside the East River","facilities":"Rockefeller University Hospital, a clinical research hospital, 70+ research laboratories, Rockefeller University Press, Tri-Institutional research facilities with Weill Cornell and Memorial Sloan Kettering, Core technology centres"}},{"name":"The University of Tokyo","location":"Tokyo, Japan","type":"University","known":"Founded in 1877, Japan's first national university.","tags":[],"fact":"18,568 recorded publications · 1,547 in the most-cited top tenth (8.3%)","city":"Tokyo","region":"Japan","stats":{"students":28904,"teachers":6311,"campus":"Three main campuses - Hongo (about 56 hectares, the main campus on the former Maeda clan estate), Komaba (about 35 hectares) and Kashiwa - with total university land holdings of about 326 square kilometres across Japan","facilities":"The University of Tokyo Hospital, Institute of Medical Science, Earthquake Research Institute, Kavli Institute for the Physics and Mathematics of the Universe, Koishikawa Botanical Garden"}},{"name":"University of Melbourne","location":"Melbourne, Australia","type":"University","known":"Founded in 1853, Australia's second university and a leading research institution.","tags":[],"fact":"17,336 recorded publications · 2,295 in the most-cited top tenth (13.2%)","city":"Melbourne","region":"Australia","stats":{"students":58000,"campus":"Main Parkville campus just north of the Melbourne CBD, with six other campuses across Melbourne and regional Victoria; total campus area over 2,500 hectares, about 2,400 hectares of it the agricultural campus at Dookie","facilities":"Melbourne Medical School, Residential colleges, Research institutes and centres (100+), Dookie agricultural campus, Southbank arts campus"}},{"name":"Technical University of Munich","location":"Munich, Germany","type":"University","known":"Founded in 1868, one of Germany's leading technical universities.","tags":[],"fact":"11,857 recorded publications · 1,345 in the most-cited top tenth (11.3%)","city":"Munich","region":"Germany","stats":{"students":51954,"teachers":700,"campus":"Urban university with its largest campus at Garching, plus sites in Munich city centre, Freising-Weihenstephan, Heilbronn, Straubing and Ottobrunn","facilities":"University Hospital (Klinikum rechts der Isar), Research Neutron Source FRM II, Garching, TUM Venture Labs, UnternehmerTUM entrepreneurship centre, Clusters of Excellence (7)"}},{"name":"The University of Edinburgh","location":"Edinburgh, United Kingdom","type":"University","known":"Founded in 1583, one of Scotland's ancient universities.","tags":["heritage"],"fact":"10,977 recorded publications · 1,614 in the most-cited top tenth (14.7%)","city":"Edinburgh","region":"United Kingdom","stats":{"students":49640,"teachers":8830,"campus":"City university spread across five campus areas in Edinburgh, including the historic Old Town Central Area and the King's Buildings science campus","facilities":"Royal (Dick) School of Veterinary Studies, Easter Bush, Roslin Institute, University hospitals teaching network, Main Library, George Square, Centre for Sport and Exercise"}},{"name":"University of Michigan","location":"Ann Arbor, United States","type":"University","known":"A research university in United States; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"22,684 recorded publications · 3,217 in the most-cited top tenth (14.2%)","city":"Ann Arbor","region":"United States","stats":{"students":53488,"ratio":"15:1","campus":"Ann Arbor campus of about 3,177 acres across Central, North, Medical and Athletic campus areas","facilities":"Michigan Medicine university hospital, Michigan Stadium, Matthaei Botanical Gardens, Nichols Arboretum, 19 schools and colleges"}},{"name":"Ecole Polytechnique Fédérale de Lausanne","location":"Lausanne, Switzerland","type":"University","known":"One of Switzerland's two federal institutes of technology, based in Lausanne.","tags":["research"],"fact":"6,529 recorded publications · 1,126 in the most-cited top tenth (17.2%)","city":"Lausanne","region":"Switzerland","stats":{"students":14072,"teachers":378,"campus":"Urban lakeside campus at Ecublens by Lake Geneva, about 55 hectares (136 acres) with some 65 buildings, contiguous with the University of Lausanne campus","facilities":"EPFL Innovation Park, Rolex Learning Center, Swiss Plasma Center, 350+ laboratories and research groups, Associated campuses in Geneva, Valais, Fribourg and Neuchâtel"}},{"name":"Northwestern University","location":"Evanston, United States","type":"University","known":"A research university in United States; 15.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,716 recorded publications · 1,985 in the most-cited top tenth (15.6%)","city":"Evanston","region":"United States","stats":{"students":23312,"campus":"Main campus in Evanston on Lake Michigan, with a Chicago campus for medicine, law and business and a campus in Doha, Qatar","facilities":"Northwestern Memorial Hospital teaching network (Feinberg), Block Museum of Art, Northwestern University in Qatar, Research centres (131, per QuickFacts), Lakefill lakefront campus park"}},{"name":"Fudan University","location":"Shanghai, China","type":"University","known":"A research university in China; 13.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"21,327 recorded publications · 2,897 in the most-cited top tenth (13.6%)","city":"Shanghai","region":"China","stats":{"students":36233,"teachers":3110,"campus":"Four campuses in Shanghai — Handan, Fenglin, Zhangjiang and Jiangwan — covering a total area of about 2.44 square kilometres","facilities":"17 affiliated hospitals, 35 schools and departments, 35 post-doctoral fellowship programmes, Guanghua Tower campus landmark"}},{"name":"The Chinese University of Hong Kong","location":"Hong Kong, China","type":"University","known":"One of the most research-intensive universities in this list, in China: 16.3% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"9,983 recorded publications · 1,626 in the most-cited top tenth (16.3%)","city":"Hong Kong","region":"China","stats":{"students":23088,"teachers":1729,"campus":"A 137.3-hectare hillside campus in Shatin overlooking Tolo Harbour — the largest and greenest university campus in Hong Kong (the university's own pages also state 138.4 hectares — see notes)","facilities":"9 constituent colleges, Prince of Wales Hospital (teaching hospital), State Key Laboratories (5), 80 research institutes and joint research units, University Library system"}},{"name":"Université PSL","location":"Paris, France","type":"University","known":"A research university in France; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"4,717 recorded publications · 617 in the most-cited top tenth (13.1%)","city":"Paris","region":"France","stats":{"students":17000,"teachers":2900,"campus":"A collegiate university of 11 member institutions spread across historic central Paris, with no single enclosed campus","facilities":"140 laboratories, Paris Observatory (Observatoire de Paris – PSL), Institut Curie, 70+ libraries and museums, Incubators, fablabs and co-working spaces"}},{"name":"University of Hong Kong","location":"Hong Kong, China","type":"University","known":"One of the most research-intensive universities in this list, in China: 16.6% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"14,057 recorded publications · 2,334 in the most-cited top tenth (16.6%)","city":"Hong Kong","region":"China","stats":{"students":44100,"teachers":1210,"campus":"Urban hillside campus at Pokfulam on Hong Kong Island; main campus 17.7 hectares, about 70.1 hectares in total","facilities":"Queen Mary Hospital (teaching hospital), 10 faculties, 20 residential halls and colleges, HKU Libraries, State Key Laboratories"}},{"name":"Zhejiang University","location":"Hangzhou, China","type":"University","known":"A research university in China; 15.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"35,974 recorded publications · 5,384 in the most-cited top tenth (15.0%)","city":"Hangzhou","region":"China","stats":{"students":62122,"teachers":3941,"campus":"Seven campuses in Hangzhou, the main Zijingang campus being one of the largest single campuses in China; university land totals about 622 hectares","facilities":"7 affiliated hospitals, National Key Laboratories, ZJU-UoE and ZJU-UIUC joint institutes, Haining International Campus, University museum, 37 colleges and schools"}},{"name":"New York University","location":"New York City, United States","type":"University","known":"A research university in United States; 15.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,497 recorded publications · 2,052 in the most-cited top tenth (15.2%)","city":"New York City","region":"United States","stats":{"students":60525,"teachers":4633,"campus":"An urban university with no enclosed campus, centred on Washington Square in Greenwich Village, New York, with degree-granting campuses in Abu Dhabi and Shanghai","facilities":"NYU Langone Health academic medical centre, Bobst Library, Global campuses in Abu Dhabi and Shanghai, Housing for 13,000+ students, 5M+ sq ft Washington Square interior space"}},{"name":"Carnegie Mellon University","location":"Pittsburgh, United States","type":"University","known":"Founded in 1900 in Pittsburgh — a leader in computer science, robotics and engineering, and home to the Tepper School of Business.","tags":["academics"],"fact":"Carnegie Mellon was created in 1967 by merging Andrew Carnegie's Carnegie Institute of Technology (founded 1900) with the Mellon Institute of Industrial Research.","city":"Pittsburgh","region":"United States","stats":{"students":16676,"teachers":1613,"campus":"122.2-acre main campus in Pittsburgh's Oakland neighbourhood with 125 buildings, plus a branch campus in Doha, Qatar","facilities":"Robotics Institute, Software Engineering Institute, 131 research centres, Qatar branch campus, Entertainment Technology Center"}},{"name":"Shanghai Jiao Tong University","location":"Shanghai, China","type":"University","known":"A research university in China; 13.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"38,913 recorded publications · 5,312 in the most-cited top tenth (13.7%)","city":"Shanghai","region":"China","stats":{"students":61100,"teachers":4130,"campus":"Campuses across Shanghai including Xuhui (the historic original site) and the large Minhang campus; the university's campuses total about 340 hectares","facilities":"12 affiliated hospitals, 33 schools and departments, National engineering research centres, Shanghai Advanced Institute of Finance, University libraries and museums"}},{"name":"University of Washington, Seattle","location":"Seattle, United States","type":"University","known":"A research university in United States; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,967 recorded publications · 2,402 in the most-cited top tenth (14.2%)","city":"Seattle","region":"United States","stats":{"students":52316,"campus":"Seattle campus on the shores of Lake Washington and Portage Bay, famous for its cherry-tree Quad, with Rainier Vista aligned to Mount Rainier","facilities":"UW Medical Center, Harborview Medical Center teaching network, Suzzallo Library, Henry Art Gallery, Washington Park Arboretum (joint with City of Seattle)"}},{"name":"King's College London","location":"London, United Kingdom","type":"University","known":"Founded in 1829, one of the two founding colleges of the University of London.","tags":[],"fact":"11,999 recorded publications · 1,841 in the most-cited top tenth (15.3%)","city":"London","region":"United Kingdom","stats":{"students":44392,"campus":"Five central London campuses along and near the River Thames — Strand, Guy's, Waterloo, St Thomas' and Denmark Hill","facilities":"Guy's and St Thomas' NHS teaching hospitals, King's College Hospital partnership, Maughan Library, Science Gallery London, Defence Academy campus, Shrivenham"}},{"name":"Nanyang Technological University","location":"Singapore, Singapore","type":"University","known":"One of the most research-intensive universities in this list, in Singapore: 18.9% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"11,328 recorded publications · 2,144 in the most-cited top tenth (18.9%)","city":"Singapore","region":"Singapore","stats":{"students":44396,"campus":"Main Yunnan Garden campus of 200 hectares in western Singapore, frequently listed among the world's most beautiful campuses, plus a Novena campus in the medical district","facilities":"Earth Observatory of Singapore, Singapore Centre for Environmental Life Sciences Engineering, Nanyang Environment & Water Research Institute, Energy Research Institute @ NTU, Lee Kong Chian School of Medicine (Novena)"}},{"name":"University of California, San Diego","location":"San Diego, United States","type":"University","known":"A research university in United States; 15.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,194 recorded publications · 2,409 in the most-cited top tenth (15.9%)","city":"San Diego","region":"United States","stats":{"students":46178,"teachers":10814,"campus":"2,178 acres (881 hectares) on the La Jolla coast above the Pacific Ocean, organised into eight undergraduate residential colleges","facilities":"Scripps Institution of Oceanography, San Diego Supercomputer Center, UC San Diego Health / Jacobs Medical Center, Geisel Library, Birch Aquarium at Scripps"}},{"name":"Ludwig-Maximilians-Universität München","location":"Munich, Germany","type":"University","known":"Founded in 1472, one of Germany's oldest universities, now in Munich.","tags":["heritage"],"fact":"9,539 recorded publications · 1,268 in the most-cited top tenth (13.3%)","city":"Munich","region":"Germany","stats":{"students":52658,"teachers":849,"campus":"Urban university with no single campus — its historic main building on Ludwigstraße in Munich's Maxvorstadt university quarter, with faculties spread across the city and a high-tech campus at Martinsried-Großhadern","facilities":"LMU University Hospital (Großhadern and city centre), Gene Center Munich, Martinsried, University Library, 18 faculties, Clusters of Excellence"}},{"name":"Duke University","location":"Durham, United States","type":"University","known":"Founded in 1838, a private research university in Durham, North Carolina.","tags":[],"fact":"14,426 recorded publications · 2,016 in the most-cited top tenth (14.0%)","city":"Durham","region":"United States","stats":{"students":17325,"ratio":"7:1","campus":"Home campus of nearly 9,000 acres in Durham, North Carolina, including the 7,200-acre Duke Forest and the 55-acre Sarah P. Duke Gardens","facilities":"Duke University Hospital / Duke Health, Duke Forest (7,200 acres), Sarah P. Duke Gardens, Duke Lemur Center, Marine Laboratory, Beaufort"}},{"name":"University of British Columbia","location":"Vancouver, Canada","type":"University","known":"Founded in 1908, a large research university in Vancouver, British Columbia.","tags":[],"fact":"16,653 recorded publications · 2,126 in the most-cited top tenth (12.8%)","city":"Vancouver","region":"Canada","stats":{"students":72100,"teachers":7308,"campus":"Two main campuses: the Vancouver campus at Point Grey on the Pacific, and the Okanagan campus in Kelowna","facilities":"UBC Hospital and clinical training at 80+ sites, Museum of Anthropology, UBC Botanical Garden, TRIUMF particle accelerator (partner), 296 companies spun off from UBC research"}},{"name":"The University of Manchester","location":"Manchester, United Kingdom","type":"University","known":"A large civic research university in Manchester, formed in 2004 from two older institutions.","tags":[],"fact":"11,746 recorded publications · 1,632 in the most-cited top tenth (13.9%)","city":"Manchester","region":"United Kingdom","stats":{"students":44000,"ratio":"13:1","campus":"A large urban campus along Oxford Road in Manchester, described by the university as the UK's largest single-site university campus","facilities":"Jodrell Bank Observatory, Manchester Museum, Whitworth Art Gallery, Graphene Engineering Innovation Centre, Teaching hospital partnerships (NHS)"}},{"name":"McGill University","location":"Montreal, Canada","type":"University","known":"Founded in 1821 in Montreal, one of Canada's best-known research universities.","tags":[],"fact":"13,947 recorded publications · 1,804 in the most-cited top tenth (12.9%)","city":"Montreal","region":"Canada","stats":{"students":40531,"teachers":1778,"campus":"Downtown Montreal campus at the foot of Mount Royal, a second Macdonald Campus in Sainte-Anne-de-Bellevue 30 km west, and a third campus noted in current McGill materials","facilities":"Montreal Neurological Institute, Four affiliated teaching hospitals, McCord Stewart Museum collections partnership, Macdonald Campus farm, 182 Canada Research Chairs"}},{"name":"University of Sydney","location":"Sydney, Australia","type":"University","known":"Founded in 1850, Australia's first university.","tags":[],"fact":"17,327 recorded publications · 2,301 in the most-cited top tenth (13.3%)","city":"Sydney","region":"Australia","stats":{"students":70298,"teachers":3980,"campus":"The 51-hectare Camperdown-Darlington campus — the university's original 1850s site, centred on the sandstone Quadrangle — plus campuses and farms across New South Wales, including a field station on the Great Barrier Reef","facilities":"Chau Chak Wing Museum, Westmead teaching hospitals precinct, One Tree Island research station, Great Barrier Reef, Working farms (Camden campuses), Seymour Centre performing arts"}},{"name":"Université Paris-Saclay (EPE)","location":"Paris, France","type":"University","known":"A research university in France; 10.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,562 recorded publications · 1,137 in the most-cited top tenth (10.8%)","city":"Paris","region":"France","stats":{"students":50000,"teachers":8100,"campus":"A multi-site university on the Saclay plateau south of Paris and across Orsay, Cachan, Sceaux and Versailles, at the heart of the Paris-Saclay innovation cluster","facilities":"220 laboratories, 350+ experimental platforms, SOLEIL synchrotron (partner facility on the plateau), 6 incubators, 40+ libraries and the Lumen learning centre"}},{"name":"Hong Kong University of Science and Technology","location":"Hong Kong, Hong Kong","type":"University","known":"Founded in 1991 in Hong Kong — a young research university that rose quickly into the global top tier, strong in engineering, science and business.","tags":["academics"],"fact":"HKUST admitted its first students in October 1991, the same year it was founded, making it a university built entirely from scratch with no predecessor institution.","city":"Hong Kong","region":"Hong Kong","stats":{"students":21985,"teachers":973,"campus":"60-hectare seaside campus at Clear Water Bay, Sai Kung, New Territories","facilities":"52 research centres, University library, S.H. Ho Sports Hall, Student residence halls, Innovation and entrepreneurship facilities"}},{"name":"Karolinska Institutet","location":"Stockholm, Sweden","type":"University","known":"Founded in 1810 in Stockholm, one of the world's foremost medical universities; its Nobel Assembly chooses the medicine laureates.","tags":[],"fact":"9,737 recorded publications · 1,455 in the most-cited top tenth (14.9%)","city":"Stockholm","region":"Sweden","stats":{"students":6743,"campus":"Two campuses — Solna (main) and Flemingsberg — plus teaching and research at hospitals across the Stockholm region","facilities":"Karolinska University Hospital (teaching hospital), Biomedicum research building, University library, Science for Life Laboratory (SciLifeLab), Research laboratories"}},{"name":"Delft University of Technology","location":"Delft, Netherlands","type":"University","known":"Founded in 1842, the Netherlands' oldest and largest technical university.","tags":[],"fact":"9,089 recorded publications · 1,284 in the most-cited top tenth (14.1%)","city":"Delft","region":"Netherlands","stats":{"students":25774,"teachers":1378,"campus":"161 hectares — larger than the city centre of Delft, and one of the largest university campuses in the world","facilities":"University Library with grass-covered roof, Hortus Botanicus (botanic garden), Reactor Institute Delft (research reactor), Wind tunnels, X sports and culture centre"}},{"name":"Australian National University","location":"Canberra, Australia","type":"University","known":"Founded in 1946 in Canberra as Australia's national university, with a distinctive structure of research schools.","tags":["academics","campus"],"fact":"ANU is the only university in Australia to have been created by an Act of the Federal Parliament, in 1946.","city":"Canberra","region":"Australia","stats":{"students":17380,"campus":"Acton campus of 145 hectares (358 acres), mostly parkland, in central Canberra","facilities":"Mount Stromlo Observatory, National Computational Infrastructure supercomputing facility, Research schools and national institutes, University library, On-campus residential halls"}},{"name":"London School of Economics and Political Science","location":"London, United Kingdom","type":"University","known":"Founded in 1895 in London — a specialist social-science university: economics, politics, law, finance and international relations.","tags":["academics"],"fact":"A research university in the United Kingdom; the only institution in this list devoted entirely to the social sciences.","city":"London","region":"United Kingdom","stats":{"students":12950,"teachers":1935,"campus":"Compact urban campus around Houghton Street and Aldwych in central London","facilities":"LSE Library (British Library of Political and Economic Science), Centre Building, Marshall Building, Shaw Library, Student services and careers centre"}},{"name":"Institut Polytechnique de Paris","location":"Palaiseau, France","type":"Technical university","known":"Formed in 2019 at Palaiseau, south of Paris, from five French engineering schools — including École Polytechnique, founded in 1794.","tags":["academics"],"fact":"Institut Polytechnique de Paris was formed in 2019 from five French engineering schools, including École Polytechnique, which was founded in 1794.","city":"Palaiseau","region":"France","stats":{"students":11200,"teachers":2250,"campus":"200-hectare site on the Plateau de Saclay at Palaiseau, south of Paris","facilities":"45 research laboratories, Sports facilities, Student residences, Interdisciplinary research centres, Libraries of the six member schools"}},{"name":"University of Illinois Urbana-Champaign","location":"Urbana, United States","type":"University","known":"Founded in 1867 — a flagship American public university, a leader in engineering, computer science and agricultural research.","tags":["academics"],"fact":"The University of Illinois Urbana-Champaign is one of the original 37 public land-grant institutions created after President Abraham Lincoln signed the Morrill Act in 1862.","city":"Urbana","region":"United States","stats":{"students":59238,"ratio":"20:1","campus":"Campus buildings and grounds spread across nearly 10 square miles (6,370 acres) in the twin cities of Champaign and Urbana","facilities":"University Library (one of the largest public university libraries in the world), National Center for Supercomputing Applications (NCSA), University of Illinois Research Park, Krannert Center for the Performing Arts, Allerton Park and Retreat Center"}},{"name":"Kyoto University","location":"Kyoto, Japan","type":"University","known":"Founded in 1897 — one of Japan's national universities, with a long line of Nobel laureates among its researchers.","tags":["academics"],"fact":"Kyoto University was founded in 1897 as Japan's second imperial university, and is the country's second-oldest national university.","city":"Kyoto","region":"Japan","stats":{"students":22426,"teachers":3523,"campus":"Three main campuses in Kyoto — Yoshida, Uji and Katsura","facilities":"Kyoto University Hospital, Kyoto University Library, Kyoto University Museum, 12 research institutes, Field research stations across Japan"}},{"name":"The University of Texas at Austin","location":"Austin, United States","type":"University","known":"Founded in 1883 — the flagship of the University of Texas System, a research giant across engineering, business, law and the sciences.","tags":["academics","sports"],"fact":"The UT Tower, completed in 1937 and standing 307 feet tall, is lit in orange to celebrate Longhorn victories and championships.","city":"Austin","region":"United States","stats":{"students":55172,"teachers":4760,"campus":"431 acres on the main campus in Austin, Texas","facilities":"Texas Advanced Computing Center, Harry Ransom Center, Blanton Museum of Art, 17 libraries and 7 museums, Darrell K Royal–Texas Memorial Stadium"}},{"name":"Monash University","location":"Melbourne, Australia","type":"University","known":"Founded in 1958 in Melbourne, one of Australia's largest universities.","tags":[],"fact":"16,635 recorded publications · 2,369 in the most-cited top tenth (14.2%)","city":"Melbourne","region":"Australia","stats":{"students":86000,"teachers":10433,"campus":"Six campuses in Australia plus campuses in Malaysia and Indonesia and a centre in Prato, Italy; the foundation campus is at Clayton, Melbourne","facilities":"Monash Wind Tunnel facility, Research institutes and centres, University libraries, Monash Sport facilities, On-campus student accommodation"}},{"name":"University of Amsterdam","location":"Amsterdam, Netherlands","type":"University","known":"Founded in 1632 as the Athenaeum Illustre, Amsterdam's large research university.","tags":["heritage"],"fact":"8,063 recorded publications · 1,279 in the most-cited top tenth (15.9%)","city":"Amsterdam","region":"Netherlands","stats":{"students":44000,"campus":"A city university with campuses across Amsterdam, including Roeterseiland, the Science Park and the Amsterdam UMC locations","facilities":"University Library, Amsterdam UMC teaching hospitals, Amsterdam Science Park, Allard Pierson museum and collections, Artis Library"}},{"name":"Seoul National University","location":"Seoul, South Korea","type":"University","known":"Founded in 1946, South Korea's flagship national university.","tags":[],"fact":"20,187 recorded publications · 1,906 in the most-cited top tenth (9.4%)","city":"Seoul","region":"South Korea","stats":{"students":30638,"teachers":2367,"campus":"Gwanak main campus covers about 411 hectares (4,108,000 m²) at the foot of Gwanak Mountain in Seoul, with further campuses at Yeongeon, Suwon, Pyeongchang and Siheung","facilities":"Central Library, Seoul National University Museum of Art, Kyujanggak Royal Library archives, Seoul National University Hospital, Gymnasium and sports facilities"}},{"name":"University of New South Wales","location":"Sydney, Australia","type":"University","known":"A research university in Australia; 14.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,180 recorded publications · 2,116 in the most-cited top tenth (14.9%)","city":"Sydney","region":"Australia","stats":{"students":70238,"teachers":3452,"campus":"Main Kensington campus of 38 hectares, 7 km from Sydney's city centre, plus Paddington and Canberra (ADFA) campuses","facilities":"Main Library, 57 research centres and institutes, 4,100+ on-campus accommodation beds, UNSW Art & Design campus at Paddington, UNSW Canberra at the Australian Defence Force Academy"}},{"name":"Heidelberg University","location":"Heidelberg, Germany","type":"University","known":"Founded in 1386, Germany's oldest university.","tags":["heritage"],"fact":"9,994 recorded publications · 1,302 in the most-cited top tenth (13.0%)","city":"Heidelberg","region":"Germany","stats":{"students":32178,"teachers":7144,"campus":"University buildings spread across Heidelberg's Old Town, the Neuenheimer Feld science campus and Bergheim","facilities":"Heidelberg University Hospital, University Library, Heidelberg University Botanic Garden, Centre for Astronomy, University Museum"}},{"name":"Katholieke Universiteit Leuven","location":"Leuven, Belgium","type":"University","known":"Founded in 1425, the oldest university in the Low Countries.","tags":["heritage"],"fact":"14,812 recorded publications · 1,978 in the most-cited top tenth (13.4%)","city":"Leuven","region":"Belgium","stats":{"students":66306,"teachers":1889,"campus":"Main campus in the historic city of Leuven, with additional campuses in cities across Flanders including Brussels, Ghent, Antwerp and Kortrijk","facilities":"University Hospitals Leuven (UZ Leuven), University libraries (3.5 million physical items), KU Leuven Research & Development (technology transfer office), Arenberg science campus, Core research facilities"}},{"name":"University of Queensland","location":"Brisbane, Australia","type":"University","known":"A research university in Australia; 13.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,579 recorded publications · 1,997 in the most-cited top tenth (13.7%)","city":"Brisbane","region":"Australia","stats":{"students":57000,"teachers":3000,"campus":"St Lucia main campus spans 114 hectares along the Brisbane River, 7 km from Brisbane's city centre","facilities":"Heron Island Research Station, Experimental mine for minerals research, Queensland's largest research library, Aquatic centre and sports precinct, Herston health campus"}},{"name":"Sorbonne University","location":"Paris, France","type":"University","known":"A Paris university formed in 2018 from two older institutions, heir to the medieval Sorbonne name.","tags":[],"fact":"9,362 recorded publications · 1,123 in the most-cited top tenth (12.0%)","city":"Paris","region":"France","stats":{"students":53000,"teachers":3300,"campus":"Historic home in the Sorbonne building in Paris's Latin Quarter, with campuses and sites across Paris and marine stations on the French coasts","facilities":"3 marine stations (Roscoff, Banyuls-sur-Mer, Villefranche-sur-Mer), 135 research units, 125 technology platforms, University libraries, Innovation Cité entrepreneurial space"}},{"name":"University of Wisconsin, Madison","location":"Madison, United States","type":"University","known":"A research university in United States; 12.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,412 recorded publications · 1,746 in the most-cited top tenth (12.1%)","city":"Madison","region":"United States","stats":{"students":50940,"campus":"Main campus of 939 acres along the southern shore of Lake Mendota in Madison","facilities":"Lakeshore Nature Preserve, Chazen Museum of Art, Memorial Union, UW Health university hospital, Wisconsin Alumni Research Foundation (WARF)"}},{"name":"Brown University","location":"Providence, United States","type":"University","known":"Founded in 1764 in Providence, Rhode Island — an Ivy League university known for its open curriculum, which lets undergraduates design their own course of study.","tags":["academics","campus"],"fact":"Brown's Open Curriculum, adopted in 1969, lets undergraduates design their own course of study with no required core courses outside their concentration.","city":"Providence","region":"United States","stats":{"students":11956,"teachers":880,"campus":"Historic campus on College Hill in Providence, Rhode Island, overlooking downtown Providence","facilities":"Warren Alpert Medical School, John Hay Library, Granoff Center for the Creative Arts, Nelson Fitness Center, University library system"}},{"name":"Yonsei University","location":"Seoul, South Korea","type":"University","known":"Founded in 1885 in Seoul — one of South Korea's leading private universities, with a major university medical centre.","tags":["academics"],"fact":"Yonsei began in 1885 as Gwanghyewon, Korea's first modern hospital, founded under American medical missionary Horace N. Allen.","city":"Seoul","region":"South Korea","stats":{"students":28940,"teachers":1708,"campus":"Sinchon main campus in a green, hilly setting in western Seoul, plus a Medical Campus, the Songdo International Campus and the MIRAE Campus in Wonju","facilities":"Severance Hospital (university medical centre), Yonsei University Library, Underwood International College, Research institutes and centres, Residential College at Songdo International Campus"}},{"name":"Hong Kong Polytechnic University","location":"Hong Kong, China","type":"University","known":"One of the most research-intensive universities in this list, in China: 18.8% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,819 recorded publications · 2,037 in the most-cited top tenth (18.8%)","city":"Hong Kong","region":"China","stats":{"students":35000,"teachers":900,"campus":"Main campus in Hung Hom, Kowloon, covering approximately 10.23 hectares next to the Cross-Harbour Tunnel","facilities":"Jockey Club Innovation Tower (School of Design), Hotel ICON (teaching and research hotel), Industrial Centre, Pao Yue-kong Library, Jockey Club Auditorium"}},{"name":"University of Science and Technology of China","location":"Hefei, China","type":"University","known":"A research university in China; 14.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"21,767 recorded publications · 3,248 in the most-cited top tenth (14.9%)","city":"Hefei","region":"China","stats":{"students":16245,"teachers":2621,"campus":"Campuses in Hefei, Anhui Province, where the university relocated from Beijing in 1970","facilities":"National Synchrotron Radiation Laboratory, Hefei National Laboratory for Physical Sciences at the Microscale, State Key Laboratory of Fire Science, School for the Gifted Young, National Engineering Research Centers"}},{"name":"University of Copenhagen","location":"Copenhagen, Denmark","type":"University","known":"Founded in 1479, Denmark's oldest university.","tags":["heritage"],"fact":"16,518 recorded publications · 2,072 in the most-cited top tenth (12.5%)","city":"Copenhagen","region":"Denmark","stats":{"students":36758,"teachers":5830,"campus":"Four campus areas across Copenhagen — City Campus, North Campus, South Campus and Frederiksberg Campus","facilities":"Botanical Garden, Natural History Museum of Denmark, 200+ research centres, University library services, Teaching hospital facilities with the Capital Region hospitals"}},{"name":"University of Bristol","location":"Bristol, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,749 recorded publications · 1,099 in the most-cited top tenth (14.2%)","city":"Bristol","region":"United Kingdom","stats":{"students":31132,"campus":"Historic Clifton campus in the city of Bristol, plus the new Temple Quarter Enterprise Campus near Bristol Temple Meads station","facilities":"Temple Quarter Enterprise Campus, Bristol Veterinary School at Langford, University Botanic Garden, Theatre Collection, University libraries"}},{"name":"City University of Hong Kong","location":"Hong Kong, Hong Kong","type":"University","known":"Founded in 1984 in Hong Kong — a public research university strong in engineering, business, data science and veterinary medicine.","tags":["academics"],"fact":"CityUHK's Jockey Club College of Veterinary Medicine and Life Sciences runs Hong Kong's first Bachelor of Veterinary Medicine programme, launched in 2017 in collaboration with Cornell University.","city":"Hong Kong","region":"Hong Kong","stats":{"students":20000,"campus":"Main campus of 15.6 hectares at Kowloon Tong, Kowloon","facilities":"Run Run Shaw Creative Media Centre, Two State Key Laboratories, Hong Kong Branch of a Chinese National Engineering Research Centre, Jockey Club College of Veterinary Medicine and Life Sciences, Student residences"}},{"name":"Utrecht University","location":"Utrecht, Netherlands","type":"University","known":"Founded in 1636, a major Dutch research university in Utrecht.","tags":["heritage"],"fact":"11,562 recorded publications · 1,793 in the most-cited top tenth (15.5%)","city":"Utrecht","region":"Netherlands","stats":{"students":38493,"teachers":4474,"campus":"Urban university spread across Utrecht city centre and Utrecht Science Park","facilities":"University Medical Center Utrecht, Utrecht University Botanic Gardens, University Museum Utrecht, Utrecht Science Park"}},{"name":"Nanjing University","location":"Nanjing, China","type":"University","known":"A research university in China; 13.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,426 recorded publications · 1,859 in the most-cited top tenth (13.8%)","city":"Nanjing","region":"China","stats":{"students":38376,"teachers":2172,"campus":"Three campuses — Gulou, Xianlin and Pukou — covering more than 4,000 mu (about 659 acres)","facilities":"National key laboratories, University libraries, Research institutes"}},{"name":"University of Glasgow","location":"Glasgow, United Kingdom","type":"University","known":"Founded in 1451, one of Scotland's four ancient universities.","tags":["heritage"],"fact":"7,294 recorded publications · 1,086 in the most-cited top tenth (14.9%)","city":"Glasgow","region":"United Kingdom","stats":{"students":38710,"teachers":5870,"campus":"Main Gilmorehill campus in Glasgow's West End, plus Garscube Estate and Crichton Campus in Dumfries","facilities":"University hospital teaching sites, Veterinary School at Garscube, Observatory, Sports facilities"}},{"name":"University of Zurich","location":"Zurich, Switzerland","type":"University","known":"Founded in 1833, Switzerland's largest university.","tags":[],"fact":"10,862 recorded publications · 1,585 in the most-cited top tenth (14.6%)","city":"Zurich","region":"Switzerland","stats":{"students":28476,"campus":"Switzerland's largest university, spread across Zurich city campuses","facilities":"University Hospital Zurich teaching facilities, UZH Innovation Hub, University museums, Botanical Garden"}},{"name":"Boston University","location":"Boston, United States","type":"University","known":"Founded in 1839 — a large private research university stretched along the Charles River in Boston.","tags":["academics"],"fact":"Boston University reports a 10:1 student-to-faculty ratio and $574 million in sponsored research awards in FY2025.","city":"Boston","region":"United States","stats":{"students":38093,"teachers":4534,"campus":"141 acres across Charles River, Medical and Fenway campuses in Boston","facilities":"Boston University Medical Campus, Research labs, Libraries, Study abroad centres on 6 continents"}},{"name":"Georgia Institute of Technology","location":"Atlanta, United States","type":"Technical university","known":"Founded in 1885 in Atlanta — one of the United States' leading public technological universities, centred on engineering and computing.","tags":["academics"],"fact":"Founded in 1885 as the Georgia School of Technology to build an industrial economy in the post-Civil War South.","city":"Atlanta","region":"United States","stats":{"students":56715,"teachers":1371,"campus":"426 acres in Midtown Atlanta","facilities":"Research labs, Innovation centres, Georgia Tech Research Institute"}},{"name":"Lund University","location":"Lund, Sweden","type":"University","known":"A research university in Sweden; 11.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,978 recorded publications · 1,150 in the most-cited top tenth (11.5%)","city":"Lund","region":"Sweden","stats":{"students":46000,"teachers":2820,"campus":"Four campuses in Lund, Helsingborg, Malmö and Ljungbyhed in southern Sweden","facilities":"MAX IV laboratory, ESS-linked research facilities, University hospital teaching sites, Botanical Garden"}},{"name":"University of North Carolina, Chapel Hill","location":"Chapel Hill, United States","type":"University","known":"A research university in United States; 12.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,256 recorded publications · 1,577 in the most-cited top tenth (12.9%)","city":"Chapel Hill","region":"United States","stats":{"students":32234,"teachers":4174,"campus":"760 acres in Chapel Hill","facilities":"UNC Hospitals, Research labs, Libraries, Carolina Performing Arts venues"}},{"name":"Purdue University","location":"West Lafayette, United States","type":"University","known":"Founded in 1869 in West Lafayette, Indiana — famed for engineering and known as the 'Cradle of Astronauts' for the space travellers it has produced.","tags":["academics"],"fact":"Known as the 'Cradle of Astronauts', Purdue has produced more space travellers than any other US university, including Neil Armstrong.","city":"West Lafayette","region":"United States","stats":{"students":57876,"teachers":3193,"campus":"2,660 acres at West Lafayette","facilities":"Discovery Park research complex, Purdue Research Park, Airport, Research labs"}},{"name":"Washington University in St. Louis","location":"St. Louis, United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 16.4% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,158 recorded publications · 1,662 in the most-cited top tenth (16.4%)","city":"St. Louis","region":"United States","stats":{"students":16399,"teachers":4551,"campus":"Danforth Campus of 169 acres, within a wider 355-acre university footprint in St. Louis","facilities":"Washington University Medical Center, Tyson Research Center, Research labs, Libraries"}},{"name":"University of Birmingham","location":"Birmingham, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,567 recorded publications · 1,272 in the most-cited top tenth (14.8%)","city":"Birmingham","region":"United Kingdom","stats":{"students":40025,"teachers":4865,"campus":"Edgbaston campus in Birmingham, home to the 100-metre Joseph Chamberlain Memorial Clock Tower","facilities":"Barber Institute of Fine Arts, Lapworth Museum of Geology, Shakespeare Institute, Cadbury Research Library"}},{"name":"KTH Royal Institute of Technology","location":"Stockholm, Sweden","type":"Technical university","known":"Founded in 1827 in Stockholm — Sweden's largest technical university, the country's main school of engineering and technology.","tags":["academics"],"fact":"A research university in Sweden; roughly a third of the country's engineers are educated here, and its research output carries it into the published world tables on every cycle.","city":"Stockholm","region":"Sweden","stats":{"students":15460,"teachers":369,"facilities":"Research labs, Innovation hub, Libraries"}},{"name":"University of California, Davis","location":"Davis, United States","type":"University","known":"A research university in United States; 12.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"11,926 recorded publications · 1,520 in the most-cited top tenth (12.7%)","city":"Davis","region":"United States","stats":{"students":40848,"teachers":2175,"campus":"7,331 acres — the largest campus in the University of California system by area","facilities":"UC Davis Medical Center, School of Veterinary Medicine teaching hospital, Arboretum, Research farms"}},{"name":"Leiden University","location":"Leiden, Netherlands","type":"University","known":"Founded in 1575, the oldest university in the Netherlands.","tags":["heritage"],"fact":"8,449 recorded publications · 1,298 in the most-cited top tenth (15.4%)","city":"Leiden","region":"Netherlands","stats":{"students":33494,"teachers":2035,"campus":"Historic city-centre university in Leiden with a second campus in The Hague","facilities":"Leiden University Medical Center (LUMC), Leiden Observatory, Hortus Botanicus Leiden, University Library"}},{"name":"Pennsylvania State University","location":"University Park, United States","type":"University","known":"A research university in United States; 11.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,922 recorded publications · 1,773 in the most-cited top tenth (11.1%)","city":"University Park","region":"United States","stats":{"students":86557,"teachers":8002,"campus":"University Park campus of 7,343 acres, within a statewide system of 24 campuses","facilities":"Penn State Health Milton S. Hershey Medical Center, Research labs, Libraries, Beaver Stadium"}},{"name":"University of Southern California","location":"Los Angeles, United States","type":"University","known":"Founded in 1880 in Los Angeles — a large private research university, strong in film, engineering, medicine and business.","tags":["academics"],"fact":"Opened in 1880 with 53 students and 10 faculty, USC is the oldest private research university in California.","city":"Los Angeles","region":"United States","stats":{"students":46000,"teachers":4626,"campus":"University Park campus of 226 acres plus Health Sciences campus of 79 acres in Los Angeles","facilities":"Keck Medical Center of USC, Research labs, School of Cinematic Arts facilities, Libraries"}},{"name":"The University of Warwick","location":"Coventry, United Kingdom","type":"University","known":"Founded in 1965, a campus university near Coventry known for rapid research growth.","tags":[],"fact":"5,862 recorded publications · 783 in the most-cited top tenth (13.4%)","city":"Coventry","region":"United Kingdom","stats":{"students":27880,"teachers":3795,"campus":"290 hectares (720 acres) on the outskirts of Coventry, plus Wellesbourne campus and a London base at The Shard","facilities":"Warwick Arts Centre, Warwick Science Park, Sports and Wellness Hub, Research labs"}},{"name":"RWTH Aachen University","location":"Aachen, Germany","type":"University","known":"A research university in Germany; 9.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,655 recorded publications · 933 in the most-cited top tenth (9.7%)","city":"Aachen","region":"Germany","stats":{"students":44382,"teachers":570,"campus":"About 620 acres (250 ha) in north-west Aachen","facilities":"University Hospital Aachen (Uniklinik RWTH Aachen), Research institutes — about 260 institutes, Innovation centres"}},{"name":"The University of Sheffield","location":"Sheffield, United Kingdom","type":"University","known":"A research university in United Kingdom; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,730 recorded publications · 1,022 in the most-cited top tenth (13.2%)","city":"Sheffield","region":"United Kingdom","stats":{"students":26754,"teachers":3575,"facilities":"The Diamond engineering facility, Information Commons library, Teaching hospitals, Research labs"}},{"name":"Freie Universität Berlin","location":"Berlin, Germany","type":"University","known":"A research university in Germany; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,527 recorded publications · 852 in the most-cited top tenth (13.0%)","city":"Berlin","region":"Germany","stats":{"students":34400,"teachers":390,"campus":"Suburban campus district in Berlin-Dahlem of about 180 hectares, spread across some 250 buildings including former villas","facilities":"Charité – Universitätsmedizin Berlin (joint medical school), Botanical Garden and Botanical Museum Berlin, University Library, Research labs"}},{"name":"University of Groningen","location":"Groningen, Netherlands","type":"University","known":"Founded in 1614, one of the Netherlands' oldest universities.","tags":["heritage"],"fact":"10,821 recorded publications · 1,558 in the most-cited top tenth (14.4%)","city":"Groningen","region":"Netherlands","stats":{"students":32500,"teachers":4350,"facilities":"University Medical Center Groningen (UMCG), Zernike Campus research facilities, University Library, Observatory"}},{"name":"National Taiwan University","location":"Taipei, Taiwan","type":"University","known":"Founded in 1928 in Taipei — Taiwan's leading comprehensive research university.","tags":["academics"],"fact":"NTU began in 1928 as Taihoku Imperial University and will celebrate its centenary in 2028 as Taiwan's first and oldest university.","city":"Taipei","region":"Taiwan","stats":{"students":34000,"campus":"Main campus of about 1.6 km² in Taipei's Da'an District, plus experimental forests and farms across Taiwan","facilities":"National Taiwan University Hospital, Experimental forest, Research centres — over 50 national and university-level centres, Main Library"}},{"name":"University of Leeds","location":"Leeds, United Kingdom","type":"University","known":"A research university in United Kingdom; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,010 recorded publications · 1,121 in the most-cited top tenth (14.0%)","city":"Leeds","region":"United Kingdom","stats":{"students":34580,"teachers":4005,"campus":"Single-site campus a short walk from Leeds city centre","facilities":"Leeds Teaching Hospitals teaching sites, Research labs, Libraries, Sports facilities"}},{"name":"Uppsala University","location":"Uppsala, Sweden","type":"University","known":"Founded in 1477, the oldest university in Scandinavia.","tags":["heritage"],"fact":"8,595 recorded publications · 1,001 in the most-cited top tenth (11.7%)","city":"Uppsala","region":"Sweden","stats":{"students":49860,"teachers":1827,"facilities":"Uppsala University Hospital, Botanical Garden, Linnaean Gardens, University Library — Carolina Rediviva"}},{"name":"University of Oslo","location":"Oslo, Norway","type":"University","known":"Founded in 1811, Norway's oldest university.","tags":[],"fact":"9,871 recorded publications · 1,197 in the most-cited top tenth (12.1%)","city":"Oslo","region":"Norway","stats":{"students":27400,"campus":"Blindern campus in Oslo, Norway's oldest university campus district","facilities":"University Library, Museum of Cultural History, Natural History Museum, University hospitals teaching sites"}}];

const SCHOOL_CRITERIA = [
  { id: "environment", title: "Environment", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "campus", title: "Campus", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "academics", title: "Academics & Teaching", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "facilities", title: "Facilities", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "sports", title: "Sports", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "value", title: "Value for Money", options: ["Great value", "Fair", "Expensive"] },
];

const MEDICAL_CRITERIA = [
  { id: "environment", title: "Environment", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "campus", title: "Campus", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "academics", title: "Academics & Teaching", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "clinical", title: "Hospital & Clinical Exposure", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "facilities", title: "Facilities", options: ["Excellent", "Good", "Needs improvement"] },
  { id: "value", title: "Value for Money", options: ["Great value", "Fair", "Expensive"] },
];

const TAG_LABELS = {
  academics: "Academics",
  campus: "Campus",
  sports: "Sports",
  value: "Value for money",
  boarding: "Boarding",
  research: "Research",
  heritage: "Heritage",
};

export const educationLists = [
  {
  "id": "100-cbse-schools",
  "slug": "education/schools/india/top-100-cbse-schools",
  "kind": "schools",
  "noun": "school",
  "criteria": SCHOOL_CRITERIA,
  "title": "Top 100 CBSE Schools in India (2026)",
  "metaDesc": "India's top 100 CBSE schools ranked on published national survey results, board outcomes and senior-secondary records — with reader ratings on every school.",
  "h1": "Top 100 CBSE Schools in India",
  "eyebrow": "Education · Schools in India",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/schools/",
      "Schools"
    ]
  ],
  "crumbCurrent": "CBSE Schools in India",
  "lead": "One hundred CBSE schools ranked on published evidence — national school-survey results, board-examination outcomes and senior-secondary records — not on directory order. Delhi's survey leaders head the list, but it also carries high-performing government schools: Kendriya Vidyalayas, Jawahar Navodaya Vidyalayas, Sainik and service schools that outscore famous private brands. Every school carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The order follows published evidence, category by category. Schools placed in the top group ('Ivy League') of a national school survey lead the list, followed by the survey's category leaders — day-cum-boarding, co-ed day, girls' and boys' schools — and then the strongest published scorers among central-government day schools, where Army, Navy, Air Force and Kendriya Vidyalaya campuses post scores out of 1500 that beat most private schools.",
    "Every school here is CBSE-affiliated for its senior-secondary classes, and affiliation belongs to a campus, not a brand: where a network has several campuses (Delhi Public School, National Public School, Bal Bharati), each campus is named and evidenced separately. Schools that top national tables on other boards — CISCE, IB or state boards — are not in this list, however strong their results.",
    "Four schools are included on a thinner published record than the rest, and the list says so in their rows rather than inventing a figure: R.N. Podar School, City Montessori School, P.S. Senior Secondary School and Kola Perumal Chetty Vaishnav Senior Secondary School carry award or compilation placements instead of a survey score.",
    "Rank is a starting point, not a verdict. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings, or to see only the schools that offer boarding."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "All 100",
      "mode": "default",
      "note": "Showing the list in its standard order — network and public-scheme schools first, then state by state."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "sports",
      "label": "Best for Sports",
      "mode": "sort",
      "key": "sports",
      "note": "Re-sorted by readers' Sports ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Re-sorted by readers' Value for Money ratings, highest first."
    },
    {
      "id": "boarding",
      "label": "Boarding Only",
      "mode": "boarding",
      "note": "Showing only the schools in this list that offer boarding. Most schools here are day schools."
    }
  ],
  "shortlistTitle": "Shortlisting a CBSE school from this list",
  "shortlist": [
    "Check the exact branch: affiliation belongs to a campus, not a brand. Each school's affiliation number is in its Rate & comment panel — match it against the school's own admission documents.",
    "Ask for the full fee structure in writing, including transport, meals and activity charges, before you pay any admission amount.",
    "Visit at arrival or dispersal time if you can; the daily journey and the school's supervision at the gate tell you more than a brochure.",
    "For Class 11, confirm the subject combinations actually run — a stream listed in a prospectus may not run every year.",
    "Keep the transfer-certificate and document list ready early; mid-session admissions move quickly."
  ],
  "faqs": [
    {
      "q": "Are these schools ranked by board results?",
      "a": "The order is an editorial composite of published national school-ranking surveys, board-examination outcomes and senior-secondary records — the evidence printed in each school's Key figure column. No single official table ranks all CBSE schools against each other, so the composite is stated openly rather than dressed up as one. Use the view buttons above the table to re-sort the list by reader ratings for academics, campus, sports or value for money."
    },
    {
      "q": "Does one affiliation cover every branch of a school brand?",
      "a": "No. CBSE affiliation is granted campus by campus, so two schools with the same brand name hold different affiliation numbers and are inspected separately. The number for each school here is shown in its Rate & comment panel."
    },
    {
      "q": "Are admission dates and fees listed here?",
      "a": "No. Each school sets its own calendar and charges, and both change by session. Treat any fee figure you are given verbally as provisional until the school gives it in writing."
    },
    {
      "q": "Are schools from other boards included?",
      "a": "No — every school in this list is a CBSE senior-secondary school. State-board, ICSE and international-board schools appear in our other education guides."
    },
    {
      "q": "How can I compare two schools near me?",
      "a": "Open each school's Rate & comment panel and compare the criterion ratings — environment, campus, academics and teaching, facilities, sports and value for money — then visit both. Add your own rating after the visit so the next parent benefits."
    }
  ],
  "note": "School details change — affiliations are renewed, schools move and new branches open. Always confirm a school's current status and admissions position with the school office before applying.",
  "related": [
    {
      "href": "/education/medical-colleges/top-100-medical-institutions-india/",
      "tag": "Medical",
      "name": "Top 100 Medical Institutions in India",
      "meta": "Reader-rated medical colleges and institutes"
    },
    {
      "href": "/education/schools/global/top-100-boarding-schools/",
      "tag": "Schools",
      "name": "Top 100 Boarding Schools Worldwide",
      "meta": "100 boarding schools in seven countries"
    },
    {
      "href": "/education/schools/global/top-100-international-schools/",
      "tag": "Schools",
      "name": "Top 100 International Schools Worldwide",
      "meta": "100 schools in 15 countries"
    },
    {
      "href": "/education/schools/",
      "tag": "Hub",
      "name": "Schools Hub",
      "meta": "Every VisitBest schools guide"
    }
  ],
  "basis": "Ranked on a composite of published national school-ranking surveys, board-examination outcomes and each school's senior-secondary record — the schools with the strongest verified all-round records first.",
  "facts": [
    "The Lawrence School, Sanawar (No. 5) was founded in 1847 and is among the oldest co-educational boarding schools in the world; Bishop Cotton School, Shimla, and The Doon School — both famous names — are not in this list, because neither is a CBSE school.",
    "Government schools hold their own at the top: Army Public School, Delhi Cantt scores 1191 of 1500 to lead all central-government day schools, ahead of the Navy Children School (1167) and two more Army schools.",
    "City Montessori School, Lucknow (No. 89) is the world's largest school by pupil numbers — tens of thousands of pupils across its Lucknow campuses.",
    "Kendriya Vidyalaya Pattom (No. 30) is the highest-ranked Kendriya Vidyalaya in the country; the KV system's Class XII pass rate of 99.05% in 2025 was the second-best of any institution category."
  ],
  "numbers": [
    [
      "Schools listed",
      "100"
    ],
    [
      "States & union territories",
      "21"
    ],
    [
      "Government schools",
      "14"
    ],
    [
      "Schools in Delhi",
      "20"
    ],
    [
      "Highest published survey score",
      "1191 / 1500"
    ],
    [
      "Schools offering boarding",
      "37"
    ]
  ],
  "tables": [
    {
      "id": "cbse-all",
      "heading": "The 100 schools",
      "note": "Ranked on the composite described above — published national survey results, board-examination outcomes and senior-secondary records. The Key figure column prints the published evidence behind each school's place.",
      "numbered": true,
      "items": CBSE_SCHOOLS,
      "offset": 0
    }
  ]
},
  {
  "id": "100-medical-institutions-india",
  "slug": "education/medical-colleges/top-100-medical-institutions-india",
  "kind": "medical",
  "noun": "institution",
  "criteria": MEDICAL_CRITERIA,
  "title": "Top 100 Medical Institutions in India (2026)",
  "metaDesc": "India's top 100 medical institutions — the 50 in the published NIRF 2025 order with their scores, 43 more MBBS colleges grouped by state, and 7 allied and AYUSH institutions — with reader ratings on every institution.",
  "h1": "Top 100 Medical Institutions in India",
  "eyebrow": "Education · Medical Colleges",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/medical-colleges/",
      "Medical Colleges"
    ]
  ],
  "crumbCurrent": "Medical Institutions in India",
  "lead": "One hundred medical institutions across India, organised the way the published evidence allows. The first fifty stand in the order of the published NIRF 2025 medical ranking, with their scores printed. Below them, 43 more MBBS colleges are grouped by state — national institutes and government colleges before private ones within each state — and seven allied and AYUSH institutions that sit in the same national listings are shown separately, because they do not grant the MBBS. Every institution carries reader ratings on environment, campus, academics and teaching, hospital and clinical exposure, facilities and value for money.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The first table presents fifty institutions in the order of the published NIRF 2025 medical ranking, led by AIIMS Delhi, and prints each institution's NIRF score as its key figure. The order is the published ranking's own — it has not been re-sorted.",
    "A NIRF place is not the same as an MBBS seat. Several institutions in the top 50 — PGIMER Chandigarh, SGPGIMS Lucknow, NIMHANS Bengaluru, Sree Chitra Tirunal, the Institute of Liver and Biliary Sciences and the Gujarat Cancer & Research Institute — are postgraduate-only: they sit in the national top 50 on research and postgraduate training but admit no MBBS students. If you are applying after NEET-UG, check the intake line in each institution's panel before treating a high rank as an application target.",
    "The second table lists 43 further MBBS colleges without rank numbers, grouped by state; within each state, national institutes and government colleges come before private colleges, because no published order covers them and we do not assign them one. Where an annual MBBS intake has been verified, it is printed as the key figure.",
    "The third table holds seven institutions from the same national listings that do not grant the MBBS — homoeopathy, Unani and Ayurveda colleges, a nursing institute, a specialist mental-health institute and an Ayurvedic university. They are listed for completeness, clearly separated, so that no reader mistakes them for MBBS colleges.",
    "Rank is only a starting point. Clinical training depends on the hospital attached to a college — its patient load and case mix — far more than on a number. Use the view buttons to re-sort a table by readers' ratings for academics, campus, clinical exposure or value for money."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "Standard Order",
      "mode": "default",
      "note": "Showing the tables in their standard order — ranked institutions first, then the extended list by state."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Each table re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Each table re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "clinical",
      "label": "Best Clinical Exposure",
      "mode": "sort",
      "key": "clinical",
      "note": "Each table re-sorted by readers' Hospital & Clinical Exposure ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Each table re-sorted by readers' Value for Money ratings, highest first."
    }
  ],
  "shortlistTitle": "Shortlisting a medical college from this list",
  "shortlist": [
    "Judge the hospital, not just the college: daily patient numbers and the range of cases in the attached hospital decide how much clinical work you actually see.",
    "Confirm the institution's current approval and seat matrix during counselling; listings change, and a place in this guide is not an admission guarantee.",
    "Government and private fees differ enormously. Get the full fee, hostel and bond terms in writing before you lock a choice.",
    "Ask about the service bond, if any, and the internship stipend — both vary by state and institution.",
    "If you are considering a college far from home, weigh hostel quality and language: ward teaching happens in the local language as well as English."
  ],
  "faqs": [
    {
      "q": "Are all 100 institutions ranked?",
      "a": "No. The first fifty are shown in ranked order. The second fifty are listed without rank numbers, by state — they are established institutions, but no published order covers them, so we do not assign them one."
    },
    {
      "q": "Does appearing in this list mean a college is approved for MBBS admissions?",
      "a": "No. Inclusion here is not an approval or a seat guarantee. Always confirm the institution's current approval and the seat matrix through the official counselling process for the year you apply."
    },
    {
      "q": "Can last year's closing rank predict my admission?",
      "a": "Only loosely. Closing ranks move every year with the paper, the number of applicants and seat changes. Use them to build a preference list with safe margins, not as a promise."
    },
    {
      "q": "Are fees and bonds shown for each institution?",
      "a": "No — fees, hostel charges and service bonds change and differ sharply between government and private institutions. The counselling authority and the institution publish the binding figures; get them in writing."
    },
    {
      "q": "How do the reader ratings work?",
      "a": "Every institution has a recommend vote and six criterion ratings — environment, campus, academics and teaching, hospital and clinical exposure, facilities and value for money. Percentages start from a reader pool and update in your browser as readers vote; your votes and comments are saved only in your own browser."
    }
  ],
  "note": "Approvals, seats and fees change every admission cycle. Always confirm an institution's current status through the official counselling process before relying on it.",
  "related": [
    {
      "href": "/education/schools/india/top-100-cbse-schools/",
      "tag": "Schools",
      "name": "Top 100 CBSE Schools in India",
      "meta": "Reader-rated CBSE senior-secondary schools"
    },
    {
      "href": "/education/universities/top-100-universities-world/",
      "tag": "Universities",
      "name": "Top 100 Universities Worldwide",
      "meta": "The world list"
    },
    {
      "href": "/education/medical-colleges/",
      "tag": "Hub",
      "name": "Medical Colleges Hub",
      "meta": "Every VisitBest medical guide"
    },
    {
      "href": "/education/",
      "tag": "Hub",
      "name": "Education Hub",
      "meta": "Schools, universities and medical guides"
    }
  ],
  "basis": "Colleges 1–50 are shown in the order of the published NIRF 2025 medical ranking. The second table is grouped by state; within each state, national institutes and government colleges come before private colleges.",
  "facts": [
    "Six of the top 50 are postgraduate-only institutes with no MBBS intake at all — a NIRF rank measures research and postgraduate training as well as teaching, so a high place does not always mean an undergraduate seat exists.",
    "Medical College, Kolkata (No. 41) and Madras Medical College (No. 16) both date to 1835 — the twin beginnings of Western medical education in India.",
    "Goa Medical College (in the state table) began in 1842 as a Portuguese-era medical school, making it one of the oldest in Asia still teaching.",
    "AIIMS Delhi, first in the ranking, teaches about 3,800 students with 859 academic staff on a 213-acre campus, and its hospital runs some 3,657 beds."
  ],
  "numbers": [
    [
      "Institutions listed",
      "100"
    ],
    [
      "In the published NIRF top 50",
      "50"
    ],
    [
      "More MBBS colleges, by state",
      "43"
    ],
    [
      "Allied & AYUSH institutions",
      "7"
    ],
    [
      "States & UTs covered",
      "27"
    ],
    [
      "Oldest institutions",
      "1835"
    ]
  ],
  "tables": [
    {
      "id": "medical-ranked",
      "heading": "The ranked 50",
      "note": "Fifty institutions in the order of the published NIRF 2025 medical ranking; the Key figure is each institution's NIRF score.",
      "numbered": true,
      "items": MED_RANKED,
      "offset": 0
    },
    {
      "id": "medical-more",
      "heading": "43 more MBBS colleges, by state",
      "note": "Grouped by state; within each state, national institutes and government colleges come before private colleges. Listed without rank numbers — no published order covers them. Where an annual MBBS intake has been verified, it is the Key figure.",
      "numbered": false,
      "items": MED_MORE,
      "offset": 50
    },
    {
      "id": "medical-allied",
      "heading": "Allied and AYUSH institutions in the same national listings",
      "note": "These institutions do not grant the MBBS. They sit in the same national listings as the colleges above and are shown separately so that no reader mistakes them for MBBS colleges.",
      "numbered": false,
      "items": MED_ALLIED,
      "offset": 93
    }
  ]
},
  {
  "id": "global-top-100-international-schools",
  "slug": "education/schools/global/top-100-international-schools",
  "kind": "schools",
  "noun": "school",
  "criteria": SCHOOL_CRITERIA,
  "title": "Top 100 International Schools Worldwide (2026)",
  "metaDesc": "The world's top 100 international schools — the top 30 ranked on published IB and A-level outcomes, 70 more in two evidenced tiers — with reader ratings on every school.",
  "h1": "Top 100 International Schools Worldwide",
  "eyebrow": "Education · Schools Worldwide",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/schools/",
      "Schools"
    ]
  ],
  "crumbCurrent": "International Schools Worldwide",
  "lead": "One hundred international schools, ranked as far as the published evidence honestly goes. The top 30 are ordered individually on published examination outcomes — IB Diploma averages and A-level results — cross-checked against inspection standing and university destinations. Schools 31–100 sit in two further tiers: Tier 2, where a published cohort figure exists, and Tier 3, where placement rests on accreditation and standing alone. Schools in Asia's own list are not duplicated here. Every school carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The top 30 is ordered on the headline published outcome — usually an IB Diploma average, with the year and, where published, the cohort size printed beside it. The world IB average was 30.58 in 2025 and 30.88 in 2026; the top-30 cut falls at 36.2, and every figure is the school's most recent published cohort.",
    "One top-30 place is a composite slot on a different measure: Brighton College (No. 12) offers no IB, and its place rests on published A-level outcomes (85% A*–A in 2025). Its row is labelled British (A-level) — it is not an IB school, and its overseas campuses are different schools with their own, weaker published results.",
    "Tier 2 (31–66) holds schools that publish a cohort outcome figure, ordered by region. Tier 3 (67–100) holds schools where no cohort average could be found in the school's own publications or the compilations searched: their places rest on accreditation, IB authorisation, longevity and destinations, and their Key figure cells are blank rather than estimated.",
    "This list does not duplicate the Asia list: the evidenced leaders of Singapore, Hong Kong, Bangkok and the other Asian hubs are ranked there, and appear here only where this list's own scope requires it. Europe carries 66 of the 100 places because that is where published IB and A-level cohort averages exist at scale — a publication pattern, not a quality verdict on the Americas or Africa, whose strongest schools lead their Tier 2 regions.",
    "Eighty-eight of the previous list's schools leave it — most were directory entries with no published senior outcomes at all. Use the view buttons above the tables to re-sort by readers' academics, campus, sports or value-for-money ratings."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "All 100",
      "mode": "default",
      "note": "Showing the list in its standard order — schools grouped country by country."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "sports",
      "label": "Best for Sports",
      "mode": "sort",
      "key": "sports",
      "note": "Re-sorted by readers' Sports ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Re-sorted by readers' Value for Money ratings, highest first."
    }
  ],
  "shortlistTitle": "Shortlisting an international school from this list",
  "shortlist": [
    "Confirm the curriculum your child will actually follow — IB, Cambridge, a national curriculum or a blend — and whether the leaving certificate is recognised by the universities you have in mind.",
    "Ask which accreditations the school holds and when it was last inspected; membership of a directory is not an inspection.",
    "Get the full fee schedule in writing, including registration, capital or debenture charges, transport and meals — international-school fees vary enormously between cities.",
    "Check the school's language support: a child joining mid-year may need EAL or local-language help that not every school staffs equally.",
    "If you may move again, favour curricula that transfer cleanly — the same programme continuing in your next city matters more than a famous name."
  ],
  "faqs": [
    {
      "q": "Does this list cover every international school?",
      "a": "No. It is a directory-style sample of 100 schools across 15 countries, chosen to give breadth across regions. Thousands of international schools exist worldwide, and many excellent schools are not here."
    },
    {
      "q": "Does a listing confirm that a school offers boarding?",
      "a": "No. Most schools in this list are day schools. Where a school is known to board, that is a question to confirm directly with the school — boarding places, ages and houses change by year."
    },
    {
      "q": "Are fees comparable across countries?",
      "a": "Not directly. Fees are set in local currency and reflect local costs, facilities and demand; a school that looks mid-priced in one city may be at the top of another city's range. Always compare the full written fee schedule, not a headline figure."
    },
    {
      "q": "Does an international curriculum mean the school offers the IB?",
      "a": "No. International schools follow different programmes — the IB, Cambridge, American, British and national curricula among them. Check the exact programme and leaving certificate with the school before you apply."
    },
    {
      "q": "Can this guide guarantee a transfer place?",
      "a": "No. Places depend on each school's own admissions and waiting lists. Inclusion here is not an offer, an endorsement or a guarantee of a seat."
    }
  ],
  "note": "School details change — curricula, accreditations and fees are revised regularly. Always confirm a school's current status and admissions position with the school office before applying.",
  "related": [
    {
      "href": "/education/schools/asia/top-100-international-schools/",
      "tag": "Schools",
      "name": "Top 100 International Schools in Asia",
      "meta": "The Asia list, country by country"
    },
    {
      "href": "/education/schools/global/top-100-boarding-schools/",
      "tag": "Schools",
      "name": "Top 100 Boarding Schools Worldwide",
      "meta": "100 boarding schools in seven countries"
    },
    {
      "href": "/education/schools/global/top-100-private-schools/",
      "tag": "Schools",
      "name": "Top 100 Private Schools Worldwide",
      "meta": "100 schools in three countries"
    },
    {
      "href": "/education/schools/",
      "tag": "Hub",
      "name": "Schools Hub",
      "meta": "Every VisitBest schools guide"
    }
  ],
  "basis": "The top 30 are ranked on published examination outcomes (IB Diploma and A-level averages), inspection and accreditation standing, and university destinations. Schools 31–100 are grouped in two further tiers on the same evidence, ordered by region within each tier.",
  "facts": [
    "The International School of Geneva's La Grande Boissière campus (Tier 2) is the original Ecolint, founded in 1924 — the world's oldest international school in continuous operation.",
    "United Nations International School in New York (Tier 2) was one of the pilot schools of the IB itself, founded by UN parents in 1947.",
    "The top 30's highest IB average, 42.9, comes from North London Collegiate School; the largest cohort at that level is Sevenoaks' 245 candidates at 39.4.",
    "Letovo School in Moscow, whose published IB average is higher than any school here, is deliberately not in this list: it is a selective national school, and this list is for international schools and the IB schools named in its basis."
  ],
  "numbers": [
    [
      "Schools listed",
      "100"
    ],
    [
      "Countries",
      "33"
    ],
    [
      "In the ranked top 30",
      "30"
    ],
    [
      "Tier 2 schools",
      "36"
    ],
    [
      "Tier 3 schools",
      "34"
    ],
    [
      "Highest IB average",
      "42.9 (2025)"
    ]
  ],
  "tables": [
    {
      "id": "gintl-top30",
      "heading": "The top 30",
      "note": "Ranked on published examination outcomes; the year and, where published, the cohort size are printed with each figure. The world IB average was 30.58 in 2025 and 30.88 in 2026.",
      "numbered": true,
      "items": GINTL_TOP30,
      "offset": 0
    },
    {
      "id": "gintl-t2-europe",
      "heading": "Tier 2 — Europe",
      "note": "Tier 2 schools publish a cohort outcome figure. Within a tier, schools are ordered by region and then roughly by figure strength; the tier, not the position inside it, is the claim.",
      "numbered": false,
      "items": GINTL_T2_EUROPE,
      "offset": 30
    },
    {
      "id": "gintl-t2-mea",
      "heading": "Tier 2 — Middle East & Africa",
      "note": "Tier 2 schools publish a cohort outcome figure.",
      "numbered": false,
      "items": GINTL_T2_MEA,
      "offset": 61
    },
    {
      "id": "gintl-t2-americas",
      "heading": "Tier 2 — Americas",
      "note": "Tier 2 schools publish a cohort outcome figure.",
      "numbered": false,
      "items": GINTL_T2_AMERICAS,
      "offset": 63
    },
    {
      "id": "gintl-t3-europe",
      "heading": "Tier 3 — Europe",
      "note": "Tier 3 schools publish no cohort average in the sources searched; their places rest on accreditation, IB authorisation, longevity and destinations. The Key figure cell is blank by design.",
      "numbered": false,
      "items": GINTL_T3_EUROPE,
      "offset": 66
    },
    {
      "id": "gintl-t3-americas",
      "heading": "Tier 3 — Americas",
      "note": "Tier 3 schools publish no cohort average in the sources searched; their places rest on accreditation, authorisation, longevity and destinations.",
      "numbered": false,
      "items": GINTL_T3_AMERICAS,
      "offset": 73
    },
    {
      "id": "gintl-t3-mea",
      "heading": "Tier 3 — Middle East & Africa",
      "note": "Tier 3 schools publish no cohort average in the sources searched; their places rest on accreditation, authorisation, longevity and destinations.",
      "numbered": false,
      "items": GINTL_T3_MEA,
      "offset": 86
    },
    {
      "id": "gintl-t3-oceania",
      "heading": "Tier 3 — Oceania",
      "note": "Tier 3 schools publish no cohort average in the sources searched; their places rest on accreditation, authorisation, longevity and destinations.",
      "numbered": false,
      "items": GINTL_T3_OCEANIA,
      "offset": 96
    }
  ]
},
  {
  "id": "global-top-99-boarding-schools",
  "slug": "education/schools/global/top-100-boarding-schools",
  "kind": "schools",
  "noun": "school",
  "criteria": SCHOOL_CRITERIA,
  "title": "Top 100 Boarding Schools Worldwide (2026)",
  "metaDesc": "The world's top 100 boarding schools — the top 50 ranked on published results, university destinations and boarding strength, 50 more tiered by country — with reader ratings on every school.",
  "h1": "Top 100 Boarding Schools Worldwide",
  "eyebrow": "Education · Boarding Schools Worldwide",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/schools/",
      "Schools"
    ]
  ],
  "crumbCurrent": "Boarding Schools Worldwide",
  "lead": "One hundred boarding schools across seven countries. The top 50 are ranked individually on a composite of published examination results, university destinations and the strength of each school's boarding provision; schools 51–100 are grouped by country in a second tier on the same evidence. Every school carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money — recommend a school, rate it, and leave a comment for the families who come after you.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The top 50 is a composite, not a results sort. Brighton College leads on the strongest published A-level figure in the list (86.4% A*/A in 2024); Eton College is second — its own results (78.2% A*/A in 2025) are lower, but no school matches its destinations record or its standing as England's largest all-boarding school. Schools in the United States publish no league tables, so their places rest on published university-matriculation records and standing, marked ◆ in the Key figure column.",
    "Schools 51–100 are not individually ordered. Within each country group they sit in two sub-tiers: Tier B1 for established senior boarding schools, and Tier B2 for sixth-form and tutorial colleges, specialist schools and small-cohort schools. The sub-tier — printed in each row's Key figure cell — is the claim; the position inside a sub-tier is not.",
    "Eighteen schools enter this list, Eton College among them, and seventeen leave it: ten prep schools with no senior school (so no examination results or destinations can ever exist for them on this basis), an early-college institution and a one-semester programme that are not boarding schools, and five small colleges that publish no senior outcomes.",
    "Use the view buttons above the tables to re-sort by readers' academics, campus, sports or value-for-money ratings."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "All 99",
      "mode": "default",
      "note": "Showing the list in its standard order — England first, then seven more countries."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "sports",
      "label": "Best for Sports",
      "mode": "sort",
      "key": "sports",
      "note": "Re-sorted by readers' Sports ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Re-sorted by readers' Value for Money ratings, highest first."
    }
  ],
  "shortlistTitle": "Shortlisting a boarding school from this list",
  "shortlist": [
    "Ask what boarding actually looks like at weekends: how many boarders stay in, what activities run, and whether the school empties out on Saturdays.",
    "Check the boarding ages and house structure — a school may board from 7 or only from 13, and younger boarders need a very different setup.",
    "For overseas schools, confirm the guardianship rules early; many countries require a locally based guardian for international boarders.",
    "Get boarding fees in writing, including exeats, guardianship, transport and activity charges — the extras add up across a year.",
    "Visit on an ordinary weekday evening if you can; boarding houses at 7 pm tell you more than any open-day presentation."
  ],
  "faqs": [
    {
      "q": "Is this a global quality ranking?",
      "a": "No. The order follows the underlying school records — England first, then seven more countries — and no quality ranking is claimed. Use the view buttons to re-sort the list by reader ratings for academics, campus, sports or value for money."
    },
    {
      "q": "Does a listing verify a school's boarding safety?",
      "a": "No. Inclusion here is not an inspection or an endorsement. Every country regulates boarding differently; check the school's current inspection reports and safeguarding arrangements directly."
    },
    {
      "q": "Is boarding available at every age?",
      "a": "No. Boarding ages vary widely — some schools board from age 7 or 8, others only from 13 or 16, and one entry in this list is an early-college programme rather than a school-age boarding school. Each school's recorded age range is shown in its Rate & comment panel where available."
    },
    {
      "q": "Are boarding fees included in this guide?",
      "a": "No. Boarding fees change yearly and differ sharply between countries and school types. The school publishes the binding figures; get them in writing before you commit."
    },
    {
      "q": "Is a guardian always required?",
      "a": "For international boarders, usually yes in some form — many schools and visa systems require a locally based guardian or an accredited guardianship organisation. Confirm the exact requirement with the school before accepting a place."
    }
  ],
  "note": "Boarding arrangements, ages and fees change — always confirm a school's current boarding provision and admissions position with the school office before applying.",
  "related": [
    {
      "href": "/education/schools/global/top-100-international-schools/",
      "tag": "Schools",
      "name": "Top 100 International Schools Worldwide",
      "meta": "100 schools in 15 countries"
    },
    {
      "href": "/education/schools/global/top-100-private-schools/",
      "tag": "Schools",
      "name": "Top 100 Private Schools Worldwide",
      "meta": "100 schools in three countries"
    },
    {
      "href": "/education/schools/uk/top-100-grammar-schools/",
      "tag": "Schools",
      "name": "Top 100 Grammar Schools in England",
      "meta": "Selective state schools in England"
    },
    {
      "href": "/education/schools/",
      "tag": "Hub",
      "name": "Schools Hub",
      "meta": "Every VisitBest schools guide"
    }
  ],
  "basis": "The top 50 are ranked on published examination results, university destinations and the strength of each school's boarding provision. Schools 51–100 are grouped by country in a second tier on the same evidence.",
  "facts": [
    "Eton College (No. 2) is the largest boarding school in England: 1,341 boys, every one a boarder, at a pupil–teacher ratio of about 8:1.",
    "St. Paul's School in New Hampshire (No. 12) is the only school in the top 50 where every pupil boards — 538 pupils, all resident, on a 2,000-acre campus.",
    "Institut Le Rosey (No. 23) moves campus with the seasons — Rolle on Lake Geneva for autumn and spring, Gstaad for the winter term — and no nationality may exceed 10% of its 450 pupils.",
    "Millbrook School (No. 50) runs its own zoo, Trevor Zoo — one of the very few United States schools to do so."
  ],
  "numbers": [
    [
      "Schools listed",
      "100"
    ],
    [
      "Countries",
      "7"
    ],
    [
      "In the ranked top 50",
      "50"
    ],
    [
      "New entrants",
      "18"
    ],
    [
      "Schools leaving the list",
      "17"
    ],
    [
      "Largest school",
      "Eton College — 1,341 pupils"
    ]
  ],
  "tables": [
    {
      "id": "boarding-top50",
      "heading": "The top 50",
      "note": "Ranked on the composite of published examination results, university destinations and boarding strength. ◆ in the Key figure column marks a placing that rests on destinations and standing, because the school publishes no comparable results figure.",
      "numbered": true,
      "items": BOARDING_TOP50,
      "offset": 0
    },
    {
      "id": "boarding-uk-b1",
      "heading": "United Kingdom — established boarding schools",
      "note": "Tier B1: established senior boarding schools with substantial boarding cohorts and national standing. Schools within a tier are not individually ranked.",
      "numbered": false,
      "items": BOARDING_UK_B1,
      "offset": 50
    },
    {
      "id": "boarding-uk-b2",
      "heading": "United Kingdom — sixth-form, tutorial and specialist schools",
      "note": "Tier B2: sixth-form and tutorial colleges, specialist schools and small-cohort schools, whose boarding or results evidence is narrower.",
      "numbered": false,
      "items": BOARDING_UK_B2,
      "offset": 54
    },
    {
      "id": "boarding-us-b1",
      "heading": "United States — established boarding schools",
      "note": "Tier B1: established senior boarding schools with substantial boarding cohorts and national standing.",
      "numbered": false,
      "items": BOARDING_US_B1,
      "offset": 62
    },
    {
      "id": "boarding-us-b2",
      "heading": "United States — specialist and smaller-cohort schools",
      "note": "Tier B2: specialist schools (arts, military, choir and faith schools) and small-cohort schools.",
      "numbered": false,
      "items": BOARDING_US_B2,
      "offset": 76
    },
    {
      "id": "boarding-ca-b1",
      "heading": "Canada — established boarding schools",
      "note": "Tier B1: established senior boarding schools with substantial boarding cohorts and national standing.",
      "numbered": false,
      "items": BOARDING_CA_B1,
      "offset": 93
    },
    {
      "id": "boarding-other-b2",
      "heading": "Japan, Malaysia and Chile — small-cohort boarding",
      "note": "Tier B2: small boarding provisions attached to day international schools, and one small experiential boarding programme.",
      "numbered": false,
      "items": BOARDING_OTHER_B2,
      "offset": 96
    }
  ]
},
  {
  "id": "global-top-100-private-schools",
  "slug": "education/schools/global/top-100-private-schools",
  "kind": "schools",
  "noun": "school",
  "criteria": SCHOOL_CRITERIA,
  "title": "Top 100 Private Schools Worldwide (2026)",
  "metaDesc": "The top 100 private schools in the UK, Canada and Australia — each country block ordered on its own published results and report-card scores — with reader ratings on every school.",
  "h1": "Top 100 Private Schools Worldwide",
  "eyebrow": "Education · Private Schools Worldwide",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/schools/",
      "Schools"
    ]
  ],
  "crumbCurrent": "Private Schools Worldwide",
  "lead": "One hundred private schools in three country blocks — the United Kingdom (35), Canada (35) and Australia (30). The blocks are not ranked against each other, because the three systems publish incompatible measures: A-level and GCSE percentages in the UK, provincial report-card scores in Canada, and state senior results in Australia. Within each block, schools stand in the order of their own country's published figures. Every school carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The UK block is a full rebuild. The previous block was an alphabetical directory sample — none of its 35 schools places in the evidenced top 35 — so all 35 are new, ordered on a published composite of 2025 results (A-level % A*/A first, GCSE % 9–7 second), with both figures printed for every school. Two famous names miss out on the evidence and are not placed on reputation: Harrow School (composite 66th) is the block's first boarding reserve, and Abingdon School, the strongest of the old block, is first reserve overall.",
    "Canada's block keeps its good selection — only three elementary-only schools leave, and Upper Canada College, Havergal College and St George's School, Vancouver enter. Ten schools carry a published provincial report-card score and lead the block in that order; scores are printed with their edition, because the provinces publish in different years (BC 2020, Alberta 2025, Ontario 2025, Quebec 2026). The other 25 sit in a stated unscored tier: Ontario's famous independents are unscored because they sit outside the provincial testing the score is built from, and several provinces publish no report card at all. An unscored school is not a weak school — the reason is printed in every row.",
    "Australia's block is rebuilt as three state sub-blocks — New South Wales (9, on the 2025 HSC success rate), Victoria (13, on the share of VCE study scores at 40+, with the median) and Queensland (8, on the median ATAR each school published). Figures are never compared across states. Scotch College, Melbourne — the name readers will look for — is the VIC block's named near-miss: its verified 2025 figures (19.0% at 40+, median 34) fall below every school in the sub-block, so it is not placed.",
    "Government selective schools are excluded from the Australia block by the list's premise — this is a private-schools list — however strong their published figures."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "All 100",
      "mode": "default",
      "note": "Showing the list in its standard order — the UK block, then Canada, then Australia."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "sports",
      "label": "Best for Sports",
      "mode": "sort",
      "key": "sports",
      "note": "Re-sorted by readers' Sports ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Re-sorted by readers' Value for Money ratings, highest first."
    },
    {
      "id": "boarding",
      "label": "Boarding Only",
      "mode": "boarding",
      "note": "Showing only the schools in this list that offer boarding. Most schools here are day schools."
    }
  ],
  "shortlistTitle": "Shortlisting a private school from this list",
  "shortlist": [
    "Look past the label: a small faith school and a large historic foundation are both 'private' — compare class sizes, curriculum and outcomes, not the category.",
    "Ask for the full cost in writing — tuition, meals, transport, trips, devices and exam fees — and how often fees have risen in recent years.",
    "Check the school's inspection or accreditation status in its own country; private does not mean unregulated, but the regulator differs by country.",
    "Confirm whether boarding is actually offered if you need it — most schools in this list are day-only.",
    "Visit during a normal school day and ask what happens when a child falls behind; support systems differ more than brochures admit."
  ],
  "faqs": [
    {
      "q": "Why only three countries?",
      "a": "This list draws on school records for the United Kingdom, Canada and Australia, where comparable independent-school listings exist. It is a three-country directory sample, not a survey of every private school in the world."
    },
    {
      "q": "Are the first entries better schools?",
      "a": "No. The order is by country block — UK, then Canada, then Australia — following the underlying records. It is not a ranking; use the reader ratings to compare schools on the criteria that matter to you."
    },
    {
      "q": "Does private mean boarding?",
      "a": "No. Most schools in this list are day schools. The view buttons above the table can show only the schools here that offer boarding — 13 of the 100."
    },
    {
      "q": "Does a listing equal government approval?",
      "a": "No. Inclusion is not an endorsement or an approval. Independent schools are registered or accredited under their own country's rules; check the school's current status with the relevant authority."
    },
    {
      "q": "Can fees be inferred from a country?",
      "a": "No. Fees vary enormously within each country — by city, school size and facilities. Treat any figure as provisional until the school gives you its full fee schedule in writing."
    }
  ],
  "note": "School details change — fees, boarding provision and accreditations are revised regularly. Always confirm a school's current status and admissions position with the school office before applying.",
  "related": [
    {
      "href": "/education/schools/global/top-100-boarding-schools/",
      "tag": "Schools",
      "name": "Top 100 Boarding Schools Worldwide",
      "meta": "100 boarding schools in seven countries"
    },
    {
      "href": "/education/schools/canada/top-100-private-schools/",
      "tag": "Schools",
      "name": "Top 100 Private Schools in Canada",
      "meta": "The Canada list in full"
    },
    {
      "href": "/education/schools/global/top-100-international-schools/",
      "tag": "Schools",
      "name": "Top 100 International Schools Worldwide",
      "meta": "100 schools in 15 countries"
    },
    {
      "href": "/education/schools/",
      "tag": "Hub",
      "name": "Schools Hub",
      "meta": "Every VisitBest schools guide"
    }
  ],
  "basis": "Grouped by country, because each country's schools are measured differently. Within each country, schools are ordered by their published examination results and national report-card scores, strongest first.",
  "facts": [
    "St Paul's School and St Paul's Girls' School, both in London, take the UK block's first two places on the published 2025 composite.",
    "Cardiff Sixth Form College posts the highest A-level A*/A rate in the UK table — 94.1% — but prints no GCSE figure, because it takes pupils only for the sixth form.",
    "Crofton House School of Vancouver holds Canada's only perfect 10.0 report-card score in the block; the youngest scored school, Aberdeen Hall, was founded in 2004.",
    "Ballarat Clarendon College — a regional Victorian school with open entry and no entrance tests — posts Victoria's strongest VCE figures of 2025."
  ],
  "numbers": [
    [
      "Schools listed",
      "100"
    ],
    [
      "Country blocks",
      "3"
    ],
    [
      "UK schools",
      "35"
    ],
    [
      "Canada schools",
      "35"
    ],
    [
      "Australia schools",
      "30"
    ],
    [
      "New entrants",
      "63"
    ]
  ],
  "tables": [
    {
      "id": "gpriv-uk",
      "heading": "United Kingdom",
      "note": "Ordered on the published composite of 2025 results — A-level % A*/A first, GCSE % 9–7 second. The Key figure is the A-level rate; the GCSE rate is in each school's panel line. Sevenoaks is an IB school, so its figure is its IB average.",
      "numbered": true,
      "items": GPRIV_UK,
      "offset": 0
    },
    {
      "id": "gpriv-ca",
      "heading": "Canada",
      "note": "The first ten schools carry a published provincial report-card score, printed with its edition (the provinces publish in different years). The remaining 25 are in a stated unscored tier — the reason is printed in each row, and an unscored school is not a weak school.",
      "numbered": true,
      "items": GPRIV_CA,
      "offset": 35
    },
    {
      "id": "gpriv-au",
      "heading": "Australia",
      "note": "New South Wales schools first (2025 HSC success rate), then Victoria (share of VCE study scores at 40+, with the median study score), then Queensland (the median ATAR the school published). Figures are never compared across states.",
      "numbered": true,
      "items": GPRIV_AU,
      "offset": 70
    }
  ]
},
  {
  "id": "asia-top-100-international-schools",
  "slug": "education/schools/asia/top-100-international-schools",
  "kind": "schools",
  "noun": "school",
  "criteria": SCHOOL_CRITERIA,
  "title": "Top 100 International Schools in Asia (2026)",
  "metaDesc": "Asia's top 100 international schools — the top 40 ranked on published IB averages, 60 more in three evidence tiers — with reader ratings on every school.",
  "h1": "Top 100 International Schools in Asia",
  "eyebrow": "Education · Schools in Asia",
  "crumbs": [
    [
      "/",
      "Home"
    ],
    [
      "/education/",
      "Education"
    ],
    [
      "/education/schools/",
      "Schools"
    ]
  ],
  "crumbCurrent": "International Schools in Asia",
  "lead": "One hundred international schools across Asia, ranked on published examination outcomes. The top 40 are ordered strictly on the most recent published IB Diploma average — or, for the A-level and AP schools among them, the published outcome printed in the row. Schools 41–100 are grouped in three tiers on the same evidence, because a single honest order does not exist for them. Every school carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money.",
  "organisedTitle": "How this list is ranked",
  "organised": [
    "The top 40 is a strict order on published outcomes, and every row prints its year — most schools are ranked on their most recent published cohort, so the order mixes the 2024, 2025 and 2026 cycles where that is what schools have published. Cohort size is printed wherever it is known: a 42.7 average on 31 pupils (K. International School Tokyo, No. 1) and a 36.3 average on 605 candidates (UWCSEA, No. 37) are both real, and they are not the same kind of evidence.",
    "Three top-40 places are composite slots on non-IB measures, marked ◆: Shenzhen College of International Education on its Oxford and Cambridge offers, Singapore American School on its AP mean, and Dubai College and Harrow Hong Kong on A-level A*–A rates. No IB average exists for those schools, and none has been estimated.",
    "Tier A holds schools with a published IB average of 35.0 or more, or an evidenced A-level rate; Tier B, a published figure a step below that line, or an older one — Seoul Foreign School's 36.0 is from 2022, and it is tiered on the age of its evidence, not the number. Tier C holds four schools whose published averages the ranking deliberately does not rank on (cohorts as small as 11, or a brand already ranked through another campus) and six schools that publish no cohort average at all, placed on accreditation and destinations. Within each tier the order is approximate; the tier is the claim.",
    "One school changes its name in this rebuild: the Beijing Dulwich campus is listed under its actual name, Dulwich College Beijing. Eighty-nine of the previous list's schools leave it — most were directory entries with no published senior outcomes of any kind, including several primary-only schools that cannot produce a senior result at all.",
    "Use the view buttons above the tables to re-sort by readers' academics, campus, sports or value-for-money ratings."
  ],
  "lenses": [
    {
      "id": "all",
      "label": "All 100",
      "mode": "default",
      "note": "Showing the list in its standard order — schools grouped country by country across Asia."
    },
    {
      "id": "academics",
      "label": "Best for Academics",
      "mode": "sort",
      "key": "academics",
      "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
    },
    {
      "id": "campus",
      "label": "Best Campus",
      "mode": "sort",
      "key": "campus",
      "note": "Re-sorted by readers' Campus ratings, highest first."
    },
    {
      "id": "sports",
      "label": "Best for Sports",
      "mode": "sort",
      "key": "sports",
      "note": "Re-sorted by readers' Sports ratings, highest first."
    },
    {
      "id": "value",
      "label": "Best Value",
      "mode": "sort",
      "key": "value",
      "note": "Re-sorted by readers' Value for Money ratings, highest first."
    }
  ],
  "shortlistTitle": "Shortlisting an international school in Asia",
  "shortlist": [
    "Check your child's eligibility first: several Asian cities restrict international-school places by passport or parent work-pass status, and rules change.",
    "Confirm the curriculum and leaving certificate — IB, Cambridge, American and national-plus programmes all appear here, and they lead to different university pathways.",
    "Ask about waiting lists by year group, not just overall; popular year groups in hub cities can be full years ahead.",
    "Get the full fee schedule in writing, including application, assessment, capital and transport charges — headline tuition is rarely the whole cost.",
    "If your posting may move you on, favour programmes that continue in other Asian hubs so your child is not changing curriculum mid-course."
  ],
  "faqs": [
    {
      "q": "Are all Asian countries represented?",
      "a": "No. The list covers seven countries and territories where international schools cluster — China, Indonesia, Japan, Malaysia, Singapore, Thailand and the United Arab Emirates. Many Asian countries have international schools that are not in this sample."
    },
    {
      "q": "Are all entries IB schools?",
      "a": "No. Schools here follow a mix of programmes — IB, Cambridge, American, British, French and national-plus curricula. The programme matters for university entry, so confirm it with each school."
    },
    {
      "q": "Does 'International' in the name prove expatriate eligibility?",
      "a": "No. Eligibility is set by local regulation and the school's own licence, not by its name. Some schools in this list mainly serve local families; check your child's eligibility directly with the school and the local authority."
    },
    {
      "q": "Are the numbers performance ranks?",
      "a": "No. The numbers are list positions in a country-by-country directory order, not performance ranks. Use the reader ratings above the table to compare schools on academics, campus, sports or value for money."
    },
    {
      "q": "Does the list confirm every subject is offered?",
      "a": "No. Subject availability changes by year group and cohort size, especially at diploma level. Ask the school which subjects actually ran last year, not just which are printed in the prospectus."
    }
  ],
  "note": "Eligibility rules, curricula and fees change — always confirm a school's current status and admissions position with the school office before applying.",
  "related": [
    {
      "href": "/education/schools/global/top-100-international-schools/",
      "tag": "Schools",
      "name": "Top 100 International Schools Worldwide",
      "meta": "100 schools in 15 countries"
    },
    {
      "href": "/education/schools/global/top-100-boarding-schools/",
      "tag": "Schools",
      "name": "Top 100 Boarding Schools Worldwide",
      "meta": "100 boarding schools in seven countries"
    },
    {
      "href": "/education/schools/australia/top-100-secondary-schools/",
      "tag": "Schools",
      "name": "Top 100 Secondary Schools in Australia",
      "meta": "Three states, 100 schools"
    },
    {
      "href": "/education/schools/",
      "tag": "Hub",
      "name": "Schools Hub",
      "meta": "Every VisitBest schools guide"
    }
  ],
  "basis": "The top 40 are ranked on the most recent published IB Diploma average (or, for A-level and AP schools, the published outcome stated in the row). Schools 41–100 are grouped in three tiers on the same evidence — Tier A (a published IB average of 35.0 or more, or an evidenced A-level rate), Tier B (a published figure a step below, or an older one) and Tier C (a small-cohort figure the ranking does not rank on, or no published average at all).",
  "facts": [
    "K. International School Tokyo heads the list at 42.7 — but on a cohort of just 31 pupils, the smallest in the top 10; the largest top-40 cohort is UWCSEA's 605 candidates at 36.3.",
    "Singapore contributes 18 of the 100 schools, China 16 and Hong Kong 14 — the three deepest benches in Asian international education.",
    "Hong Kong International School, one of the city's flagship schools, publishes no cohort average at all; it sits in Tier C on accreditation and destinations alone.",
    "Four Tier C schools publish IB averages higher than many ranked schools — they are held there because their cohorts are too small to rank on, or because their brand is already ranked through another campus."
  ],
  "numbers": [
    [
      "Schools listed",
      "100"
    ],
    [
      "Countries & territories",
      "13"
    ],
    [
      "In the ranked top 40",
      "40"
    ],
    [
      "Tier A schools",
      "30"
    ],
    [
      "Tier B schools",
      "20"
    ],
    [
      "Tier C schools",
      "10"
    ]
  ],
  "tables": [
    {
      "id": "asia-top40",
      "heading": "The top 40",
      "note": "Ranked strictly on the most recent published IB average (or the published outcome printed in the row for A-level and AP schools, marked ◆). The year and cohort size travel with the figure.",
      "numbered": true,
      "items": ASIA_TOP40,
      "offset": 0
    },
    {
      "id": "asia-tier-a",
      "heading": "Tier A — strong published outcomes",
      "note": "Schools 41–70 in the full list. A published IB average of 35.0 or more, or an evidenced A-level rate. Within the tier the order is approximate; the tier is the claim.",
      "numbered": false,
      "items": ASIA_TIER_A,
      "offset": 40
    },
    {
      "id": "asia-tier-b",
      "heading": "Tier B — published outcomes, a step below",
      "note": "Schools 71–90 in the full list. A published figure a step below Tier A, or an older one. Within the tier the order is approximate; the tier is the claim.",
      "numbered": false,
      "items": ASIA_TIER_B,
      "offset": 70
    },
    {
      "id": "asia-tier-c",
      "heading": "Tier C — small cohorts and accreditation-only placements",
      "note": "Schools 91–100 in the full list. Four publish averages the ranking deliberately does not rank on (small cohorts, or a brand already ranked through another campus); six publish no cohort average and are placed on accreditation and destinations. No Key figure is printed for this tier.",
      "numbered": false,
      "items": ASIA_TIER_C,
      "offset": 90
    }
  ]
},
  {
    "id": "australia-top-100-secondary-schools",
    "slug": "education/schools/australia/top-100-secondary-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Secondary Schools in Australia (2026)",
    "metaDesc": "Australia's top 100 secondary schools, grouped by state and ordered within each state by published senior results — NSW HSC, VCE, ATAR — plus reader ratings.",
    "h1": "Top 100 Secondary Schools in Australia",
    "eyebrow": "Education · Schools in Australia",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "Secondary Schools in Australia",
    "lead": "One hundred secondary schools across all six states and both mainland territories — no longer a three-state sample. Each state block is ordered by that state's own published senior results: the HSC success rate in New South Wales, the share of top-band study scores in Victoria, published median ATARs in Queensland and South Australia, and the curriculum authority's top-band course listings in Western Australia. The blocks are kept separate because the certificates are different examinations — there is no honest way to merge them into one national order. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Australian senior results are not comparable across states — the HSC, the VCE, the QCE and the WACE are different instruments with different scales — so this list keeps eight state and territory blocks and orders the schools inside each one by the measure that state actually publishes. New South Wales is ordered by the HSC success rate built from the published distinguished-achievers records (the state forbids an official league table; this is a published-results order, not an official one). Victoria is ordered by the share of VCE study scores at 40 or above in the published state workbook. Queensland and South Australia are ordered by the median ATAR each school publishes for its own cohort, and Western Australia by the state curriculum authority's listings of courses with top-band students.",
      "Coverage is rebalanced to the whole country, roughly by school-age population: 31 schools in New South Wales, 25 in Victoria, 20 in Queensland, 10 in Western Australia, 7 in South Australia, 3 in the ACT and 2 each in Tasmania and the Northern Territory. Two structural facts explain most of the table: New South Wales runs a large selective-schools system, and its fully selective schools fill the top of the NSW block; and in Queensland, where the state stopped publishing school-by-school ATAR tables in 2021, schools that publish no median ATAR are placed by standing after those that do, and the table says so on their rows."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list grouped by state, ordered within each state by published senior results."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Grouped by state, because each Australian state sets and reports its own senior examinations. Within each state, schools are ordered by their published senior-school results.",
    "facts": ["James Ruse Agricultural High School, a public agricultural school in Carlingford, spent years as New South Wales' top HSC school; in 2025 it recorded 705 top-band results from just 158 Year 12 students.","North Sydney Boys edged James Ruse in 2025 on success rate, 71.6% to 70.4% — the two selective schools sit clear of the rest of the state.","Victoria's strongest VCE cohort of 2025 was not in Melbourne: Ballarat Clarendon College, an open-entry school with no entrance tests, put 35.0% of its study scores at 40 or above.","Perth Modern's 83 students at an ATAR of 99 or above in 2025 is the most ever recorded by a single Western Australian school.","There is no official Australian school league table: each state sets and reports its own senior certificate, which is why this list is grouped by state rather than merged into one national order."],
    "numbers": [["Schools ranked","100"],["States and territories","8"],["Selective schools in the NSW block","14"],["Highest HSC success rate","71.6%"],["Highest VCE 40+ share","35.0%"],["Schools with a published senior figure","86"]],
    "tables": [
      {
        "id": "australia-nsw",
        "heading": "New South Wales — 31 schools",
        "note": "Ordered by the 2025 HSC success rate: Band 6 and E4 results as a share of all exam entries, built from the published distinguished-achievers records. The state does not publish an official league table; this is a published-results order, not an official one.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(0, 31),
        "offset": 0
      },
      {
        "id": "australia-vic",
        "heading": "Victoria — 25 schools",
        "note": "Ordered by the share of 2025 VCE study scores at 40 or above, from the published state results workbook; each school's median study score is printed on its row. Two new schools whose 2025 figures came only from accelerated junior students, with no Year 12 cohort, are not ranked here.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(31, 56),
        "offset": 31
      },
      {
        "id": "australia-qld",
        "heading": "Queensland — 20 schools",
        "note": "Ordered by the median ATAR each school publishes for its 2025 cohort. Queensland stopped publishing school-by-school ATAR tables in 2021, so schools that publish no median are placed by standing after those that do — their rows say so.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(56, 76),
        "offset": 56
      },
      {
        "id": "australia-wa",
        "heading": "Western Australia — 10 schools",
        "note": "Ordered by the number of ATAR courses (of 49) in which each school's students placed in the state's top band in 2025, from the state curriculum authority's published listings.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(76, 86),
        "offset": 76
      },
      {
        "id": "australia-sa",
        "heading": "South Australia — 7 schools",
        "note": "Ordered by the median ATAR each school publishes for its 2025 SACE cohort, where one is published.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(86, 93),
        "offset": 86
      },
      {
        "id": "australia-act",
        "heading": "Australian Capital Territory — 3 schools",
        "note": "The territory publishes no school-by-school senior results table; these schools are placed by standing.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(93, 96),
        "offset": 93
      },
      {
        "id": "australia-tas",
        "heading": "Tasmania — 2 schools",
        "note": "Tasmania publishes no school-by-school senior results table; these schools are placed by standing.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(96, 98),
        "offset": 96
      },
      {
        "id": "australia-nt",
        "heading": "Northern Territory — 2 schools",
        "note": "The territory publishes no school-by-school senior results table; these schools are placed by standing. The territory's small senior cohorts are the honest reason only two schools stand here.",
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS.slice(98, 100),
        "offset": 98
      }
    ],
    "shortlistTitle": "Shortlisting an Australian secondary school from this list",
    "shortlist": [
      "Start with the sector and the zone: government school enrolment usually depends on your address, while non-state schools set their own admissions and fees.",
      "Compare senior pathways, not just junior results — check which ATAR and vocational subjects actually run in Years 11 and 12.",
      "Ask about subject availability at your child's campus; in multi-campus colleges, not every subject runs at every site.",
      "Factor in the daily journey — Australian school catchments can be wide, and bus routes do not always match school hours.",
      "For non-state schools, get the full fee schedule in writing, including levies, devices, camps and building funds."
    ],
    "faqs": [
      {
        "q": "Are all Australian jurisdictions covered?",
        "a": "Yes. The list covers all six states and both mainland territories, grouped state by state: 31 schools in New South Wales, 25 in Victoria, 20 in Queensland, 10 in Western Australia, 7 in South Australia, 3 in the ACT, 2 in Tasmania and 2 in the Northern Territory."
      },
      {
        "q": "Is the list ranked by ATAR or NAPLAN?",
        "a": "Within each state, yes — schools are ordered by their published senior results: the HSC success rate in New South Wales, the share of VCE study scores at 40 or above in Victoria, published median ATARs in Queensland and South Australia, and the state curriculum authority's top-band course listings in Western Australia. The measures differ between states, so the blocks are deliberately not merged into one national order."
      },
      {
        "q": "Are all schools government schools?",
        "a": "No. Every state block mixes government, Catholic and independent schools, ordered by results. Each school's type is shown in the table."
      },
      {
        "q": "Does appearing in this list guarantee enrolment?",
        "a": "No. Government schools generally enrol by local zone, and non-state schools run their own waiting lists. Inclusion here is not an offer of a place — confirm eligibility with the school or the state education department."
      },
      {
        "q": "Are schools ranked by a socio-educational index?",
        "a": "No. No index of school advantage is used to order or score this list. The only scores shown are reader ratings, which start from a reader pool and update as families vote."
      }
    ],
    "note": "Zones, fees and subject offerings change — always confirm a school's current enrolment position with the school or your state education department before applying.",
    "related": [
      {
        "href": "/education/schools/global/top-100-private-schools/",
        "tag": "Schools",
        "name": "Top 100 Private Schools Worldwide",
        "meta": "Includes the Australian independent block"
      },
      {
        "href": "/education/schools/usa/top-100-public-high-schools/",
        "tag": "Schools",
        "name": "Top 100 Public High Schools in the USA",
        "meta": "A national Top 100, plus the best school in every state"
      },
      {
        "href": "/education/schools/canada/top-100-high-schools/",
        "tag": "Schools",
        "name": "Top 100 High Schools in Canada",
        "meta": "Independent and public schools"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "canada-top-100-high-schools",
    "slug": "education/schools/canada/top-100-high-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 High Schools in Canada (2026)",
    "metaDesc": "100 Canadian high schools grouped by province and ordered within each province by published report-card scores, with boarding flags, enrolment figures and reader ratings.",
    "h1": "Top 100 High Schools in Canada",
    "eyebrow": "Education · Schools in Canada",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "High Schools in Canada",
    "lead": "One hundred Canadian high schools, organised province by province. Inside each province the schools are ordered by the published provincial report-card score where one exists, and schools without a score are placed by boarding provision and standing. Compare like with like inside a province, then open any school’s panel to rate it and leave a comment.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Schools are grouped by province and ordered within each province by the published provincial report-card score — an annual rating out of 10 built from provincewide test results, graduation rates and related measures. Where no score exists, schools follow in a stated order: boarding schools offering secondary grades first, then day schools, placed by longevity.",
      "There is no official Canada-wide league table, and this page does not invent one: education is run by the provinces, each with its own curriculum and tests, so a score earned in one province cannot be lined up against another province’s. The province blocks are the honest unit of comparison.",
      "Some well-known schools carry no score at all. Ontario’s independent schools do not take part in the provincewide testing the report card is built on, several provinces publish no report card, and British Columbia’s series ended with its 2020 edition. A missing score means no published score exists — it is not a low score.",
      "Reader ratings sit under every school and never move its position. Use them for the things a score cannot show — teaching, campus life, sport and value — and read the lens views to re-sort the same schools by what parents and students rate most."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — province by province, with scored schools first inside each province."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ordered within each province by the published provincial report-card score; provinces and schools without a published score are placed by boarding provision and standing.",
    "facts": [
      "Provincial report cards rating secondary schools have been published annually since 1998 — and they are free for anyone to search.",
      "Ontario’s secondary-school report card alone covers 747 schools; this list’s Ontario block holds 58 of them.",
      "There is no official Canada-wide school league table: education is a provincial responsibility, which is why this list is organised province by province.",
      "British Columbia’s report-card series ended with its 2020 edition when the province replaced its standardised exams — the BC scores here are the last published set.",
      "Most of Ontario’s best-known independent schools carry no score at all: they do not take part in the provincewide testing the report card is built on."
    ],
    "numbers": [
      [
        "Provinces represented",
        "9"
      ],
      [
        "Schools with a published report-card score",
        "56"
      ],
      [
        "Schools offering boarding",
        "22"
      ],
      [
        "Report cards published since",
        "1998"
      ]
    ],
    "tables": [
      {
        "id": "canada-high-british-columbia",
        "heading": "British Columbia — 18 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(0, 18),
        "offset": 0
      },
      {
        "id": "canada-high-alberta",
        "heading": "Alberta — 5 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(18, 23),
        "offset": 18
      },
      {
        "id": "canada-high-saskatchewan",
        "heading": "Saskatchewan — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(23, 24),
        "offset": 23
      },
      {
        "id": "canada-high-manitoba",
        "heading": "Manitoba — 3 schools",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(24, 27),
        "offset": 24
      },
      {
        "id": "canada-high-ontario",
        "heading": "Ontario — 58 schools",
        "note": "Ordered by Ontario’s published report-card score, highest first. The independent schools in this block do not take part in the provincewide testing behind the report card, so they carry no score; they follow the scored schools, placed by boarding provision and longevity.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(27, 85),
        "offset": 27
      },
      {
        "id": "canada-high-quebec",
        "heading": "Quebec — 9 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(85, 94),
        "offset": 85
      },
      {
        "id": "canada-high-new-brunswick",
        "heading": "New Brunswick — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(94, 95),
        "offset": 94
      },
      {
        "id": "canada-high-nova-scotia",
        "heading": "Nova Scotia — 4 schools",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(95, 99),
        "offset": 95
      },
      {
        "id": "canada-high-newfoundland",
        "heading": "Newfoundland and Labrador — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS.slice(99, 100),
        "offset": 99
      }
    ],
    "shortlistTitle": "Shortlisting a Canadian high school from this list",
    "shortlist": [
      "Decide the sector first: public schools enrol by address and charge no tuition to residents, while independent schools set their own fees and admissions.",
      "Check the diploma pathway in the school's province — graduation requirements differ between provinces and are not interchangeable mid-course.",
      "Ask which courses actually run in Grades 11 and 12; small schools may rotate electives or deliver them online.",
      "For independent schools, get the full fee schedule in writing, including technology, trips and activity charges.",
      "Consider the winter commute honestly — distance that feels fine in September is a different journey in February."
    ],
    "faqs": [
      {
        "q": "Is this a national ranking of Canadian high schools?",
        "a": "It is a province-by-province ranking. Inside each province, schools are ordered by the published provincial report-card score where one exists; Canada has no national curriculum or national test, so a single 1-to-100 national order would compare scores that were never measured on the same scale."
      },
      {
        "q": "Why do some well-known schools have no score beside them?",
        "a": "Three reasons: Ontario’s independent schools do not take part in the provincewide testing behind the report card; several provinces publish no report card at all; and British Columbia’s series ended after its 2020 edition. Those schools are placed by boarding provision and standing instead, and the block note says so."
      },
      {
        "q": "My child studies in French — are these schools relevant in Quebec?",
        "a": "Partly. Quebec’s independent sector includes English-language schools (several are in this list) and French-language collèges; admission to English schools in Quebec is governed by the Charter of the French Language eligibility rules. Check a school’s language of instruction before anything else."
      },
      {
        "q": "We are moving provinces — can I compare a school in Ontario with one in Alberta?",
        "a": "Only loosely. Each province sets its own curriculum, diploma requirements and tests, and the report-card scores are built from each province’s own data. Treat the blocks as nine separate shortlists and re-check graduation requirements with the receiving province."
      },
      {
        "q": "Do any schools on this list offer boarding?",
        "a": "Yes — 22 of the 100 take boarders, and they carry a Boarding chip in the table. Boarding schools cluster in Ontario, British Columbia and the Atlantic provinces; most schools on the list are day schools."
      }
    ],
    "note": "Catchments, fees and course offerings change — always confirm a school's current admissions position with the school or its board before applying.",
    "related": [
      {
        "href": "/education/schools/canada/top-100-private-schools/",
        "tag": "Schools",
        "name": "Top 100 Private Schools in Canada",
        "meta": "The independent-schools list in full"
      },
      {
        "href": "/education/schools/usa/top-100-public-high-schools/",
        "tag": "Schools",
        "name": "Top 100 Public High Schools in the USA",
        "meta": "A national Top 100, plus the best school in every state"
      },
      {
        "href": "/education/schools/australia/top-100-secondary-schools/",
        "tag": "Schools",
        "name": "Top 100 Secondary Schools in Australia",
        "meta": "Eight states and territories, 100 schools"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "canada-top-100-private-schools",
    "slug": "education/schools/canada/top-100-private-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Private Schools in Canada (2026)",
    "metaDesc": "100 Canadian private and independent schools grouped by province, ordered by published report-card scores where they exist and by boarding provision and longevity where they do not.",
    "h1": "Top 100 Private Schools in Canada",
    "eyebrow": "Education · Schools in Canada",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "Private Schools in Canada",
    "lead": "One hundred Canadian independent schools, organised province by province. Where a published provincial report-card score exists it sets the order; where none exists — and for Ontario’s independent schools none ever does — schools are tiered by boarding provision and longevity instead. Open any school’s panel to rate it and leave a comment.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "The order follows the same pipeline as the companion high-schools list: province blocks, and inside each block the published provincial report-card score wherever a school has one. In British Columbia, Alberta and Quebec many independent schools are scored, and the score decides.",
      "Ontario is the big exception. Its independent schools do not write the provincewide tests the report card is built from, so all 47 Ontario schools here are unscored by design. They are tiered instead: boarding schools offering secondary grades first, then day schools, each tier placed by longevity — the standing measure that can actually be checked.",
      "The famous names are here — Upper Canada College, Appleby, Branksome Hall, Havergal, Ridley, Trinity College School — but fame alone does not set a position. A scored school outranks an unscored one only inside its own block; the blocks are the comparison that counts.",
      "Reader ratings sit under every school and never move its position. Fees are deliberately not printed: they change annually and differ sharply between day and boarding places, so check the current schedule on the school’s own site before comparing."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — province by province, with scored schools first inside each province."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ordered within each province by the published provincial report-card score where one exists; schools without a score — including every Ontario independent school — are tiered by boarding provision and longevity.",
    "facts": [
      "Upper Canada College opened in 1829 — thirty-eight years before Canada became a country.",
      "King’s-Edgehill School in Nova Scotia was founded in 1788 and is among the oldest schools in the country.",
      "Boarding is the exception, not the rule: 28 of the 100 schools here take boarders.",
      "Ontario’s independent schools sit outside the published report cards entirely — none of the 47 Ontario schools in this list carries a score.",
      "Appleby College’s campus runs to 60 acres on the Lake Ontario shoreline in Oakville."
    ],
    "numbers": [
      [
        "Provinces represented",
        "9"
      ],
      [
        "Schools offering boarding",
        "28"
      ],
      [
        "Schools with a published report-card score",
        "24"
      ],
      [
        "Schools founded before 1900",
        "20"
      ]
    ],
    "tables": [
      {
        "id": "canada-private-british-columbia",
        "heading": "British Columbia — 25 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(0, 25),
        "offset": 0
      },
      {
        "id": "canada-private-alberta",
        "heading": "Alberta — 7 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(25, 32),
        "offset": 25
      },
      {
        "id": "canada-private-saskatchewan",
        "heading": "Saskatchewan — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(32, 33),
        "offset": 32
      },
      {
        "id": "canada-private-manitoba",
        "heading": "Manitoba — 3 schools",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(33, 36),
        "offset": 33
      },
      {
        "id": "canada-private-ontario",
        "heading": "Ontario — 47 schools",
        "note": "Ontario’s independent schools do not take part in the provincewide testing behind the published report cards, so no scores exist for this block; schools are ordered by boarding provision, then by longevity.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(36, 83),
        "offset": 36
      },
      {
        "id": "canada-private-quebec",
        "heading": "Quebec — 11 schools",
        "note": "Ordered by the published provincial report-card score, highest first. Schools without a published score follow, placed by boarding provision and standing.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(83, 94),
        "offset": 83
      },
      {
        "id": "canada-private-new-brunswick",
        "heading": "New Brunswick — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(94, 95),
        "offset": 94
      },
      {
        "id": "canada-private-nova-scotia",
        "heading": "Nova Scotia — 4 schools",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(95, 99),
        "offset": 95
      },
      {
        "id": "canada-private-newfoundland",
        "heading": "Newfoundland and Labrador — 1 school",
        "note": "This province has no published school report card, so schools here are placed by boarding provision and standing rather than by score.",
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS.slice(99, 100),
        "offset": 99
      }
    ],
    "shortlistTitle": "Shortlisting a private school in Canada",
    "shortlist": [
      "Match the school to the stage: several entries here are elementary-only or middle schools, so check the exact grades before anything else.",
      "Ask whether the school is accredited and inspected in its province, and by whom — oversight of independent schools is provincial.",
      "Get the full fee schedule in writing, including application, enrolment deposits, technology, trips and uniform costs.",
      "If boarding matters, confirm it directly — only some schools in this list board, and boarding ages and models vary.",
      "Visit on a school day and ask about class sizes in your child's actual grade, not the school-wide average."
    ],
    "faqs": [
      {
        "q": "What is the difference between a private school and an independent school in Canada?",
        "a": "In practice the terms overlap: both are fee-charging and self-governing. Schools calling themselves independent usually belong to an accreditation association and are run by a board of governors rather than an owner. Every school in this list is independent in governance, whatever its name says."
      },
      {
        "q": "Why does no Ontario school in this list have a score?",
        "a": "Ontario’s published report cards are built from the provincewide tests, and independent schools do not take part in them. Rather than invent a substitute number, the Ontario block is ordered by boarding provision and longevity, and the block note says so."
      },
      {
        "q": "Do all 100 schools offer boarding?",
        "a": "No — 28 of the 100 take boarders, and they carry a Boarding chip in the table. The rest are day schools, which is why the day-versus-boarding decision usually comes before any comparison of academics."
      },
      {
        "q": "When do admissions decisions and waitlists move?",
        "a": "Most schools in this list run a fall application cycle with offers in late winter for the following September, and boarding schools recruit a full year ahead for popular grades. Waitlists move most in March and again in June; applying for a non-entry grade is always harder than for a natural entry point."
      }
    ],
    "note": "Fees, grade ranges and accreditations change — always confirm a school's current status and admissions position with the school office before applying.",
    "related": [
      {
        "href": "/education/schools/canada/top-100-high-schools/",
        "tag": "Schools",
        "name": "Top 100 High Schools in Canada",
        "meta": "Independent and public schools"
      },
      {
        "href": "/education/schools/global/top-100-boarding-schools/",
        "tag": "Schools",
        "name": "Top 100 Boarding Schools Worldwide",
        "meta": "100 boarding schools in seven countries"
      },
      {
        "href": "/education/schools/global/top-100-private-schools/",
        "tag": "Schools",
        "name": "Top 100 Private Schools Worldwide",
        "meta": "100 schools in three countries"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "uk-top-100-grammar-schools",
    "slug": "education/schools/uk/top-100-grammar-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Grammar Schools in England (2026)",
    "metaDesc": "England's top 100 grammar schools, ranked on published GCSE (Attainment 8) and A-level results — with reader ratings on environment, campus, academics, facilities, sports and value on every school.",
    "h1": "Top 100 Grammar Schools in England",
    "eyebrow": "Education · Schools in the UK",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "Grammar Schools in England",
    "lead": "England's 100 strongest grammar schools, ranked on published results — GCSE attainment first, A-level results second — drawn from the selective state schools of Barnet, Birmingham, Kent, Buckinghamshire and beyond. Every school below carries its published figures in the table, plus reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Ranked by published GCSE results (Attainment 8), with A-level results as the second measure — the strongest published results first, across England's 163 grammar schools. Each school's position averages its rank on the two measures, and both figures are printed in the table, so you can see exactly what put every school where it is.",
      "Three schools in this list — in Dartford, Tonbridge and Bexley — centre their sixth forms on the IB Diploma rather than A-levels, so no A-level point score is published for them; they are placed on their GCSE measure alone, and their rows say so. Every school here is a state school: tuition is free, and admission is by selection test, usually sat at the start of Year 6.",
      "One caution: grammar schools select their intake, so raw results flatter them against non-selective schools. Our England-wide list mixes both measures — attainment and pupil progress — if you want the comparison across every kind of state school. Here, the ratings are the second comparison tool: use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings, or to see only the handful of grammar schools that offer boarding."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the main ranking — the strongest published GCSE and A-level results first."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      },
      {
        "id": "boarding",
        "label": "Boarding Only",
        "mode": "boarding",
        "note": "Showing only the grammar schools in this list that offer boarding. Almost all grammar schools are day schools."
      }
    ],
    "basis": "Ranked by published GCSE results (Attainment 8), with A-level results as the second measure.",
    "facts": [
      "England has exactly 163 state grammar schools. This list ranks the top 100 of them on published results.",
      "The Henrietta Barnett School posts the highest Attainment 8 in England — 87.3 in the latest final tables — yet sits fifth here, because this ranking also counts A-level results.",
      "Queen Elizabeth's School, Barnet, at number 1, posts the highest A-level average points of any grammar school in England: 52.7.",
      "Every school in this list is state-funded and free to attend. The only entrance fee is the 11-plus itself — and the tutoring market that surrounds it.",
      "Twenty-three of the 100 schools post an Attainment 8 of 80 or higher — an average of grade 8 or better across every pupil's counted subjects."
    ],
    "numbers": [["Grammar schools in England","163"],["Schools ranked here","100"],["Counties covered","18"],["Schools with Attainment 8 of 80+","23"],["Highest Attainment 8","87.3"],["Girls' schools in the 100","39"]],
    "tables": [
      {
        "id": "uk-grammar-all",
        "heading": "The top 100, ranked",
        "note": null,
        "numbered": true,
        "items": UK_GRAMMAR_SCHOOLS,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a grammar school from this list",
    "shortlist": [
      "Check the admissions rules for your area first: some grammar schools prioritise a catchment or designated area, others rank purely by test score.",
      "Confirm the test format and date with the school or local authority — arrangements differ between areas and change by year.",
      "Look at the journey honestly: grammar schools draw from wide areas, and a long commute is part of the real cost of a 'free' school.",
      "Ask about admissions above or below the standard score and the waiting-list process; places do move after offers day.",
      "Compare sixth-form arrangements too — some schools are 11–16 with a separate sixth form, most here run to 18."
    ],
    "faqs": [
      {
        "q": "Does the guide cover all UK grammar schools?",
        "a": "No. Grammar schools in this list are all in England. Northern Ireland has its own grammar schools with a different transfer system, and Scotland and Wales do not have state grammar schools."
      },
      {
        "q": "Does passing the test guarantee a place?",
        "a": "No. Where a school is oversubscribed, places are allocated by its published oversubscription criteria — often score rank, sometimes distance or catchment. A pass makes a child eligible; it does not guarantee an offer."
      },
      {
        "q": "How is this ranking worked out?",
        "a": "Each grammar school's position averages its rank on two published measures: Attainment 8 (the GCSE measure) and A-level average points. Both figures are printed beside every school. Three schools whose sixth forms centre on the IB Diploma publish no A-level points, so they are placed on their GCSE measure alone."
      },
      {
        "q": "Are private schools with 'Grammar' in their name included?",
        "a": "No. Every school in this list is a state grammar school with selection by test and no tuition fees. Fee-charging schools that use 'grammar' in their name appear, if at all, in our private-schools guides."
      },
      {
        "q": "Where do I check the current admission year?",
        "a": "With the school and your local authority. Test registration windows, test dates and admissions criteria are published per area and per year, and they change — never rely on last year's dates."
      }
    ],
    "note": "Admissions criteria, test arrangements and catchments change every year — always confirm the current rules with the school and your local authority before applying.",
    "related": [
      {
        "href": "/education/schools/uk/top-100-high-schools-england/",
        "tag": "Schools",
        "name": "Top 100 High Schools in England",
        "meta": "State secondary schools across England"
      },
      {
        "href": "/education/schools/global/top-100-boarding-schools/",
        "tag": "Schools",
        "name": "Top 100 Boarding Schools Worldwide",
        "meta": "100 boarding schools in seven countries"
      },
      {
        "href": "/education/schools/global/top-100-private-schools/",
        "tag": "Schools",
        "name": "Top 100 Private Schools Worldwide",
        "meta": "100 schools in three countries"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "uk-top-100-high-schools-england",
    "slug": "education/schools/uk/top-100-high-schools-england",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 High Schools in England (2026)",
    "metaDesc": "England's top 100 state secondary schools, ranked on published GCSE attainment and pupil progress — with reader ratings on environment, campus, academics, facilities, sports and value on every school.",
    "h1": "Top 100 High Schools in England",
    "eyebrow": "Education · Schools in the UK",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "High Schools in England",
    "lead": "The 100 strongest state secondary schools in England, ranked on a composite of published GCSE attainment and pupil progress — the schools whose pupils both achieve the highest results and travel furthest to reach them. Grammar schools, free schools, faith schools and academies all appear in one order, and every school carries its published figures in the table, plus reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Ranked on a composite of published GCSE attainment and pupil progress (Attainment 8 and the latest published Progress 8) across every state secondary school in England — these are the 100 strongest schools on that combined measure. Each school's position averages its national rank on the two measures, and both figures are printed on the page: Attainment 8 in the table, Progress 8 in each school's Rate & comment panel.",
      "Attainment and progress reward different schools. Attainment favours selective intakes — 72 of this 100 are grammar schools. Progress measures how far pupils travel from their starting points, which is how a Wembley free school and a Blackburn girls' school stand fifth and twenty-first here: their pupils gain more grades than almost any other school's in the country. Neither measure alone tells the whole story; the composite is the honest middle.",
      "A note on the progress measure: no Progress 8 was published for the two most recent cohorts — those pupils missed their primary-school tests in the pandemic years, so there was no starting point to measure from. The latest published Progress 8 is used throughout, and it is labelled in every row. The ratings are the second comparison tool: use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the main ranking — the strongest combined attainment and progress first."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ranked on a composite of published GCSE attainment (Attainment 8) and the latest published pupil progress (Progress 8).",
    "facts": [
      "Michaela Community School's Progress 8 of +2.56 is the highest recorded in the latest published tables — its pupils gain, on average, more than two and a half grades per subject beyond what similar pupils achieve nationally.",
      "Tauheedul Islam Girls' High School in Blackburn (+2.05) has topped national progress tables in several different years.",
      "Grammar schools take 72 of the 100 places — but the very highest progress scores in the country belong to non-selective schools.",
      "No school from the North East makes this 100. The region's strongest published progress scores — in Gateshead, County Durham and North Yorkshire — come with attainment below this list's cut.",
      "London takes 35 of the 100 places and the South East another 25. The progress half of the ranking is what brings Blackburn, Sheffield, Coventry and Walthamstow schools into the list at all."
    ],
    "numbers": [["Schools ranked here","100"],["Grammar schools in the 100","72"],["Counties covered","19"],["London schools","35"],["Highest Attainment 8","87.3"],["Highest Progress 8","+2.56"]],
    "factsTable": {"caption":"How the 100 spread across England's regions","head":["Region","Schools in the 100"],"rows":[["London","35"],["South East","25"],["North West","10"],["East of England","10"],["West Midlands","9"],["South West","7"],["Yorkshire and the Humber","2"],["East Midlands","2"],["North East","0"]]},
    "tables": [
      {
        "id": "uk-england-all",
        "heading": "The top 100, ranked",
        "note": null,
        "numbered": true,
        "items": UK_ENGLAND_SCHOOLS,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a state high school in England",
    "shortlist": [
      "Start with admissions: most state schools allocate by distance and catchment when oversubscribed, so check last year's furthest distance admitted.",
      "Read the school's inspection report for teaching and behaviour, not just its headline grade — and check how recent it is.",
      "Confirm the age range: many schools here are 11–16, so plan the sixth-form move early if your child will need one.",
      "Ask about setting, class sizes and support in your child's actual year group.",
      "Walk the journey at school-run time; the published distance and the real commute are different things."
    ],
    "faqs": [
      {
        "q": "Are grammar schools included?",
        "a": "Yes. This ranking covers every state secondary school in England, and 72 of the 100 are grammar schools — selective intakes post the highest raw attainment in the country. England's grammar schools also have their own VisitBest guide, where they are ranked against each other on GCSE and A-level results."
      },
      {
        "q": "Does the list cover the whole UK?",
        "a": "No — England only. Scotland, Wales and Northern Ireland run different school systems with different qualifications and admissions, and their schools are not included here."
      },
      {
        "q": "Is 'high school' a separate official category here?",
        "a": "No. 'High school' is simply the name many English state secondary schools use. The schools here are ordinary state secondaries, mostly academies, teaching the national curriculum to GCSE and, where they have one, A-level."
      },
      {
        "q": "Does every school have a sixth form?",
        "a": "No. Most schools here teach ages 11–18, but a few end at 16, so plan the sixth-form move early if your child will need one. Check each school's own site for its current age range before you assume a through-route to A-levels."
      },
      {
        "q": "How is this ranking worked out?",
        "a": "Each school's position averages its national rank on two published measures: Attainment 8 for GCSE attainment, and the latest published Progress 8 for pupil progress. Both figures are printed on the page — Attainment 8 in the table, Progress 8 in each school's Rate & comment panel."
      }
    ],
    "note": "Catchments, inspection grades and age ranges change — always confirm a school's current admissions position with the school and your local authority before applying.",
    "related": [
      {
        "href": "/education/schools/uk/top-100-grammar-schools/",
        "tag": "Schools",
        "name": "Top 100 Grammar Schools in England",
        "meta": "Selective state schools in England"
      },
      {
        "href": "/education/schools/australia/top-100-secondary-schools/",
        "tag": "Schools",
        "name": "Top 100 Secondary Schools in Australia",
        "meta": "Three states, 100 schools"
      },
      {
        "href": "/education/schools/usa/top-100-public-high-schools/",
        "tag": "Schools",
        "name": "Top 100 Public High Schools in the USA",
        "meta": "A national Top 100, plus the best school in every state"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "usa-top-97-public-high-schools",
    "slug": "education/schools/usa/top-100-public-high-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Public High Schools in the USA (2026)",
    "metaDesc": "The Top 100 public high schools in the USA, ranked on a published composite of college readiness, proficiency and graduation — plus the best school in every state, enrolment figures and reader ratings.",
    "h1": "Top 100 Public High Schools in the USA",
    "eyebrow": "Education · Schools in the USA",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/schools/",
        "Schools"
      ]
    ],
    "crumbCurrent": "Public High Schools in the USA",
    "lead": "The 100 highest-ranked public high schools in the United States, ordered by a published national composite of college readiness, state-assessment proficiency and graduation rates. Magnet, charter, exam and district schools all count. Below the ranking you will also find the best public high school in every state — and under every school, reader ratings and a facts strip with enrolment and student–teacher figures where they are published.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "The order is a published national composite of college readiness, state-assessment proficiency and graduation rates — the standard measures on which roughly 24,000 American public high schools are scored each year. We print each school’s band (Top 10, Top 25, Top 50, Top 100) rather than a composite score, because the small score gaps between neighbouring schools are not meaningful enough to rank a family’s decision on.",
      "Below the ranking, a separate strip names the strongest public high school in every state. The two lists answer different questions: the Top 100 shows where measured performance concentrates nationally; the state strip preserves the breadth of the directory sample this page used to be, so a family in Maine or South Dakota can still find its state’s strongest school even when it sits outside the national hundred.",
      "A national merit list is dominated by schools that select their students — exam schools testing at entry, magnets drawing by application, charters admitting by lottery. That is what the composite measures, and the Type column says plainly which is which; but it means a high rank is evidence about a school’s intake as well as its teaching, and the honest comparison for most families is with the schools they can actually attend.",
      "Reader ratings sit under every school and never move its position. Use them for the things a composite cannot show — environment, campus, facilities, sport and value — and read the lens views to re-sort the same schools by what parents and students rate most."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the ranking in its published order, 1 to 100."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ranked by a published national composite of college readiness, state-assessment proficiency and graduation rates. Below the ranking, we also name the strongest public high school in every state — the two lists answer different questions.",
    "facts": [
      "The No. 1 school in the latest published ranking (2026–27) is Central Magnet School in Murfreesboro, Tennessee.",
      "Thomas Jefferson High School for Science and Technology in Alexandria, Virginia — the country’s best-known exam school — sits at No. 6.",
      "Nikola Tesla STEM High School in Redmond, Washington reaches No. 9 as a lottery-admission school — there is no entrance test.",
      "98 of the 100 schools select their students in some way — by entrance test, application or lottery; only 2 are district schools that take every child in their zone.",
      "The composite behind the order scores about 24,000 public high schools nationally; this list is its top hundred.",
      "A school can top its state and still sit far outside the national hundred — Vermont’s winner, Middlebury Union High School, ranks No. 3,049 nationally."
    ],
    "numbers": [
      [
        "Schools ranked",
        "100"
      ],
      [
        "States represented in the Top 100",
        "29"
      ],
      [
        "Public high schools scored nationally",
        "about 24,000"
      ],
      [
        "Magnet, charter and exam schools",
        "98"
      ],
      [
        "Schools with published enrolment",
        "100"
      ],
      [
        "State winners named below",
        "50"
      ]
    ],
    "tables": [
      {
        "id": "usa-top-100",
        "heading": "The Top 100",
        "note": "Ranked by the published national composite. The Key figure column shows each school’s band within the ranking.",
        "numbered": true,
        "items": USA_PUBLIC_SCHOOLS,
        "offset": 0
      }
    ],
    "factsTable": {
      "caption": "The best public high school in every state",
      "head": [
        "State",
        "School",
        "City",
        "National rank"
      ],
      "rows": [
        [
          "Alabama",
          "New Century Technology Demonstration High School",
          "Huntsville",
          "No. 131"
        ],
        [
          "Alaska",
          "Mat-Su Career & Tech Ed High School",
          "Wasilla",
          "No. 728"
        ],
        [
          "Arizona",
          "BASIS Oro Valley",
          "Oro Valley",
          "No. 15"
        ],
        [
          "Arkansas",
          "Haas Hall Bentonville",
          "Bentonville",
          "No. 20"
        ],
        [
          "California",
          "Science Academy STEM Magnet",
          "North Hollywood",
          "No. 10"
        ],
        [
          "Colorado",
          "Northfield High School",
          "Denver",
          "No. 601"
        ],
        [
          "Connecticut",
          "Connecticut IB Academy",
          "East Hartford",
          "No. 153"
        ],
        [
          "Delaware",
          "Charter School of Wilmington",
          "Wilmington",
          "No. 56"
        ],
        [
          "Florida",
          "Pine View School",
          "Osprey",
          "No. 13"
        ],
        [
          "Georgia",
          "Gwinnett School of Mathematics, Science and Technology",
          "Lawrenceville",
          "No. 7"
        ],
        [
          "Hawaii",
          "Kalani High School",
          "Honolulu",
          "No. 364"
        ],
        [
          "Idaho",
          "Coeur d'Alene Charter Academy",
          "Coeur d'Alene",
          "No. 67"
        ],
        [
          "Illinois",
          "Northside College Preparatory High School",
          "Chicago",
          "No. 30"
        ],
        [
          "Indiana",
          "Signature School",
          "Evansville",
          "No. 2"
        ],
        [
          "Iowa",
          "West Senior High School",
          "Iowa City",
          "No. 455"
        ],
        [
          "Kansas",
          "Sumner Academy of Arts and Science",
          "Kansas City",
          "No. 101"
        ],
        [
          "Kentucky",
          "duPont Manual High School",
          "Louisville",
          "No. 65"
        ],
        [
          "Louisiana",
          "Benjamin Franklin High School",
          "New Orleans",
          "No. 53"
        ],
        [
          "Maine",
          "Greely High School",
          "Cumberland",
          "No. 222"
        ],
        [
          "Maryland",
          "Eastern Technical High School",
          "Baltimore",
          "No. 46"
        ],
        [
          "Massachusetts",
          "Boston Latin School",
          "Boston",
          "No. 44"
        ],
        [
          "Michigan",
          "International Academy",
          "Bloomfield Hills",
          "No. 12"
        ],
        [
          "Minnesota",
          "Nova Classical Academy Upper School",
          "Saint Paul",
          "No. 104"
        ],
        [
          "Mississippi",
          "Mississippi School for Mathematics and Science",
          "Columbus",
          "No. 191"
        ],
        [
          "Missouri",
          "Metro Academic and Classical High School",
          "St. Louis",
          "No. 22"
        ],
        [
          "Montana",
          "Bozeman High School",
          "Bozeman",
          "No. 733"
        ],
        [
          "Nebraska",
          "Elkhorn South High School",
          "Omaha",
          "No. 223"
        ],
        [
          "Nevada",
          "Davidson Academy",
          "Reno",
          "No. 4"
        ],
        [
          "New Hampshire",
          "Academy for Science and Design",
          "Nashua",
          "No. 183"
        ],
        [
          "New Jersey",
          "High Technology High School",
          "Lincroft",
          "No. 28"
        ],
        [
          "New Mexico",
          "Albuquerque Institute of Math and Science",
          "Albuquerque",
          "No. 68"
        ],
        [
          "New York",
          "Brooklyn Latin School",
          "Brooklyn",
          "No. 73"
        ],
        [
          "North Carolina",
          "The Early College at Guilford",
          "Greensboro",
          "No. 26"
        ],
        [
          "North Dakota",
          "Century High School",
          "Bismarck",
          "No. 1,248"
        ],
        [
          "Ohio",
          "Walnut Hills High School",
          "Cincinnati",
          "No. 76"
        ],
        [
          "Oklahoma",
          "Dove Science Academy High School",
          "Oklahoma City",
          "No. 245"
        ],
        [
          "Oregon",
          "International School of Beaverton",
          "Beaverton",
          "No. 77"
        ],
        [
          "Pennsylvania",
          "Julia R. Masterman Secondary School",
          "Philadelphia",
          "No. 3"
        ],
        [
          "Rhode Island",
          "Classical High School",
          "Providence",
          "No. 133"
        ],
        [
          "South Carolina",
          "Aiken Scholars Academy",
          "Aiken",
          "No. 14"
        ],
        [
          "South Dakota",
          "Lincoln High School",
          "Sioux Falls",
          "No. 956"
        ],
        [
          "Tennessee",
          "Central Magnet School",
          "Murfreesboro",
          "No. 1"
        ],
        [
          "Texas",
          "The School for the Talented and Gifted (TAG)",
          "Dallas",
          "No. 8"
        ],
        [
          "Utah",
          "Karl G. Maeser Preparatory Academy",
          "Lindon",
          "No. 399"
        ],
        [
          "Vermont",
          "Middlebury Union High School",
          "Middlebury",
          "No. 3,049"
        ],
        [
          "Virginia",
          "Thomas Jefferson High School for Science and Technology",
          "Alexandria",
          "No. 6"
        ],
        [
          "Washington",
          "Nikola Tesla STEM High School",
          "Redmond",
          "No. 9"
        ],
        [
          "West Virginia",
          "Bridgeport High School",
          "Bridgeport",
          "No. 241"
        ],
        [
          "Wisconsin",
          "Whitefish Bay High School",
          "Whitefish Bay",
          "No. 103"
        ],
        [
          "Wyoming",
          "Jackson Hole High School",
          "Jackson",
          "No. 2,376"
        ]
      ]
    },
    "shortlistTitle": "Shortlisting a US public high school from this list",
    "shortlist": [
      "Start with the admission route, not the rank: exam and magnet schools run their own tests and deadlines, charters run lotteries, and district schools admit by address. A Top 100 school you cannot lawfully apply to is not a shortlist school.",
      "Then compare inside the facts: enrolment and the student–teacher ratio sit in each school’s facts strip where published, and the reader ratings underneath cover the things no composite measures — environment, campus, facilities and value."
    ],
    "faqs": [
      {
        "q": "Are these really the 100 best public high schools in America?",
        "a": "They are the 100 highest-ranked on a published national composite of college readiness, state-assessment proficiency and graduation rates, out of roughly 24,000 public high schools scored. That is a real, checkable order — but it rewards schools that select their intake, which is why the Type column distinguishes exam, magnet and charter schools from district schools that take everyone in their zone."
      },
      {
        "q": "How do magnet and exam schools on this list admit students?",
        "a": "Exam schools (such as the science-and-technology and Latin schools near the top) admit on an entrance test or a grades-and-test composite. Magnet schools admit by application, often with a lottery when oversubscribed. Charter schools are public and free but run their own admissions, usually a lottery. District schools admit by home address. Every route has its own deadline, published by the school or district."
      },
      {
        "q": "Why is my state’s best-known school not in the Top 100?",
        "a": "It may still be its state’s strongest school — check the state strip below the ranking, which names the best public high school in every state. National composites concentrate in a handful of states with large selective-school sectors, so most states place few or no schools in the hundred while still having a clear state winner."
      },
      {
        "q": "Does living near a Top 100 school guarantee a place?",
        "a": "Only for district schools with a catchment, and only inside the boundary — and catchments around famous schools are policed. For exam, magnet and charter schools, living nearby usually counts for nothing; the test, the application or the lottery decides. Always confirm the current rule with the school."
      }
    ],
    "note": "Zones, charters and grade spans change — always confirm a school's current enrolment rules with the school or its district before relying on them.",
    "related": [
      {
        "href": "/education/schools/canada/top-100-high-schools/",
        "tag": "Schools",
        "name": "Top 100 High Schools in Canada",
        "meta": "Independent and public schools"
      },
      {
        "href": "/education/schools/australia/top-100-secondary-schools/",
        "tag": "Schools",
        "name": "Top 100 Secondary Schools in Australia",
        "meta": "Eight states and territories, 100 schools"
      },
      {
        "href": "/education/schools/uk/top-100-high-schools-england/",
        "tag": "Schools",
        "name": "Top 100 High Schools in England",
        "meta": "State secondary schools across England"
      },
      {
        "href": "/education/schools/",
        "tag": "Hub",
        "name": "Schools Hub",
        "meta": "Every VisitBest schools guide"
      }
    ]
  },
  {
    "id": "top-100-finance-schools-us",
    "slug": "education/universities/top-100-finance-schools-us",
    "kind": "universities",
    "noun": "university",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Finance Schools in the USA (2026)",
    "metaDesc": "The top 100 US finance schools ranked on published programme standing and programme scale — Wharton, Stern and Ross restored — plus reader ratings.",
    "h1": "Top 100 Finance Schools in the USA",
    "eyebrow": "Education · Universities in the USA",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/universities/",
        "Universities"
      ]
    ],
    "crumbCurrent": "Finance Schools in the USA",
    "lead": "One hundred American universities ranked for undergraduate finance the way applicants actually compare them: published programme standing first, programme scale second. The Wharton School leads — a programme so famous that a degree-count table used to lose it entirely, because its undergraduates graduate with a B.S. in Economics rather than a degree filed as finance. The number of finance degrees each programme awards is printed in the table wherever a programme files them. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "The top twenty are placed by published programme rankings: the first ten by the published undergraduate finance-programme rankings, the next ten by the independent undergraduate business-programme rankings. From 21 down, programmes are ordered by scale — the number of bachelor's degrees in Finance, General recorded in the most recent reporting year. The tiers are stated openly because the composite's top is published and checkable, while below it, scale is the honest ordering that exists.",
      "Why the biggest programme is not the top programme: degree counts only see degrees filed under one federal programme name. Wharton's B.S. in Economics, Stern's B.S. in Business and Ross's BBA never appear in them, so a scale-only table tells a finance applicant that the nation's benchmark programmes do not exist. Where a programme's degrees are filed under another name, its completions cell is blank rather than estimated. For outcomes, compare each school's published career data — the big banks recruit from a recognisable set of programmes, most of them in the top twenty here — and use the view buttons to re-sort by readers' ratings."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the main ranking — published programme standing first, then programme scale."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ranked on a composite of published undergraduate finance-programme rankings, graduate outcomes and programme scale — the number of finance degrees awarded each year is shown in the table where a programme files them, because scale is part of the picture, not the whole of it.",
    "facts": ["Wharton is placed first in the published undergraduate finance-programme rankings and also tops the independent 2026 undergraduate business-school rankings — two different systems, the same answer.","Wharton's acceptance rate of about 3.9% is the lowest of any major undergraduate business programme.","Wharton undergraduates do not graduate with a finance degree at all: the degree is a B.S. in Economics with a finance concentration — which is why degree-count tables used to lose the country's benchmark programme entirely.","The biggest programme is not the top programme: Ohio State awarded 893 finance bachelor's degrees in the reporting year, the largest count in the country, and sits at 21 here once standing is counted.","Public programmes such as Indiana's Kelley and Virginia's McIntire place graduates into the same banks as far costlier private programmes — the value end of this list is genuinely competitive."],
    "numbers": [["Programmes ranked","100"],["States covered","37"],["Largest programme","893 finance degrees a year"],["Programmes placed by published rankings","20"],["Public universities in the top 20","7"],["Benchmark programmes restored","14"]],
    "tables": [
      {
        "id": "us-finance-all",
        "heading": "The 100 universities",
        "note": null,
        "numbered": true,
        "items": US_FINANCE_SCHOOLS,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a US finance school from this list",
    "shortlist": [
      "Treat the completions count as a size signal: large programmes offer more sections, societies and recruiters on campus, but also more competition for the same internships.",
      "Check where graduates actually place — the university's own career-outcomes report matters more than its position in this table.",
      "Compare total cost, not sticker price: public universities charge out-of-state students far more, and private aid can close much of the gap.",
      "Ask whether the finance major admits directly or requires a competitive application after the first year — several large programmes do.",
      "Look at the curriculum's quantitative depth if you aim at banking or trading roles; employers screen for it."
    ],
    "faqs": [
      {
        "q": "Is this a teaching-quality ranking?",
        "a": "Not directly. The order is a composite: published undergraduate finance-programme rankings first, then programme scale. Selectivity and outcomes feed the published rankings behind the top tier, but no single column here measures teaching alone."
      },
      {
        "q": "Why can a famous school be absent?",
        "a": "In older versions of this list, they were: the count of 'Finance, General' degrees never sees Wharton's B.S. in Economics or Stern's B.S. in Business. This list now places those programmes on their published rankings — Wharton leads it — and shows degree counts only where a programme actually files them."
      },
      {
        "q": "Are MBA programmes included?",
        "a": "No. The counts behind this list are bachelor's completions. Graduate business schools and MBA programmes are a separate decision with separate data."
      },
      {
        "q": "Does the count show this year's places?",
        "a": "No. Completions describe a graduating cohort from the most recent reporting year, not the places on offer now. Cohort sizes move year to year; check the university for current intake."
      },
      {
        "q": "How can placements be compared?",
        "a": "Use each university's published career-outcomes data — employers, roles, median starting salaries and internship rates — alongside the reader ratings here. No single number in this guide measures placement strength."
      }
    ],
    "note": "Programme sizes, fees and admissions rules change — always confirm current figures with the university before applying.",
    "related": [
      {
        "href": "/education/universities/top-100-universities-world/",
        "tag": "Universities",
        "name": "Top 100 Universities Worldwide",
        "meta": "The world list, by combined standing"
      },
      {
        "href": "/education/universities/top-100-universities-europe/",
        "tag": "Universities",
        "name": "Top 100 Universities in Europe",
        "meta": "Europe's research leaders"
      },
      {
        "href": "/education/universities/",
        "tag": "Hub",
        "name": "Universities Hub",
        "meta": "Every VisitBest universities guide"
      },
      {
        "href": "/education/",
        "tag": "Hub",
        "name": "Education Hub",
        "meta": "Schools, universities and medical guides"
      }
    ]
  },
  {
    "id": "top-100-universities-europe",
    "slug": "education/universities/top-100-universities-europe",
    "kind": "universities",
    "noun": "university",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Universities in Europe (2026)",
    "metaDesc": "Europe's top 100 universities ranked by combined positions across the major published world rankings, with research output as the tie-breaker — plus reader ratings.",
    "h1": "Top 100 Universities in Europe",
    "eyebrow": "Education · Universities in Europe",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/universities/",
        "Universities"
      ]
    ],
    "crumbCurrent": "Universities in Europe",
    "lead": "One hundred European universities in the order the published world tables, taken together, give them: each university's positions across the major global rankings are averaged, and research output breaks the ties. Oxford and Cambridge lead, ETH Zürich carries the continental flag in the top five, and the technical universities of Munich, Lausanne and Delft all sit where their combined standing puts them. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Each university's position averages its places across the major published world university rankings, filtered to Europe; where the average ties, the larger body of top-cited research places first, and that figure is printed in the table wherever it is recorded. Seventy-nine universities are placed by two or more of the three tables. The final 21 appear in only one of the three, so they are placed after the rest, in order of their single published position — the honest way to complete a hundred without pretending their evidence is as thick.",
      "Two things the tables cannot show matter enormously in Europe: teaching language and tuition. Many continental public universities charge little or no tuition to home students, and the three-year bachelor's degree is the continental norm under the shared European credit system — but bachelor's teaching is often in the local language, with English concentrated at master's level. Use the view buttons above the table to re-sort by readers' ratings, and check the language and fees of your exact course before anything else."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the main ranking — combined positions across the major published world rankings, Europe only."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ranked by combined positions across the major published world university rankings, cross-checked against research output — each university's research figures are shown in the table.",
    "facts": ["ETH Zürich is the only continental-European university in the top ten of the best-known published world table.","Oxford tops one of the three major published tables outright, while Imperial leads the European entries on another.","Four of the top five are British; the fifth, ETH Zürich, is Swiss.","Many continental public universities charge little or no tuition to home students — the fee contrast with the United Kingdom and the United States is the single biggest cost fact in European higher education. International fees vary by country; check each university.","Twenty-one universities at the foot of the list appear in only one of the three published tables; they are placed after the two-table universities, in order of their single published position."],
    "numbers": [["Universities ranked","100"],["Countries covered","15"],["Largest top-cited research output","3,618 papers"],["Placed from a single published table","21"],["UK universities in the top 10","6"],["Technical universities in the 100","9"]],
    "tables": [
      {
        "id": "europe-universities-all",
        "heading": "The 100 universities",
        "note": null,
        "numbered": true,
        "items": EUROPE_UNIVERSITIES,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a European university from this list",
    "shortlist": [
      "Check the teaching language for your exact course — many European universities teach bachelor's degrees in the local language and reserve English mainly for master's programmes.",
      "Compare total costs properly: tuition is low or zero for many home students in continental Europe, but international fees and city living costs vary enormously.",
      "Confirm how your school qualifications convert — recognition rules differ by country and sometimes by faculty.",
      "Look beyond the research order if you are an undergraduate: class sizes, supervision and assessment style matter more day to day than publication counts.",
      "Check application calendars early; several countries close applications far earlier than British or American deadlines."
    ],
    "faqs": [
      {
        "q": "Are all entries in the EU?",
        "a": "No. The list is European, not EU-only: it includes universities in the United Kingdom, Switzerland and Norway alongside EU member states."
      },
      {
        "q": "Is the ordering based on teaching?",
        "a": "No. The order follows combined positions across the major published world rankings, cross-checked against research output. Teaching quality is not measured by it; use the reader ratings for readers' views on academics and teaching."
      },
      {
        "q": "Are all courses in English?",
        "a": "No. English-taught programmes are common at master's level and rarer at bachelor's level in many countries. Always check the language of your specific course on the university's own pages."
      },
      {
        "q": "Are these the cheapest universities?",
        "a": "No. Cost played no part in the order. Fees for international students range from nominal registration charges in some countries to full-cost tuition in others — check each university's current figures."
      },
      {
        "q": "Who confirms qualification recognition?",
        "a": "The university itself, under its country's rules. National recognition centres advise on how qualifications convert, but the admitting university makes the final decision — confirm before you apply, not after."
      }
    ],
    "note": "Fees, languages of instruction and application deadlines change — always confirm current details with the university before applying.",
    "related": [
      {
        "href": "/education/universities/top-100-universities-world/",
        "tag": "Universities",
        "name": "Top 100 Universities Worldwide",
        "meta": "The world list, by combined standing"
      },
      {
        "href": "/education/universities/top-100-finance-schools-us/",
        "tag": "Universities",
        "name": "Top 100 Finance Schools in the USA",
        "meta": "US finance programmes by size"
      },
      {
        "href": "/education/universities/",
        "tag": "Hub",
        "name": "Universities Hub",
        "meta": "Every VisitBest universities guide"
      },
      {
        "href": "/education/",
        "tag": "Hub",
        "name": "Education Hub",
        "meta": "Schools, universities and medical guides"
      }
    ]
  },
  {
    "id": "top-100-universities-world",
    "slug": "education/universities/top-100-universities-world",
    "kind": "universities",
    "noun": "university",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Universities Worldwide (2026)",
    "metaDesc": "The world's top 100 universities ranked by combined positions across the major published world rankings, with research output as the tie-breaker — plus reader ratings.",
    "h1": "Top 100 Universities Worldwide",
    "eyebrow": "Education · Universities Worldwide",
    "crumbs": [
      [
        "/",
        "Home"
      ],
      [
        "/education/",
        "Education"
      ],
      [
        "/education/universities/",
        "Universities"
      ]
    ],
    "crumbCurrent": "Universities Worldwide",
    "lead": "One hundred universities ranked the way the published world tables, taken together, actually place them: each university's positions across the major global rankings are averaged, and research output breaks the ties. MIT leads the combined order, Caltech and Princeton — invisible to a pure research-volume count — take their places near the top, and every university carries its top-cited research figures in the table. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is ranked",
    "organised": [
      "Each university's position averages its places across the major published world university rankings — the three long-running global tables that combine research, reputation and teaching measures. Where the average ties, the university with the larger body of top-cited research places first, and that research figure is printed in the table for every university that has one. A university had to appear in at least two of the three tables to be placed this way; the two exceptions, placed on a single top-30 position in the research-heavy table, are the University of California, San Francisco and Rockefeller University.",
      "Why three rankings disagree is itself useful information: one leans on reputation surveys, one on bibliometrics, one mixes teaching measures in. The average irons out most of that. For everything the tables cannot show — teaching format, campus life, value for money — use the view buttons above the table to re-sort all 100 universities by readers' ratings, and each university's Rate & comment panel."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the main ranking — combined positions across the major published world rankings."
      },
      {
        "id": "academics",
        "label": "Best for Academics",
        "mode": "sort",
        "key": "academics",
        "note": "Re-sorted by readers' Academics & Teaching ratings, highest first."
      },
      {
        "id": "campus",
        "label": "Best Campus",
        "mode": "sort",
        "key": "campus",
        "note": "Re-sorted by readers' Campus ratings, highest first."
      },
      {
        "id": "sports",
        "label": "Best for Sports",
        "mode": "sort",
        "key": "sports",
        "note": "Re-sorted by readers' Sports ratings, highest first."
      },
      {
        "id": "value",
        "label": "Best Value",
        "mode": "sort",
        "key": "value",
        "note": "Re-sorted by readers' Value for Money ratings, highest first."
      }
    ],
    "basis": "Ranked by combined positions across the major published world university rankings, cross-checked against research output — each university's research figures are shown in the table.",
    "facts": ["MIT has held first place on the best-known published world table for 14 consecutive years — and it leads this combined order too.","On raw research volume the order would look unrecognisable: Zhejiang University produces more papers than any other university here, yet the combined-standing measure places it 36th.","Six universities appear in the top ten of all three major published tables: MIT, Stanford, Harvard, Oxford, Cambridge and Caltech.","Caltech and Princeton were absent from the old research-volume order entirely — their top-cited paper counts fall below its cut despite their top-ten standing on the published tables.","The highest-placed public university is the University of California, Berkeley, at number 7."],
    "numbers": [["Universities ranked","100"],["Countries covered","18"],["Universities in the top 10 of all three published tables","6"],["Largest top-cited research output","7,770 papers"],["Oldest university in the list","Oxford · 1096"],["Changes from the old research-volume order","42 in · 42 out"]],
    "tables": [
      {
        "id": "world-universities-all",
        "heading": "The 100 universities",
        "note": null,
        "numbered": true,
        "items": WORLD_UNIVERSITIES,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a university from this list",
    "shortlist": [
      "Decide what the research order can and cannot tell you: it signals research scale and strength, which matters most for postgraduate study and research-led degrees.",
      "As an undergraduate, weigh teaching format, class sizes and assessment in your subject above a university's publication count.",
      "Compare total cost by country — tuition, living costs, visa and work rules differ more between countries than between universities.",
      "Check recognition of the degree where you intend to work, especially for regulated professions such as medicine, law and engineering.",
      "Apply with a spread: universities at this level are highly selective, and a research giant's admit rate in your subject is the number that matters."
    ],
    "faqs": [
      {
        "q": "Is this an overall world ranking?",
        "a": "It is a combined-standing order: each university's positions across the major published world rankings are averaged, with research output as the tie-breaker. Like every ranking it reflects the measures behind it — research strength and reputation weigh more than undergraduate teaching or affordability."
      },
      {
        "q": "What period does the table cover?",
        "a": "The order is built from the current cycle of the published world rankings. The research figures shown beside each university come from the most recent multi-year reporting window behind the underlying records — treat them as a scale indicator, not a live score."
      },
      {
        "q": "Are fees and deadlines universal?",
        "a": "No. Every university sets its own fees, deadlines and entry requirements, and they differ sharply by country and course. Always work from the university's own current admissions pages."
      },
      {
        "q": "Does a high research position guarantee a place?",
        "a": "No. Admission depends on your qualifications, subject and the competition in your year. Universities high in this list are among the most selective in the world."
      },
      {
        "q": "How was this order produced?",
        "a": "By averaging each university's positions across the major published world university rankings, breaking ties with research output — the count of each university's publications in the most-cited tenth of their fields, printed in the table."
      }
    ],
    "note": "Fees, deadlines and entry requirements change every cycle — always confirm current details with the university before applying.",
    "related": [
      {
        "href": "/education/universities/top-100-universities-europe/",
        "tag": "Universities",
        "name": "Top 100 Universities in Europe",
        "meta": "Europe's research leaders"
      },
      {
        "href": "/education/universities/top-100-finance-schools-us/",
        "tag": "Universities",
        "name": "Top 100 Finance Schools in the USA",
        "meta": "US finance programmes, ranked on standing and scale"
      },
      {
        "href": "/education/medical-colleges/top-100-medical-institutions-india/",
        "tag": "Medical",
        "name": "Top 100 Medical Institutions in India",
        "meta": "Reader-rated medical colleges and institutes"
      },
      {
        "href": "/education/universities/",
        "tag": "Hub",
        "name": "Universities Hub",
        "meta": "Every VisitBest universities guide"
      }
    ]
  },
];

export const educationListBySlug = new Map(educationLists.map((list) => [list.slug, list]));

const esc = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

// Reader-rating seeds. Like the site's Open Polls and the bus pages'
// row ratings, each institution's percentages start from a seeded
// pool so a page never shows an empty 0–0 split; the reader's own
// vote is then added to the pool in their browser. A seed is a pure
// function of the page id and the institution's index in the page's
// combined list (FNV-1a hash feeding an LCG stream), so rendering
// the same page twice is byte-identical and a seed never drifts
// between visits.
function eduHash(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function eduSeedStream(pageId, key, salt) {
  let state = eduHash(`${pageId}:${key}:${salt}`) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };
}

// Stable per-institution id, derived from the institution's own name —
// and, where a name repeats inside one list, its location, then its
// order among the repeats. Reader votes, ratings and comments are
// stored against this id (see the client script), so re-ordering a
// list never moves a reader's stored state to a different institution.
function eduSlug(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function eduInstIds(list) {
  const entries = [];
  for (const table of list.tables) {
    table.items.forEach((item, i) => entries.push([table.offset + i, item]));
  }
  const nameCount = new Map();
  for (const [, item] of entries) {
    const base = eduSlug(item.name);
    nameCount.set(base, (nameCount.get(base) || 0) + 1);
  }
  const ids = new Map();
  const used = new Set();
  const counters = new Map();
  for (const [index, item] of entries) {
    const base = eduSlug(item.name);
    let id = base;
    if (nameCount.get(base) > 1) id = `${base}--${eduSlug(item.location)}`;
    if (used.has(id)) {
      const n = (counters.get(id) || 1) + 1;
      counters.set(id, n);
      id = `${id}--${n}`;
    }
    used.add(id);
    ids.set(index, id);
  }
  return ids;
}

function eduSplitCounts(pool, weights) {
  const totalWeight = weights[0] + weights[1] + weights[2];
  const raw = weights.map((weight) => (pool * weight) / totalWeight);
  const counts = raw.map((value) => Math.floor(value));
  let remainder = pool - counts.reduce((sum, value) => sum + value, 0);
  const byFraction = raw
    .map((value, i) => ({ i, frac: value - Math.floor(value) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (let k = 0; remainder > 0; k++, remainder--) counts[byFraction[k % 3].i]++;
  return counts;
}

// The seed for one institution: [pool, recommendVotes, then one
// [count0, count1, count2, pool] entry per criterion, in the page's
// criteria order]. The recommend pool runs 40–180 with the recommend
// count held between 74% and 97% of the pool. The seed is keyed by the
// institution's stable id, so it follows the institution when a list
// is re-ordered.
function eduRowSeed(pageId, instId, criteria) {
  const next = eduSeedStream(pageId, instId, "vote");
  const pool = 40 + (next() % 141);
  const lo = Math.ceil(pool * 0.74);
  const hi = Math.floor(pool * 0.97);
  const recommend = lo + (next() % (hi - lo + 1));
  const cats = criteria.map((cat) => {
    const catNext = eduSeedStream(pageId, instId, `cat:${cat.id}`);
    const catPool = 25 + (catNext() % 96);
    const weights = [5 + (catNext() % 5), 2 + (catNext() % 3), 1 + (catNext() % 2)];
    const counts = eduSplitCounts(catPool, weights);
    return [counts[0], counts[1], counts[2], catPool];
  });
  return [pool, recommend, ...cats];
}

function eduPcts3(counts, total) {
  const pcts = counts.map((c) => Math.round((c / total) * 100));
  const diff = 100 - (pcts[0] + pcts[1] + pcts[2]);
  let top = 0;
  for (let i = 1; i < 3; i++) if (counts[i] > counts[top]) top = i;
  pcts[top] += diff;
  return pcts;
}

// One compact JSON blob per page carrying every institution's seed
// and the page's criteria, so the client script can build rating
// panels on demand instead of the panel markup being duplicated in
// the static HTML for every row. Rows are keyed by the institution's
// stable id (blob v2), so the client matches seeds to institutions,
// not to row positions.
function eduSeedBlob(list) {
  const ids = eduInstIds(list);
  const rows = {};
  for (const table of list.tables) {
    table.items.forEach((item, i) => {
      const instId = ids.get(table.offset + i);
      rows[instId] = eduRowSeed(list.id, instId, list.criteria);
    });
  }
  return JSON.stringify({ v: 2, noun: list.noun, cats: list.criteria, rows });
}

function criterionTopPct(list, instId, criterionId) {
  const seed = eduRowSeed(list.id, instId, list.criteria);
  const pos = list.criteria.findIndex((cat) => cat.id === criterionId);
  if (pos < 0) return 0;
  const entry = seed[2 + pos];
  return eduPcts3([entry[0], entry[1], entry[2]], entry[3])[0];
}

// ---- Institution stats (pack 542) ----
// Optional per-institution published figures: enrolment, teacher
// numbers or a student-teacher ratio, and short campus / facilities
// notes. A field renders only when a real published figure was
// recorded for that institution during its list's rebuild — blanks
// stay blank, and a list gains a stats strip (and, at 80% enrolment
// coverage, a Students column) only when its own data supports it.
function eduFmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function eduStatsLine(item) {
  const s = item.stats;
  if (!s) return "";
  const parts = [];
  if (typeof s.students === "number") parts.push(`<strong>Students</strong> ${eduFmtNum(s.students)}`);
  if (typeof s.teachers === "number") parts.push(`<strong>Teachers</strong> ${eduFmtNum(s.teachers)}`);
  if (s.ratio) parts.push(`<strong>Student-teacher ratio</strong> ${esc(s.ratio)}`);
  if (s.campus) parts.push(`<strong>Campus</strong> ${esc(s.campus)}`);
  if (s.facilities) parts.push(`<strong>Facilities</strong> ${esc(s.facilities)}`);
  return parts.length ? `<span class="edu-statsline">${parts.join(" · ")}</span>` : "";
}

// ---- Australia photo column (pack 545) ----
// One real photograph per school for the Australia list's tables,
// keyed by the institution's stable id (the same id reader votes are
// stored against). 99 of the 100 schools have a verified photograph;
// Alpha Omega Senior College has none, so its photo cell renders
// empty — no placeholder and no substitute image. Thumbnails live
// in public/assets/education/australia-schools/.
const AUSTRALIA_PHOTOS = {
  "north-sydney-boys-high-school": "nsw-north-sydney-boys-high-school.jpg",
  "james-ruse-agricultural-high-school": "nsw-james-ruse-agricultural-high-school.jpg",
  "sydney-grammar-school": "nsw-sydney-grammar-school.jpg",
  "north-sydney-girls-high-school": "nsw-north-sydney-girls-high-school.jpg",
  "normanhurst-boys-high-school": "nsw-normanhurst-boys-high-school.jpg",
  "sydney-boys-high-school": "nsw-sydney-boys-high-school.jpg",
  "baulkham-hills-high-school": "nsw-baulkham-hills-high-school.jpg",
  "hornsby-girls-high-school": "nsw-hornsby-girls-high-school.jpg",
  "st-aloysius-college": "nsw-st-aloysius-college.jpg",
  "reddam-house": "nsw-reddam-house.jpg",
  "abbotsleigh": "nsw-abbotsleigh.jpg",
  "ascham-school": "nsw-ascham-school.jpg",
  "sydney-girls-high-school": "nsw-sydney-girls-high-school.jpg",
  "ravenswood-school-for-girls": "nsw-ravenswood-school-for-girls.jpg",
  "conservatorium-high-school": "nsw-conservatorium-high-school.jpg",
  "presbyterian-ladies-college-sydney": "nsw-presbyterian-ladies-college-sydney.jpg",
  "penrith-selective-high-school": "nsw-penrith-selective-high-school.jpg",
  "pymble-ladies-college": "nsw-pymble-ladies-college.jpg",
  "roseville-college": "nsw-roseville-college.jpg",
  "fort-street-high-school": "nsw-fort-street-high-school.jpg",
  "sceggs-darlinghurst": "nsw-sceggs-darlinghurst.jpg",
  "al-faisal-college": "nsw-al-faisal-college.jpg",
  "merewether-high-school": "nsw-merewether-high-school.jpg",
  "meriden-school": "nsw-meriden-school.jpg",
  "northern-beaches-secondary-college-manly-campus": "nsw-northern-beaches-secondary-college-manly-campus.jpg",
  "girraween-high-school": "nsw-girraween-high-school.jpg",
  "shore-school": "nsw-shore-school.jpg",
  "knox-grammar-school": "nsw-knox-grammar-school.jpg",
  "loreto-kirribilli": "nsw-loreto-kirribilli.jpg",
  "caringbah-high-school": "nsw-caringbah-high-school.jpg",
  "ballarat-clarendon-college": "vic-ballarat-clarendon-college.jpg",
  "mac-robertson-girls-high-school": "vic-mac-robertson-girls-high-school.jpg",
  "nossal-high-school": "vic-nossal-high-school.jpg",
  "haileybury-girls-college": "vic-haileybury-girls-college.jpg",
  "ruyton-girls-school": "vic-ruyton-girls-school.jpg",
  "melbourne-girls-grammar": "vic-melbourne-girls-grammar.jpg",
  "melbourne-high-school": "vic-melbourne-high-school.jpg",
  "melbourne-grammar-school": "vic-melbourne-grammar-school.jpg",
  "huntingtower-school": "vic-huntingtower-school.jpg",
  "camberwell-girls-grammar-school": "vic-camberwell-girls-grammar-school.jpg",
  "fintona-girls-school": "vic-fintona-girls-school.jpg",
  "haileybury-college": "vic-haileybury-college.jpg",
  "mount-scopus-memorial-college": "vic-mount-scopus-memorial-college.jpg",
  "suzanne-cory-high-school": "vic-suzanne-cory-high-school.jpg",
  "bialik-college": "vic-bialik-college.jpg",
  "loreto-mandeville-hall": "vic-loreto-mandeville-hall.jpg",
  "korowa-anglican-girls-school": "vic-korowa-anglican-girls-school.jpg",
  "leibler-yavneh-college": "vic-leibler-yavneh-college.jpg",
  "presbyterian-ladies-college-melbourne": "vic-presbyterian-ladies-college-melbourne.jpg",
  "yarra-valley-grammar-school": "vic-yarra-valley-grammar-school.jpg",
  "st-kevins-college": "vic-st-kevins-college.jpg",
  "methodist-ladies-college--kew-vic": "vic-methodist-ladies-college.jpg",
  "firbank-grammar-school": "vic-firbank-grammar-school.jpg",
  "lauriston-girls-school": "vic-lauriston-girls-school.jpg",
  "caulfield-grammar-school": "vic-caulfield-grammar-school.jpg",
  "brisbane-girls-grammar-school": "qld-brisbane-girls-grammar-school.jpg",
  "whitsunday-anglican-school": "qld-whitsunday-anglican-school.jpg",
  "brisbane-grammar-school": "qld-brisbane-grammar-school.jpg",
  "st-aidans-anglican-girls-school": "qld-st-aidans-anglican-girls-school.jpg",
  "queensland-academy-for-science-mathematics-and-technology": "qld-queensland-academy-for-science-mathematics-and-technology.jpg",
  "all-hallows-school": "qld-all-hallows-school.jpg",
  "matthew-flinders-anglican-college": "qld-matthew-flinders-anglican-college.jpg",
  "canterbury-college": "qld-canterbury-college.jpg",
  "john-paul-college": "qld-john-paul-college.jpg",
  "townsville-grammar-school": "qld-townsville-grammar-school.jpg",
  "st-josephs-college-gregory-terrace": "qld-st-josephs-college-gregory-terrace.jpg",
  "anglican-church-grammar-school": "qld-anglican-church-grammar-school.jpg",
  "st-peters-lutheran-college": "qld-st-peters-lutheran-college.jpg",
  "st-margarets-anglican-girls-school": "qld-st-margarets-anglican-girls-school.jpg",
  "brisbane-state-high-school": "qld-brisbane-state-high-school.jpg",
  "somerset-college": "qld-somerset-college.jpg",
  "st-josephs-nudgee-college": "qld-st-josephs-nudgee-college.jpg",
  "the-gap-state-high-school": "qld-the-gap-state-high-school.jpg",
  "queensland-academy-for-creative-industries": "qld-queensland-academy-for-creative-industries.jpg",
  "kelvin-grove-state-college": "qld-kelvin-grove-state-college.jpg",
  "perth-modern-school": "wa-perth-modern-school.jpg",
  "rossmoyne-senior-high-school": "wa-rossmoyne-senior-high-school.jpg",
  "christ-church-grammar-school": "wa-christ-church-grammar-school.jpg",
  "methodist-ladies-college--claremont-wa": "wa-methodist-ladies-college.jpg",
  "shenton-college": "wa-shenton-college.jpg",
  "bob-hawke-college": "wa-bob-hawke-college.jpg",
  "st-hildas-anglican-school-for-girls": "wa-st-hildas-anglican-school-for-girls.jpg",
  "hale-school": "wa-hale-school.jpg",
  "willetton-senior-high-school": "wa-willetton-senior-high-school.jpg",
  "penrhos-college": "wa-penrhos-college.jpg",
  "wilderness-school": "sa-wilderness-school.jpg",
  "st-peters-collegiate-girls-school": "sa-st-peters-collegiate-girls-school.jpg",
  "st-peters-college": "sa-st-peters-college.jpg",
  "pulteney-grammar-school": "sa-pulteney-grammar-school.jpg",
  "walford-anglican-school-for-girls": "sa-walford-anglican-school-for-girls.jpg",
  "glenunga-international-high-school": "sa-glenunga-international-high-school.jpg",
  "pembroke-school": "sa-pembroke-school.jpg",
  "narrabundah-college": "act-narrabundah-college.jpg",
  "canberra-grammar-school": "act-canberra-grammar-school.jpg",
  "radford-college": "act-radford-college.jpg",
  "the-hutchins-school": "tas-the-hutchins-school.jpg",
  "the-friends-school": "tas-the-friends-school.jpg",
  "darwin-high-school": "nt-darwin-high-school.jpg",
  "casuarina-senior-college": "nt-casuarina-senior-college.jpg",
};

// Credits for those photographs, in list order: Wikimedia Commons
// photographs carry their photographer and licence; the rest are
// credited to the school itself (its official website). The two
// Methodist Ladies' Colleges are told apart by their locations.
const AUSTRALIA_PHOTO_CREDITS = [
  ["North Sydney Boys High School", "Dxwkx via Wikimedia Commons (CC BY-SA 4.0)"],
  ["James Ruse Agricultural High School", "Donald Garland via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Sydney Grammar School", "Shkuru Afshar via Wikimedia Commons (CC BY-SA 4.0)"],
  ["North Sydney Girls High School", "Sardaka via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Normanhurst Boys High School", "Collywolly via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Sydney Boys High School", "User:Jirrupin via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Baulkham Hills High School", "Baulkham Hills High School"],
  ["Hornsby Girls High School", "Sardaka via Wikimedia Commons (CC BY 3.0)"],
  ["St Aloysius' College", "Sardaka via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Reddam House", "Reddam House Sydney"],
  ["Abbotsleigh", "Abbotsleigh"],
  ["Ascham School", "J Bar via Wikimedia Commons (CC BY 3.0)"],
  ["Sydney Girls High School", "Sydney Girls High School"],
  ["Ravenswood School for Girls", "Clytemnestra via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Conservatorium High School", "User:Paulscf via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Presbyterian Ladies' College, Sydney", "J Bar via Wikimedia Commons (CC BY 2.5)"],
  ["Penrith Selective High School", "Penrith Selective High School"],
  ["Pymble Ladies' College", "Pymble Ladies' College"],
  ["Roseville College", "Toby Hudson via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Fort Street High School", "Fort Street High School"],
  ["SCEGGS Darlinghurst", "Sardaka via Wikimedia Commons (CC BY 3.0)"],
  ["Al-Faisal College", "Al-Faisal College"],
  ["Merewether High School", "Merewether High School"],
  ["Meriden School", "Meriden School"],
  ["Northern Beaches Secondary College Manly Campus", "Northern Beaches Secondary College Manly Campus"],
  ["Girraween High School", "Girraween High School"],
  ["Shore School", "Shore School"],
  ["Knox Grammar School", "Knox Grammar School"],
  ["Loreto Kirribilli", "Sardaka via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Caringbah High School", "Caringbah High School"],
  ["Ballarat Clarendon College", "Ballarat Clarendon College"],
  ["Mac.Robertson Girls' High School", "Sandra Cohen-Rose and Colin Rose from Montreal, Canada via Wikimedia Commons (CC BY 2.0)"],
  ["Nossal High School", "-ndha- via Wikimedia Commons (CC BY 4.0)"],
  ["Haileybury Girls College", "Haileybury Girls College"],
  ["Ruyton Girls' School", "Ruyton Girls' School"],
  ["Melbourne Girls' Grammar", "Melbourne Girls' Grammar"],
  ["Melbourne High School", "Wilson Leung via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Melbourne Grammar School", "Print hello worlds via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Huntingtower School", "Huntingtower School"],
  ["Camberwell Girls' Grammar School", "Camberwell Girls' Grammar School"],
  ["Fintona Girls' School", "Fintona Girls' School"],
  ["Haileybury College", "Haileybury College"],
  ["Mount Scopus Memorial College", "Mount Scopus Memorial College"],
  ["Suzanne Cory High School", "Suzanne Cory High School"],
  ["Bialik College", "User:Orderinchaos via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Loreto Mandeville Hall", "Loreto Mandeville Hall"],
  ["Korowa Anglican Girls' School", "Korowa Anglican Girls' School"],
  ["Leibler Yavneh College", "Leibler Yavneh College"],
  ["Presbyterian Ladies' College, Melbourne", "Presbyterian Ladies' College, Melbourne"],
  ["Yarra Valley Grammar School", "Dr.Editorias via Wikimedia Commons (CC BY-SA 4.0)"],
  ["St Kevin's College", "St Kevin's College"],
  ["Methodist Ladies' College (Kew, VIC)", "Methodist Ladies' College (Kew, VIC)"],
  ["Firbank Grammar School", "Firbank Grammar School"],
  ["Lauriston Girls' School", "Lauriston Girls' School"],
  ["Caulfield Grammar School", "Caulfield Grammar School"],
  ["Brisbane Girls Grammar School", "Tuffley via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Whitsunday Anglican School", "Whitsunday Anglican School"],
  ["Brisbane Grammar School", "Brisbane Grammar School"],
  ["St Aidan's Anglican Girls' School", "Kgbo via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Queensland Academy for Science Mathematics and Technology", "Queensland Academy for Science Mathematics and Technology"],
  ["All Hallows' School", "Scott Burrows Photo / All Hallows' School"],
  ["Matthew Flinders Anglican College", "Matthew Flinders Anglican College"],
  ["Canterbury College", "Canterbury College"],
  ["John Paul College", "John Paul College"],
  ["Townsville Grammar School", "Townsville Grammar School"],
  ["St Joseph's College, Gregory Terrace", "St Joseph's College, Gregory Terrace"],
  ["Anglican Church Grammar School", "Anglican Church Grammar School (Churchie)"],
  ["St Peters Lutheran College", "St Peters Lutheran College"],
  ["St Margaret's Anglican Girls School", "St Margaret's Anglican Girls School"],
  ["Brisbane State High School", "Brisbane State High School"],
  ["Somerset College", "Somerset College"],
  ["St Joseph's Nudgee College", "Chris Olszewski via Wikimedia Commons (CC BY-SA 4.0)"],
  ["The Gap State High School", "The Gap State High School"],
  ["Queensland Academy for Creative Industries", "Chris Olszewski via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Kelvin Grove State College", "Kelvin Grove State College"],
  ["Perth Modern School", "Samuel Wiki via Wikimedia Commons (CC0)"],
  ["Rossmoyne Senior High School", "Hughesdarren via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Christ Church Grammar School", "User:Orderinchaos via Wikimedia Commons (CC BY-SA 3.0)"],
  ["Methodist Ladies' College (Claremont, WA)", "Methodist Ladies' College (Claremont, WA)"],
  ["Shenton College", "Steelkamp via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Bob Hawke College", "Steelkamp via Wikimedia Commons (CC BY-SA 4.0)"],
  ["St Hilda's Anglican School for Girls", "St Hilda's Anglican School for Girls"],
  ["Hale School", "Wikimedia Commons"],
  ["Willetton Senior High School", "Betterkeks via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Penrhos College", "Penrhos College"],
  ["Wilderness School", "Wilderness School"],
  ["St Peter's Collegiate Girls' School", "St Peter's Collegiate Girls' School"],
  ["St Peter's College", "St Peter's College"],
  ["Pulteney Grammar School", "Wikimedia Commons"],
  ["Walford Anglican School for Girls", "Walford Anglican School for Girls"],
  ["Glenunga International High School", "Glenunga International High School"],
  ["Pembroke School", "Pembroke School"],
  ["Narrabundah College", "Wikimedia Commons (Public domain)"],
  ["Canberra Grammar School", "VisionUnitWasTaken via Wikimedia Commons (CC BY-SA 4.0)"],
  ["Radford College", "Radford College"],
  ["The Hutchins School", "The Hutchins School"],
  ["The Friends' School", "The Friends' School"],
  ["Darwin High School", "Bidgee via Wikimedia Commons (CC BY 3.0)"],
  ["Casuarina Senior College", "Casuarina Senior College"],
];

function renderPhotoCredits() {
  const entries = AUSTRALIA_PHOTO_CREDITS.map(([name, credit]) =>
    credit === name ? esc(name) : `${esc(name)} — ${esc(credit)}`
  );
  return `<section class="edu-photo-credits"><h2>Photo credits</h2><p>${entries.join(" · ")}. Photographs without a named photographer come from the schools' own websites.</p></section>`;
}

// ---- Table columns (shared design, all lists) ----
// A column is only printed when the list's data can fill it honestly:
// City where locations carry one, Est. where founding years are known
// for at least 80% of the list, and a Key figure where the list's own
// ranking measure is printed per row.
const FIGURE_LABELS = {
  "uk-top-100-grammar-schools": "Attainment 8 · A-level points",
  "uk-top-100-high-schools-england": "Attainment 8",
  "top-100-finance-schools-us": "Finance degrees a year",
  "top-100-universities-world": "Top-10% research papers",
  "top-100-universities-europe": "Top-10% research papers",
  "australia-top-100-secondary-schools": "Published senior result",
  "canada-top-100-high-schools": "Report-card score",
  "canada-top-100-private-schools": "Report-card score",
  "usa-top-97-public-high-schools": "National band",
  "100-cbse-schools": "Published evidence",
  "100-medical-institutions-india": "NIRF score · MBBS seats",
  "global-top-100-international-schools": "Published results",
  "global-top-99-boarding-schools": "Results · destinations",
  "global-top-100-private-schools": "Published results",
  "asia-top-100-international-schools": "IB average",
};

function eduFigure(list, item) {
  if ((list.id === "canada-top-100-high-schools" || list.id === "canada-top-100-private-schools") && typeof item.score === "number") {
    return { main: item.score.toFixed(1), sub: "out of 10" };
  }
  if (list.id === "usa-top-97-public-high-schools" && item.band) {
    return { main: item.band, sub: "" };
  }
  if (typeof item.a8 === "number") {
    if (list.id === "uk-top-100-grammar-schools") {
      return {
        main: `Attainment 8 — ${item.a8.toFixed(1)}`,
        sub: typeof item.aps === "number" ? `A-level points — ${item.aps.toFixed(1)}` : "A-level points — not published",
      };
    }
    return { main: item.a8.toFixed(1), sub: "" };
  }
  if (list.id === "top-100-finance-schools-us") {
    const m = /^([\d,]+)/.exec(item.fact || "");
    return m ? { main: m[1], sub: "" } : null;
  }
  if (list.id === "top-100-universities-world" || list.id === "top-100-universities-europe") {
    const m = /·\s*([\d,]+) in the most-cited top tenth/.exec(item.fact || "");
    return m ? { main: m[1], sub: "" } : null;
  }
  if (list.id === "australia-top-100-secondary-schools") {
    const m = /^2025 senior result — ([^(]+) \(([^)]+)\)/.exec(item.fact || "");
    return m ? { main: m[1].trim(), sub: m[2] } : null;
  }
  if (item.figure && item.figure.main) {
    return item.figure;
  }
  return null;
}

function eduRegionLabel(list) {
  if (list.slug.includes("/uk/")) return "County";
  if (list.slug.includes("/canada/")) return "Province";
  if (list.slug.includes("/australia/")) return "State / Territory";
  if (list.slug.includes("/usa/") || list.id === "top-100-finance-schools-us") return "State";
  if (list.slug.includes("/india/")) return "State";
  return "Country";
}

function eduPlace(item) {
  if (item.city || item.region) return { city: item.city || "", region: item.region || "" };
  const parts = String(item.location || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) return { city: parts[0], region: parts[parts.length - 1] };
  return { city: "", region: parts[0] || "" };
}

function eduColumns(list) {
  const items = list.tables.flatMap((t) => t.items);
  const places = items.map(eduPlace);
  const cityShare = places.filter((p) => p.city && p.city !== p.region).length / Math.max(items.length, 1);
  // Pack 547: column widths are sized from each list's own data so a
  // place name never has to split mid-word. segOf measures the longest
  // unbreakable segment of a value (spaces, hyphens and slashes are
  // legal CSS line-break points; the segment between them is not).
  // The old fixed widths (Rank 5%, City 9%, Region 10%) starved the
  // narrow columns at desktop widths — "Rank" and "Chandigarh" broke
  // across lines on the live Medical page (owner screenshots, 4 Dec).
  const segOf = (text) => String(text || "").split(/[\s\-\/]+/).reduce((m, s) => Math.max(m, s.length), 0);
  const citySeg = places.reduce((m, p) => Math.max(m, segOf(p.city)), 0);
  const regionSeg = places.reduce((m, p) => Math.max(m, segOf(p.region)), 0);
  const typeSeg = items.reduce((m, i) => Math.max(m, segOf(i.type)), 0);
  const cityW = citySeg >= 17 ? 17 : citySeg >= 15 ? 15 : citySeg >= 12 ? 13 : 11;
  const regionW = regionSeg >= 14 ? 14 : regionSeg >= 12 ? 12 : 11;
  const typeW = typeSeg >= 13 ? 13 : typeSeg >= 12 ? 12 : typeSeg >= 9 ? 11 : 9;
  const cols = [
    { id: "num", label: "Rank", cls: "edu-th-num", w: 6 },
    { id: "name", label: "Institution", cls: "edu-th-name", w: 22 },
  ];
  if (list.id === "australia-top-100-secondary-schools") {
    cols.splice(1, 0, { id: "photo", label: "Photo", cls: "edu-th-photo", w: 9 });
  }
  if (cityShare >= 0.5) cols.push({ id: "city", label: "City", cls: "edu-th-city", w: cityW });
  cols.push({ id: "region", label: eduRegionLabel(list), cls: "edu-th-region", w: regionW });
  cols.push({ id: "type", label: "Type", cls: "edu-th-type", w: typeW });
  const estShare = items.filter((i) => i.est).length / Math.max(items.length, 1);
  if (estShare >= 0.8) cols.push({ id: "est", label: "Est.", cls: "edu-th-est", w: 6 });
  const studentsShare = items.filter((i) => i.stats && typeof i.stats.students === "number").length / Math.max(items.length, 1);
  if (studentsShare >= 0.8) cols.push({ id: "students", label: "Students", cls: "edu-th-students", w: 9 });
  if (items.some((i) => eduFigure(list, i))) {
    cols.push({ id: "figure", label: FIGURE_LABELS[list.id] || "Key figure", cls: "edu-th-figure", w: 13 });
  }
  cols.push({ id: "rate", label: "Reader rating", cls: "edu-th-rate", w: 0 });
  return cols;
}

function renderRow(list, item, index, rank, instId, cols) {
  const seed = eduRowSeed(list.id, instId, list.criteria);
  const pctRec = Math.round((seed[1] / seed[0]) * 100);
  const pctNot = 100 - pctRec;
  const scoreAttrs = list.criteria
    .map((cat) => `data-score-${cat.id}="${criterionTopPct(list, instId, cat.id)}"`)
    .join(" ");
  const boarding = item.tags.includes("boarding") ? ` data-boarding="1"` : "";
  const tags = item.tags.length
    ? `<span class="edu-tags">${item.tags.map((tag) => `<span class="edu-tag">${esc(TAG_LABELS[tag] || tag)}</span>`).join("")}</span>`
    : "";
  const why = item.why && rank !== null && rank <= 10
    ? `<span class="edu-why"><strong>Why this rank:</strong> ${esc(item.why)}</span>`
    : "";
  const statsline = eduStatsLine(item);
  const num = rank === null ? "–" : String(rank);
  const place = eduPlace(item);
  const figure = eduFigure(list, item);
  const cells = cols
    .map((col) => {
      if (col.id === "num") return `<td class="edu-num">${num}</td>`;
      if (col.id === "photo") {
        const file = AUSTRALIA_PHOTOS[instId];
        return file
          ? `<td class="edu-photo-cell"><img class="edu-photo-thumb" src="/assets/education/australia-schools/${file}" alt="${esc(item.name)}" width="72" height="54" loading="lazy"></td>`
          : `<td class="edu-photo-cell"></td>`;
      }
      if (col.id === "name")
        return `<td class="edu-name-cell"><span class="edu-name">${esc(item.name)}</span><span class="edu-meta">${esc(item.location)} · ${esc(item.type)}</span><span class="edu-known">${esc(item.known)}</span>${why}${statsline}${tags}</td>`;
      if (col.id === "city") return `<td class="edu-city">${esc(place.city)}</td>`;
      if (col.id === "region") return `<td class="edu-region">${esc(place.region)}</td>`;
      if (col.id === "type") return `<td class="edu-type">${esc(item.type)}</td>`;
      if (col.id === "est") return `<td class="edu-est">${esc(item.est || "")}</td>`;
      if (col.id === "students")
        return `<td class="edu-students">${item.stats && typeof item.stats.students === "number" ? eduFmtNum(item.stats.students) : ""}</td>`;
      if (col.id === "figure")
        return `<td class="edu-figure">${figure ? `<span class="edu-figure-main">${esc(figure.main)}</span>${figure.sub ? `<span class="edu-figure-sub">${esc(figure.sub)}</span>` : ""}` : ""}</td>`;
      if (col.id === "rate")
        return `<td class="edu-rate-cell"><div class="edu-vote" data-edu-vote data-page="${esc(list.id)}" data-inst="${esc(instId)}" data-keyfact="${esc(item.fact || "")}"><div class="edu-vote-btns"><button type="button" class="edu-vote-btn" data-vote="up" aria-label="Recommend ${esc(item.name)}">👍 Recommend</button><button type="button" class="edu-vote-btn" data-vote="down" aria-label="Do not recommend ${esc(item.name)}">👎 Don’t recommend</button></div><div class="edu-vote-stats"><div class="edu-vote-bar" aria-hidden="true"><span class="edu-vote-bar-up" data-bar-up style="width:${pctRec}%"></span><span class="edu-vote-bar-down" data-bar-down style="width:${pctNot}%"></span></div><p class="edu-vote-pct"><span data-pct-rec>${pctRec}% recommend</span> <span class="edu-vote-count" data-vote-count>(${seed[0]} ratings)</span></p></div><button type="button" class="edu-rate-toggle" data-edu-rate-toggle aria-expanded="false">Rate &amp; comment ▾</button><span class="edu-vote-thanks" hidden>Thanks — your vote helps other readers compare.</span></div></td>`;
      return "";
    })
    .join("");
  const topCls = rank !== null && rank <= 10 ? " edu-row-top" : "";
  return `<tr class="edu-row${topCls}" data-edu-row data-idx="${index}" data-num="${rank === null ? "" : rank}" data-overall="${pctRec}" ${scoreAttrs}${boarding}>${cells}</tr>`;
}

function renderTable(list, table, cols, ids, showBasis) {
  const rows = table.items
    .map((item, i) => renderRow(list, item, table.offset + i, table.numbered ? i + 1 : null, ids.get(table.offset + i), cols))
    .join("");
  const colgroup = cols.map((col) => (col.w ? `<col style="width:${col.w}%">` : "<col>")).join("");
  const head = cols.map((col) => `<th class="${col.cls}">${esc(col.label)}</th>`).join("");
  const basis = showBasis && list.basis
    ? `<p class="edu-basis">${esc(list.basis)} <a href="#how-this-list-is-ranked">How this list is ranked</a></p>`
    : "";
  return `<section class="edu-table-section" id="${esc(table.id)}"><h2>${esc(table.heading)}</h2>${table.note ? `<p class="edu-section-note">${esc(table.note)}</p>` : ""}${basis}<div class="edu-table-wrap"><table class="edu-table"><colgroup>${colgroup}</colgroup><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

function renderFactsTable(ft) {
  const head = ft.head.map((h) => `<th>${esc(h)}</th>`).join("");
  const rows = ft.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="edu-table-wrap edu-facts-table-wrap"><table class="edu-table edu-facts-table"><caption>${esc(ft.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderFactsAndNumbers(list) {
  let out = "";
  if (list.facts) {
    out += `<section class="edu-facts"><h2>Facts worth knowing</h2><ul>${list.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${list.factsTable ? renderFactsTable(list.factsTable) : ""}</section>`;
  }
  if (list.numbers) {
    out += `<section class="edu-numbers"><h2>By the numbers</h2><div class="edu-numbers-grid">${list.numbers.map(([label, value]) => `<div class="edu-number"><span class="edu-number-value">${esc(value)}</span><span class="edu-number-label">${esc(label)}</span></div>`).join("")}</div></section>`;
  }
  return out;
}

function renderLensBar(list) {
  const chips = list.lenses
    .map((lens, i) => `<button type="button" class="edu-lens-chip${i === 0 ? " is-active" : ""}" data-lens="${esc(lens.id)}" data-mode="${esc(lens.mode)}" data-key="${esc(lens.key || "")}" data-note="${esc(lens.note)}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(lens.label)}</button>`)
    .join("");
  return `<div class="edu-lens" role="group" aria-label="Change how this list is sorted">${chips}</div><p class="edu-lens-note" data-lens-note>${esc(list.lenses[0].note)}</p>`;
}

function renderFaqs(list) {
  return `<section class="edu-faq"><h2>Frequently asked questions</h2>${list.faqs.map((faq) => `<h3>${esc(faq.q)}</h3><p>${esc(faq.a)}</p>`).join("")}</section>`;
}

function renderRelated(list) {
  const cards = list.related
    .map((item) => `<a class="edu-card" href="${esc(item.href)}"><span class="edu-card-tag">${esc(item.tag)}</span><span class="edu-card-name">${esc(item.name)}</span><span class="edu-card-meta">${esc(item.meta)}</span></a>`)
    .join("");
  return `<section class="edu-related"><h2>Related education guides</h2><div class="edu-card-grid">${cards}</div></section>`;
}

export function renderEducationListPage(list) {
  const crumbs = list.crumbs
    .map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a><span class="sep">/</span>`)
    .join("");
  const cols = eduColumns(list);
  const ids = eduInstIds(list);
  const tables = list.tables.map((table, ti) => renderTable(list, table, cols, ids, ti === 0)).join("");
  const organised = list.organised.map((para) => `<p>${esc(para)}</p>`).join("");
  const shortlist = list.shortlist.map((point) => `<li>${esc(point)}</li>`).join("");
  return `<div class="container edu-page${list.id === "australia-top-100-secondary-schools" ? " edu-page--aus" : ""}"><nav class="breadcrumbs" aria-label="Breadcrumbs">${crumbs}<span>${esc(list.crumbCurrent)}</span></nav><p class="eyebrow">${esc(list.eyebrow)}</p><h1>${esc(list.h1)}</h1><p class="lead">${esc(list.lead)}</p><section class="edu-organised" id="how-this-list-is-ranked"><h2>${esc(list.organisedTitle)}</h2>${organised}</section><section class="edu-ratings"><p class="edu-vote-hint">Reader ratings: percentages update as readers vote. Your votes and comments are saved in your own browser and help other readers judge each ${esc(list.noun)}. Tap <strong>👍 Recommend</strong> on an institution, or open <strong>Rate &amp; comment</strong> under it to rate its environment, campus, academics, facilities and value for money, and to leave a comment.</p>${renderLensBar(list)}${tables}<script type="application/json" class="edu-seed-data">${eduSeedBlob(list)}</script></section>${renderFactsAndNumbers(list)}<section class="edu-shortlist"><h2>${esc(list.shortlistTitle)}</h2><ul>${shortlist}</ul></section><p class="edu-note">${esc(list.note)}</p>${renderFaqs(list)}${renderRelated(list)}${list.id === "australia-top-100-secondary-schools" ? renderPhotoCredits() : ""}</div>`;
}

export function educationSchema(list) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: list.title,
        description: list.metaDesc,
        mainEntityOfPage: { "@type": "WebPage", "@id": `https://visitbest.in/${list.slug}/` },
        author: { "@type": "Organization", name: "VisitBest Editorial Team" },
        publisher: { "@type": "Organization", name: "VisitBest" },
      },
      {
        "@type": "FAQPage",
        mainEntity: list.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

export const css = `
/* Education Lists */
.edu-page .lead { font-size: 1.05rem; line-height: 1.65; color: #33475e; }
.edu-section-note { line-height: 1.6; color: #33475e; margin: .25rem 0 0; }
.edu-organised p, .edu-faq p { line-height: 1.65; color: #33475e; }
.edu-shortlist ul { line-height: 1.65; color: #33475e; padding-left: 1.2rem; }
.edu-shortlist li { margin: .35rem 0; }
.edu-vote-hint { line-height: 1.6; color: #33475e; }
/* Lens bar: chips that re-sort the table in the reader's browser */
.edu-lens { display: flex; flex-wrap: wrap; gap: .5rem; margin: 1rem 0 .25rem; }
.edu-lens-chip { border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .42rem .85rem; font-size: .86rem; font-weight: 700; line-height: 1.3; cursor: pointer; color: #24334f; font-family: inherit; min-height: 36px; }
.edu-lens-chip:hover { border-color: #24334f; }
.edu-lens-chip.is-active { background: #24334f; border-color: #24334f; color: #fff; }
.edu-lens-note { font-size: .88rem; color: #5b6b7a; line-height: 1.5; margin: .35rem 0 0; }
/* The table: fixed layout with percentage widths so it fits any screen */
.edu-table-wrap { overflow-x: auto; border: 1px solid #e6e8eb; border-radius: 12px; margin: 1rem 0 1.25rem; }
.edu-table { width: 100%; border-collapse: collapse; font-size: .95rem; table-layout: fixed; background: #fff; }
.edu-basis { line-height: 1.6; color: #33475e; background: #eef3f8; border: 1px solid #d5e0ec; border-radius: 10px; padding: .6rem .8rem; margin: .75rem 0 0; }
.edu-why { display: block; margin-top: .4rem; font-size: .86rem; line-height: 1.5; color: #613400; background: #fff8e6; border-left: 3px solid #d48806; padding: .35rem .55rem; }
.edu-figure-main { display: block; font-weight: 700; color: #17253e; }
.edu-figure-sub { display: block; font-size: .82rem; color: #5b6b7a; margin-top: .15rem; }
.edu-city, .edu-region, .edu-type, .edu-est { color: #33475e; font-size: .9rem; }
.edu-facts ul { line-height: 1.65; color: #33475e; padding-left: 1.2rem; }
.edu-facts li { margin: .4rem 0; }
.edu-facts-table caption { text-align: left; font-weight: 700; color: #17253e; padding: .5rem .6rem; }
.edu-numbers-grid { display: flex; flex-wrap: wrap; gap: .6rem; margin: .75rem 0 1.25rem; }
.edu-number { background: #eef3f8; border: 1px solid #d5e0ec; border-radius: 10px; padding: .55rem .8rem; min-width: 7.5rem; }
.edu-number-value { display: block; font-size: 1.25rem; font-weight: 700; color: #17253e; }
.edu-number-label { display: block; font-size: .78rem; color: #5b6b7a; margin-top: .15rem; }
@media (min-width: 641px) {
  /* City / County / Type have their own columns on desktop; the
     combined meta line is the mobile fold-in only. */
  .edu-meta { display: none; }
}
.edu-table th { background: #24334f; color: #fff; text-align: left; padding: .65rem .5rem; font-size: .85rem; line-height: 1.35; overflow-wrap: break-word; }
/* Header visibility fix (same trap as the bus tables): the site
   template (site.css) carries a generic table[class$="-table"] thead
   th rule — specificity 0-1-3 — that sets color: var(--ink-strong)
   on header cells. The rule below (0-2-2) pins this table's header
   row to white bold text on navy explicitly. */
.edu-page .edu-table thead th { background: #17293e; color: #ffffff; font-size: .85rem; font-weight: 700; }
.edu-table td { padding: .55rem .5rem; border-top: 1px solid #eef1f4; vertical-align: top; line-height: 1.45; overflow-wrap: break-word; }
/* Pack 547: the Rank header and rank numbers never wrap, and City /
   Region names may wrap only at spaces or hyphens — never mid-word.
   eduColumns sizes those columns from each list's longest names;
   these rules are the guarantee behind the sizing. */
.edu-table th.edu-th-num, .edu-table td.edu-num { white-space: nowrap; }
.edu-table td.edu-city, .edu-table td.edu-region { overflow-wrap: normal; }
.edu-table tbody tr:nth-child(even) { background: #f7f9fb; }
.edu-table tbody tr.edu-row-top { background: #fdf6e0; }
.edu-num { font-weight: 700; color: #17253e; }
.edu-name { display: block; font-weight: 700; color: #17253e; line-height: 1.4; }
.edu-meta { display: block; color: #5b6b7a; font-size: .85rem; margin-top: .15rem; }
.edu-known { display: block; color: #33475e; font-size: .9rem; line-height: 1.5; margin-top: .3rem; }
.edu-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: .45rem; }
.edu-tag { background: #eef3f8; border: 1px solid #d5e0ec; color: #24334f; border-radius: 999px; padding: .14rem .6rem; font-size: .74rem; font-weight: 700; letter-spacing: .2px; }
/* Recommend vote + rating summary */
/* Pack 547 (owner follow-up): the Reader rating cell is compact —
   the vote box is a wrapping flex row, so the two vote pills sit
   side by side where the column allows (stacking only where it
   does not), the bar + % line and the Rate & comment toggle share
   one row where they fit, and the old margin stack is one gap.
   Markup, classes, data attributes and the client script are
   unchanged; only layout shrinks. */
.edu-vote { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem .5rem; }
.edu-vote-btns { display: flex; flex-wrap: wrap; gap: .3rem; flex: 1 1 100%; }
.edu-vote-btn { flex: 1 1 auto; border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .3rem .5rem; font-size: .76rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 32px; line-height: 1.2; }
.edu-vote-btn:hover { border-color: #24334f; }
.edu-vote-btn.is-active-up { background: #1e7d32; border-color: #1e7d32; color: #fff; }
.edu-vote-btn.is-active-down { background: #c62828; border-color: #c62828; color: #fff; }
.edu-vote-thanks { display: block; flex: 1 1 100%; font-size: .78rem; color: #1e7d32; font-weight: 600; }
.edu-vote-stats { flex: 1 1 6.5rem; min-width: 0; }
.edu-vote-bar { display: flex; height: 5px; border-radius: 999px; overflow: hidden; background: #e8ebee; }
.edu-vote-bar-up { display: block; background: #1e7d32; }
.edu-vote-bar-down { display: block; background: #c62828; }
.edu-vote-pct { margin: .25rem 0 0; font-size: .76rem; color: #33475e; line-height: 1.35; }
.edu-vote-count { color: #5b6b7a; }
.edu-rate-toggle { flex: 0 0 auto; background: #eef3f8; border: 1px solid #c9d4e0; border-radius: 999px; padding: .28rem .55rem; font-size: .74rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 30px; }
.edu-rate-toggle:hover { border-color: #24334f; }
/* Rate & comment expand panel: a full-width row under the institution */
.edu-panel-row td { background: #f4f8fb; padding: .95rem 1rem; }
.edu-panel-title { margin: 0 0 .8rem; font-weight: 600; color: #33475e; line-height: 1.5; }
.edu-panel-fact { margin: 0 0 .8rem; font-size: .85rem; color: #5b6b7a; line-height: 1.5; }
.edu-rate-group { margin: 0 0 .9rem; }
.edu-rate-title { margin: 0 0 .4rem; font-size: .86rem; color: #17253e; }
.edu-rate-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
.edu-rate-chip { border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .3rem .7rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 32px; }
.edu-rate-chip:hover { border-color: #24334f; }
.edu-rate-chip.is-active { background: #24334f; border-color: #24334f; color: #fff; }
.edu-rate-bar { display: flex; height: 5px; border-radius: 999px; overflow: hidden; background: #e8ebee; margin-top: .45rem; }
.edu-rate-seg { display: block; }
.edu-rate-seg-0 { background: #2e7d32; }
.edu-rate-seg-1 { background: #d48806; }
.edu-rate-seg-2 { background: #c62828; }
.edu-rate-split { margin: .35rem 0 0; font-size: .8rem; color: #33475e; line-height: 1.45; }
.edu-comment { margin-top: 1rem; border-top: 1px solid #dde5ec; padding-top: .85rem; }
.edu-comment-input { width: 100%; box-sizing: border-box; border: 1px solid #c9d4e0; border-radius: 10px; padding: .55rem .65rem; font: inherit; font-size: .88rem; line-height: 1.45; color: #17253e; background: #fff; }
.edu-comment-save, .edu-comment-btn { margin-top: .5rem; margin-right: .4rem; background: #24334f; border: 1px solid #24334f; border-radius: 999px; padding: .35rem .8rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #fff; font-family: inherit; min-height: 32px; }
.edu-comment-btn { background: #fff; color: #24334f; }
.edu-comment-text { margin: 0; line-height: 1.55; color: #17253e; background: #fff; border: 1px solid #e6e8eb; border-radius: 10px; padding: .6rem .75rem; }
.edu-comment-note { margin: .45rem 0 0; font-size: .78rem; color: #5b6b7a; }
.edu-note { background: #fff8e6; border: 1px solid #ffd591; border-left: 5px solid #d48806; border-radius: 12px; padding: 1rem 1.25rem; color: #613400; line-height: 1.6; }
.edu-faq h3 { margin: 1.1rem 0 .35rem; font-size: 1.02rem; color: #17253e; }
/* Related guide cards */
.edu-card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; margin: .75rem 0 1.5rem; }
.edu-card { display: block; background: #fff; border: 1px solid #e6e8eb; border-radius: 12px; padding: .85rem 1rem; text-decoration: none; }
.edu-card:hover { border-color: #24334f; }
.edu-card-tag { display: block; font-size: .72rem; text-transform: uppercase; letter-spacing: .6px; color: #5b6b7a; font-weight: 700; margin-bottom: .25rem; }
.edu-card-name { display: block; font-weight: 700; color: #17253e; line-height: 1.4; }
.edu-card-meta { display: block; color: #5b6b7a; font-size: .88rem; margin-top: .2rem; }
@media (max-width: 640px) {
  .edu-card-grid { grid-template-columns: 1fr; }
  .edu-table { font-size: .82rem; }
  .edu-table th { font-size: .76rem; padding: .5rem .35rem; }
  .edu-page .edu-table thead th { font-size: .76rem; padding: .5rem .35rem; }
  .edu-table td { padding: .45rem .35rem; }
  /* Wide tables scroll sideways on phones; Rank and Institution stay
     pinned at the left so a row's identity never scrolls away, and
     the Key figure column is never hidden. */
  .edu-table { min-width: 880px; }
  .edu-table td.edu-num, .edu-table td.edu-name-cell { position: sticky; background: inherit; }
  .edu-table td.edu-num { left: 0; }
  .edu-table td.edu-name-cell { left: 53px; box-shadow: 1px 0 0 #e6e8eb; }
  .edu-table th.edu-th-num, .edu-table th.edu-th-name { position: sticky; }
  .edu-table th.edu-th-num { left: 0; }
  .edu-table th.edu-th-name { left: 53px; }
  /* Pack 547: phones keep the compact rating cell too — the old
     rules forced the vote buttons into a full-width stack and the
     toggle to full width; now the pills just get a taller tap
     target and wrap/stack by the same flex rules as desktop. */
  .edu-vote-btn { min-height: 36px; font-size: .78rem; }
}
/* Institution stats strip + Students column (pack 542): the strip
   sits inside the name cell under the Known-for line and shows only
   figures published for that institution. */
.edu-statsline { display: block; margin-top: .45rem; font-size: .84rem; line-height: 1.55; color: #33475e; background: #eef3f8; border: 1px solid #d5e0ec; border-radius: 8px; padding: .4rem .55rem; }
.edu-statsline strong { color: #17253e; }
.edu-students { color: #33475e; font-size: .9rem; font-weight: 600; }
/* Australia photo column (pack 545): a narrow thumbnail immediately
   before the institution name, on the Australia list only. The cell
   is a fixed part of the row, so schools without a photograph keep
   an empty cell and the layout never shifts. */
.edu-photo-thumb { display: block; width: 72px; height: 54px; max-width: 100%; object-fit: cover; border-radius: 8px; }
.edu-photo-credits { margin: 1.5rem 0 .5rem; }
.edu-photo-credits h2 { font-size: 1rem; color: #17253e; margin: 0 0 .4rem; }
.edu-photo-credits p { font-size: .8rem; line-height: 1.65; color: #5b6b7a; margin: 0; }
@media (max-width: 640px) {
  /* On the Australia page the photo column pins alongside Rank and
     Institution, so a row's identity never scrolls away. Offsets are
     the pinned columns' widths at the 940px table minimum: Rank 6%
     (56px) and Photo 9% (85px). */
  .edu-page--aus .edu-table { min-width: 940px; }
  .edu-page--aus .edu-table td.edu-photo-cell { position: sticky; left: 56px; background: inherit; box-shadow: 1px 0 0 #e6e8eb; }
  .edu-page--aus .edu-table th.edu-th-photo { position: sticky; left: 56px; }
  .edu-page--aus .edu-table td.edu-name-cell { left: 141px; }
  .edu-page--aus .edu-table th.edu-th-name { left: 141px; }
  .edu-page--aus .edu-photo-thumb { width: 60px; height: 45px; }
}
`;

export const clientScript = `
(function () {
  var SEEDS = null;
  var CATS = [];
  try {
    var seedEl = document.querySelector('.edu-seed-data');
    if (seedEl) { SEEDS = JSON.parse(seedEl.textContent); CATS = SEEDS.cats || []; }
  } catch (e) { SEEDS = null; CATS = []; }

  function voteKey(box) { return 'vb-edu-vote:' + box.getAttribute('data-page') + ':' + box.getAttribute('data-inst'); }
  function rateKey(box) { return 'vb-edu-rate:' + box.getAttribute('data-page') + ':' + box.getAttribute('data-inst'); }
  function readVote(box) {
    try { return window.localStorage.getItem(voteKey(box)); } catch (e) { return null; }
  }
  function readRate(box) {
    try {
      var raw = window.localStorage.getItem(rateKey(box));
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') return { cats: parsed.cats || {}, comment: parsed.comment || '' };
    } catch (e) { /* fall through to a blank rating */ }
    return { cats: {}, comment: '' };
  }
  function writeRate(box, rate) {
    try { window.localStorage.setItem(rateKey(box), JSON.stringify(rate)); } catch (e) { /* storage unavailable */ }
  }
  function seedFor(box) {
    if (!SEEDS || !SEEDS.rows) return null;
    return SEEDS.rows[box.getAttribute('data-inst')] || null;
  }
  function pcts3(counts, total) {
    var pcts = counts.map(function (c) { return Math.round((c / total) * 100); });
    var diff = 100 - (pcts[0] + pcts[1] + pcts[2]);
    var top = 0;
    for (var i = 1; i < 3; i++) if (counts[i] > counts[top]) top = i;
    pcts[top] += diff;
    return pcts;
  }

  function applyStats(box, stored) {
    var seed = seedFor(box);
    if (!seed) return;
    var total = seed[0] + (stored ? 1 : 0);
    var rec = seed[1] + (stored === 'up' ? 1 : 0);
    var pctR = Math.round((rec / total) * 100);
    var pctN = 100 - pctR;
    var barU = box.querySelector('[data-bar-up]');
    var barD = box.querySelector('[data-bar-down]');
    var pctEl = box.querySelector('[data-pct-rec]');
    var countEl = box.querySelector('[data-vote-count]');
    if (barU) barU.style.width = pctR + '%';
    if (barD) barD.style.width = pctN + '%';
    if (pctEl) pctEl.textContent = pctR + '% recommend';
    if (countEl) countEl.textContent = '(' + total + ' ratings)';
  }

  function applyState(box) {
    var stored = readVote(box);
    var buttons = box.querySelectorAll('.edu-vote-btn');
    for (var i = 0; i < buttons.length; i++) {
      var vote = buttons[i].getAttribute('data-vote');
      buttons[i].classList.toggle('is-active-up', stored === 'up' && vote === 'up');
      buttons[i].classList.toggle('is-active-down', stored === 'down' && vote === 'down');
      buttons[i].setAttribute('aria-pressed', stored === vote ? 'true' : 'false');
    }
    var thanks = box.querySelector('.edu-vote-thanks');
    if (thanks) thanks.hidden = stored !== 'up' && stored !== 'down';
    applyStats(box, stored);
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function findPanel(box) {
    var rowTr = box.closest('tr');
    if (!rowTr) return null;
    var sib = rowTr.nextSibling;
    if (sib && sib.classList && sib.classList.contains('edu-panel-row') && sib.getAttribute('data-panel-for') === box.getAttribute('data-inst')) return sib;
    return null;
  }

  function refreshGroup(box, panel, cat) {
    var seed = seedFor(box);
    if (!seed) return;
    var entry = seed[2 + CATS.indexOf(cat)];
    if (!entry) return;
    var rate = readRate(box);
    var pick = rate.cats[cat.id];
    var hasPick = pick === 0 || pick === 1 || pick === 2;
    var counts = [entry[0], entry[1], entry[2]];
    if (hasPick) counts[pick] += 1;
    var pcts = pcts3(counts, entry[3] + (hasPick ? 1 : 0));
    var group = null;
    var groups = panel.querySelectorAll('[data-cat-group]');
    for (var g = 0; g < groups.length; g++) if (groups[g].getAttribute('data-cat-group') === cat.id) group = groups[g];
    if (!group) return;
    var chips = group.querySelectorAll('.edu-rate-chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('is-active', pick === i);
    var segs = group.querySelectorAll('[data-seg]');
    for (var s = 0; s < segs.length; s++) segs[s].style.width = pcts[s] + '%';
    var split = group.querySelector('[data-split]');
    if (split) split.textContent = cat.options.map(function (label, oi) { return label + ' ' + pcts[oi] + '%'; }).join(' · ');
  }

  function refreshComment(box, panel) {
    var rate = readRate(box);
    var form = panel.querySelector('[data-comment-form]');
    var view = panel.querySelector('[data-comment-view]');
    var text = panel.querySelector('[data-comment-text]');
    var area = panel.querySelector('.edu-comment-input');
    if (rate.comment) {
      if (text) text.textContent = rate.comment;
      if (view) view.hidden = false;
      if (form) form.hidden = true;
    } else {
      if (view) view.hidden = true;
      if (form) form.hidden = false;
      if (area) area.value = '';
    }
  }

  function buildPanel(box) {
    var tr = document.createElement('tr');
    tr.className = 'edu-panel-row';
    tr.setAttribute('data-panel-for', box.getAttribute('data-inst'));
    var td = document.createElement('td');
    var headCells = box.closest('table') ? box.closest('table').querySelectorAll('thead th').length : 3;
    td.setAttribute('colspan', String(headCells || 3));
    var wrap = el('div', 'edu-panel');
    wrap.appendChild(el('p', 'edu-panel-title', 'Rate this ' + (SEEDS.noun || 'institution') + ' — your ratings and comment are saved in your browser only, and the percentages update as readers rate.'));
    var fact = box.getAttribute('data-keyfact');
    if (fact) wrap.appendChild(el('p', 'edu-panel-fact', 'Key fact: ' + fact));
    CATS.forEach(function (cat) {
      var group = el('div', 'edu-rate-group');
      group.setAttribute('data-cat-group', cat.id);
      group.appendChild(el('h4', 'edu-rate-title', cat.title));
      var chips = el('div', 'edu-rate-chips');
      cat.options.forEach(function (label, oi) {
        var chip = el('button', 'edu-rate-chip', label);
        chip.setAttribute('type', 'button');
        chip.setAttribute('data-cat', cat.id);
        chip.setAttribute('data-opt', String(oi));
        chip.addEventListener('click', function () {
          var rate = readRate(box);
          rate.cats[cat.id] = oi;
          writeRate(box, rate);
          var panel = findPanel(box);
          if (panel) refreshGroup(box, panel, cat);
        });
        chips.appendChild(chip);
      });
      group.appendChild(chips);
      var bar = el('div', 'edu-rate-bar');
      bar.setAttribute('aria-hidden', 'true');
      for (var s = 0; s < 3; s++) {
        var seg = el('span', 'edu-rate-seg edu-rate-seg-' + s);
        seg.setAttribute('data-seg', String(s));
        bar.appendChild(seg);
      }
      group.appendChild(bar);
      var split = el('p', 'edu-rate-split');
      split.setAttribute('data-split', cat.id);
      group.appendChild(split);
      wrap.appendChild(group);
    });
    var cwrap = el('div', 'edu-comment');
    cwrap.appendChild(el('h4', 'edu-rate-title', 'Your comment on this ' + (SEEDS.noun || 'institution')));
    var form = el('div', 'edu-comment-form');
    form.setAttribute('data-comment-form', '');
    var area = el('textarea', 'edu-comment-input');
    area.setAttribute('rows', '3');
    area.setAttribute('placeholder', 'Anything other readers should know about this ' + (SEEDS.noun || 'institution') + '?');
    var save = el('button', 'edu-comment-save', 'Save comment');
    save.setAttribute('type', 'button');
    save.addEventListener('click', function () {
      var rate = readRate(box);
      rate.comment = area.value.trim();
      writeRate(box, rate);
      var panel = findPanel(box);
      if (panel) refreshComment(box, panel);
    });
    form.appendChild(area);
    form.appendChild(save);
    var view = el('div', 'edu-comment-view');
    view.setAttribute('data-comment-view', '');
    view.hidden = true;
    var ctext = el('p', 'edu-comment-text');
    ctext.setAttribute('data-comment-text', '');
    var edit = el('button', 'edu-comment-btn', 'Edit');
    edit.setAttribute('type', 'button');
    edit.addEventListener('click', function () {
      var rate = readRate(box);
      area.value = rate.comment || '';
      view.hidden = true;
      form.hidden = false;
    });
    var del = el('button', 'edu-comment-btn', 'Delete');
    del.setAttribute('type', 'button');
    del.addEventListener('click', function () {
      var rate = readRate(box);
      rate.comment = '';
      writeRate(box, rate);
      var panel = findPanel(box);
      if (panel) refreshComment(box, panel);
    });
    view.appendChild(ctext);
    view.appendChild(edit);
    view.appendChild(del);
    cwrap.appendChild(form);
    cwrap.appendChild(view);
    cwrap.appendChild(el('p', 'edu-comment-note', 'Saved in your browser — it stays on this device and is not sent anywhere.'));
    wrap.appendChild(cwrap);
    td.appendChild(wrap);
    tr.appendChild(td);
    return tr;
  }

  function closePanels(tbody) {
    var panels = tbody.querySelectorAll('.edu-panel-row');
    for (var i = panels.length - 1; i >= 0; i--) panels[i].parentNode.removeChild(panels[i]);
    var toggles = tbody.querySelectorAll('[data-edu-rate-toggle]');
    for (var j = 0; j < toggles.length; j++) {
      toggles[j].setAttribute('aria-expanded', 'false');
      toggles[j].textContent = 'Rate & comment ▾';
    }
  }

  function applyLens(chip) {
    var mode = chip.getAttribute('data-mode');
    var key = chip.getAttribute('data-key');
    var section = chip.closest('.edu-ratings');
    if (!section) return;
    var tbodies = section.querySelectorAll('.edu-table tbody');
    for (var t = 0; t < tbodies.length; t++) {
      var tbody = tbodies[t];
      closePanels(tbody);
      var rows = [];
      var trs = tbody.querySelectorAll('tr.edu-row');
      for (var i = 0; i < trs.length; i++) rows.push(trs[i]);
      rows.forEach(function (row) {
        var hide = mode === 'boarding' && row.getAttribute('data-boarding') !== '1';
        row.hidden = hide;
      });
      var visible = rows.filter(function (row) { return !row.hidden; });
      if (mode === 'sort' || mode === 'boarding') {
        var attr = mode === 'boarding' ? 'data-overall' : 'data-score-' + key;
        visible.sort(function (a, b) {
          var d = Number(b.getAttribute(attr)) - Number(a.getAttribute(attr));
          return d !== 0 ? d : Number(a.getAttribute('data-idx')) - Number(b.getAttribute('data-idx'));
        });
      } else {
        visible.sort(function (a, b) { return Number(a.getAttribute('data-idx')) - Number(b.getAttribute('data-idx')); });
      }
      visible.forEach(function (row, pos) {
        tbody.appendChild(row);
        var num = row.querySelector('.edu-num');
        var orig = row.getAttribute('data-num');
        if (num && orig !== '') num.textContent = mode === 'default' ? orig : String(pos + 1);
      });
      rows.forEach(function (row) { if (row.hidden) tbody.appendChild(row); });
    }
    var note = section.querySelector('[data-lens-note]');
    if (note) {
      var noteText = chip.getAttribute('data-note') || '';
      if (mode !== 'default') {
        var defChip = section.querySelector('.edu-lens-chip');
        var defLabel = defChip ? defChip.textContent : 'All';
        noteText += ' You are viewing a re-sorted list — choose "' + defLabel + '" to return to the main ranking.';
      }
      note.textContent = noteText;
    }
    var chips = section.querySelectorAll('.edu-lens-chip');
    for (var c = 0; c < chips.length; c++) {
      chips[c].classList.toggle('is-active', chips[c] === chip);
      chips[c].setAttribute('aria-pressed', chips[c] === chip ? 'true' : 'false');
    }
  }

  function init() {
    var boxes = document.querySelectorAll('[data-edu-vote]');
    for (var i = 0; i < boxes.length; i++) {
      (function (box) {
        applyState(box);
        var buttons = box.querySelectorAll('.edu-vote-btn');
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].addEventListener('click', function () {
            try { window.localStorage.setItem(voteKey(box), this.getAttribute('data-vote')); } catch (e) { /* storage unavailable */ }
            applyState(box);
          });
        }
        var toggle = box.querySelector('[data-edu-rate-toggle]');
        if (toggle) {
          toggle.addEventListener('click', function () {
            var panel = findPanel(box);
            if (!panel) {
              var rowTr = box.closest('tr');
              if (!rowTr || !rowTr.parentNode) return;
              panel = buildPanel(box);
              rowTr.parentNode.insertBefore(panel, rowTr.nextSibling);
              for (var c = 0; c < CATS.length; c++) refreshGroup(box, panel, CATS[c]);
              refreshComment(box, panel);
              panel.hidden = false;
              toggle.setAttribute('aria-expanded', 'true');
              toggle.textContent = 'Rate & comment ▴';
            } else {
              panel.hidden = !panel.hidden;
              toggle.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
              toggle.textContent = panel.hidden ? 'Rate & comment ▾' : 'Rate & comment ▴';
            }
          });
        }
      })(boxes[i]);
    }
    var lensChips = document.querySelectorAll('.edu-lens-chip');
    for (var l = 0; l < lensChips.length; l++) {
      lensChips[l].addEventListener('click', function () { applyLens(this); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
`;
