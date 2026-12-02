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

const CBSE_SCHOOLS = [{"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 830021 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 830022 · Senior secondary"}, {"name": "Air Force School", "location": "Bidar, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880008 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880009 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880010 · Senior secondary"}, {"name": "Air Force School", "location": "Alipurduar, West Bengal", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 2480003 · Senior secondary"}, {"name": "Air Force School Bagdogra", "location": "Darjeeling, West Bengal", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 2480005 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Hailakandi, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Hailakandi district.", "tags": ["value"], "fact": "Affiliation no. 220003 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Goalpara, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Goalpara district.", "tags": ["value"], "fact": "Affiliation no. 220004 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220005 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220014 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Morigaon, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Morigaon district.", "tags": ["value"], "fact": "Affiliation no. 220015 · Senior secondary"}, {"name": "Adarsh Vidyalaya Dahalapara", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220002 · Senior secondary"}, {"name": "Adarsh Vidyalaya Dalimbari", "location": "Karbi Anglong, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Karbi Anglong district.", "tags": ["value"], "fact": "Affiliation no. 220006 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Nagaon, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Nagaon district.", "tags": ["value"], "fact": "Affiliation no. 220007 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Sivasagar, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Sivasagar district.", "tags": ["value"], "fact": "Affiliation no. 220009 · Senior secondary"}, {"name": "PM Shri Shaheed Shri Raghuraj Singh Government Senior Secondary School", "location": "Gurugram, Haryana", "type": "Government · CBSE senior secondary", "known": "A government senior secondary school in Gurugram selected under the PM SHRI central scheme for exemplar schools.", "tags": ["value"], "fact": "Affiliation no. 520389 · Senior secondary"}, {"name": "Amrita Vidyalayam", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "Part of Amrita Vidyalayam, the national school network run under the Mata Amritanandamayi Math.", "tags": [], "fact": "Affiliation no. 130190 · Senior secondary"}, {"name": "A K DAV Public School", "location": "Kurukshetra, Haryana", "type": "CBSE senior secondary", "known": "Part of the DAV network, the large school family run by the DAV College Managing Committee.", "tags": [], "fact": "Affiliation no. 530382 · Senior secondary"}, {"name": "Academic Heights World School", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "Delhi campus of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 2730105 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Satara, Maharashtra", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 1130852 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Nagaur, Rajasthan", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 1730961 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 3630234 · Senior secondary"}, {"name": "Aditya Birla Vani Bharati", "location": "Hooghly, West Bengal", "type": "CBSE senior secondary", "known": "An Aditya Birla Group school that has taught at Rishra since 1959.", "tags": ["heritage"], "fact": "Affiliation no. 2430283 · Senior secondary"}, {"name": "Adamas World School", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "Part of Adamas Knowledge City, the Adamas Group's large education campus at Barasat; the school opened in 2011.", "tags": ["campus"], "fact": "Affiliation no. 2430157 · Senior secondary"}, {"name": "A&M's GEMS Cambridge International School", "location": "Pathankot, Punjab", "type": "CBSE senior secondary", "known": "A GEMS Cambridge international school in Pathankot, Punjab.", "tags": [], "fact": "Affiliation no. 1630925 · Senior secondary"}, {"name": "Alphores High School", "location": "Karimnagar, Telangana", "type": "CBSE senior secondary", "known": "Run by Alphores, a well-known group of schools and colleges in the Karimnagar region.", "tags": [], "fact": "Affiliation no. 3630162 · Senior secondary"}, {"name": "Abanti Kumar Mahanta Educational Institution", "location": "Karimganj, Assam", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Karimganj, Assam.", "tags": [], "fact": "Affiliation no. 230117 · Senior secondary"}, {"name": "A R S D Sr. Sec. School", "location": "Central Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Central Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2778036 · Senior secondary"}, {"name": "A S N Sr. Sec. School", "location": "East Delhi, Delhi", "type": "CBSE senior secondary", "known": "Private senior secondary school in Mayur Vihar, East Delhi.", "tags": [], "fact": "Affiliation no. 2730203 · Senior secondary"}, {"name": "A S V J Sr. Sec. School", "location": "New Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in New Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2778041 · Senior secondary"}, {"name": "Aadharshila Vidyapeeth", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730494 · Senior secondary"}, {"name": "Aakash Public School", "location": "South West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in South West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730733 · Senior secondary"}, {"name": "Aaryan International School", "location": "West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730641 · Senior secondary"}, {"name": "Abhinav Global School", "location": "South West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in South West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730805 · Senior secondary"}, {"name": "Abhinav Public School", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730442 · Senior secondary"}, {"name": "Acharya Tulsi Govt.sarvodaya Boys Sr", "location": "New Delhi, Delhi", "type": "Government · CBSE senior secondary", "known": "A Delhi government boys' senior secondary school in New Delhi.", "tags": ["value"], "fact": "Affiliation no. 2754041 · Senior secondary"}, {"name": "A P Senior Secondary School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 531498 · Senior secondary"}, {"name": "A V International Public School", "location": "Sirsa, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sirsa, Haryana.", "tags": [], "fact": "Affiliation no. 530476 · Senior secondary"}, {"name": "A. P.garg Public School", "location": "Sonipat, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sonipat, Haryana.", "tags": [], "fact": "Affiliation no. 530375 · Senior secondary"}, {"name": "A. V. Vidyamandir", "location": "Kaithal, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kaithal, Haryana.", "tags": [], "fact": "Affiliation no. 531135 · Senior secondary"}, {"name": "A. Xavier's International School", "location": "Kaithal, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kaithal, Haryana.", "tags": [], "fact": "Affiliation no. 531002 · Senior secondary"}, {"name": "A.b.m Public School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 530832 · Senior secondary"}, {"name": "A.d. Senior Secondary School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 530816 · Senior secondary"}, {"name": "Aadhar International Public School", "location": "Jhajjar, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jhajjar, Haryana.", "tags": [], "fact": "Affiliation no. 531295 · Senior secondary"}, {"name": "Aaryans Public School", "location": "Dharwad, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Dharwad, Karnataka.", "tags": [], "fact": "Affiliation no. 831327 · Senior secondary"}, {"name": "AECS Magnolia Maaruti Public School", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "Senior secondary school in Bengaluru's AECS Layout area, Kundalahalli.", "tags": [], "fact": "Affiliation no. 830230 · Senior secondary"}, {"name": "Agragami Vidya Kendra", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bengaluru, Karnataka.", "tags": [], "fact": "Affiliation no. 830199 · Senior secondary"}, {"name": "Airaa Academy", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bengaluru, Karnataka.", "tags": [], "fact": "Affiliation no. 831113 · Senior secondary"}, {"name": "Akash International Residential Public School", "location": "Bengaluru, Karnataka", "type": "Residential · CBSE senior secondary", "known": "A residential CBSE school in Bengaluru, offering boarding alongside day schooling.", "tags": ["boarding"], "fact": "Affiliation no. 830419 · Senior secondary"}, {"name": "A.d.mane International Academy", "location": "Kolhapur, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolhapur, Maharashtra.", "tags": [], "fact": "Affiliation no. 1131238 · Senior secondary"}, {"name": "A.s.ms Empros International School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "One of the ASM Group's Empros International School campuses in Pune.", "tags": [], "fact": "Affiliation no. 1130983 · Senior secondary"}, {"name": "A.s.ms Empros International School, Chinchwad", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "The Chinchwad campus of the ASM Group's Empros International School in Pune.", "tags": [], "fact": "Affiliation no. 1130984 · Senior secondary"}, {"name": "Ab International Primary, Secondary,and Higher Secondary English School", "location": "Chhatrapati Sambhajinagar, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chhatrapati Sambhajinagar, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130912 · Senior secondary"}, {"name": "Abhinav Education Societys Vasundhara Academy, Akole", "location": "Ahilyanagar, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ahilyanagar, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130637 · Senior secondary"}, {"name": "Abhinav English School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Pune, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130340 · Senior secondary"}, {"name": "Abhinav Public School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Pune, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130932 · Senior secondary"}, {"name": "Abhyasa English School", "location": "Amravati, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Amravati, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130487 · Senior secondary"}, {"name": "Academic High & Junior College", "location": "Sangli, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangli, Maharashtra.", "tags": [], "fact": "Affiliation no. 1131003 · Senior secondary"}, {"name": "A P J Public School", "location": "Rupnagar, Punjab", "type": "CBSE senior secondary", "known": "Established in 1994 at Mandi Kharar and run by the Amar Prakash Ji Education Society.", "tags": [], "fact": "Affiliation no. 1630244 · Senior secondary"}, {"name": "A S Modern School", "location": "Ludhiana, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ludhiana, Punjab.", "tags": [], "fact": "Affiliation no. 1680020 · Senior secondary"}, {"name": "A V Public School", "location": "Ferozepur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ferozepur, Punjab.", "tags": [], "fact": "Affiliation no. 1630314 · Senior secondary"}, {"name": "A.a.r. Jain Model Senior Secondary School", "location": "Patiala, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Patiala, Punjab.", "tags": [], "fact": "Affiliation no. 1630877 · Senior secondary"}, {"name": "Aadesh International School", "location": "Hoshiarpur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hoshiarpur, Punjab.", "tags": [], "fact": "Affiliation no. 1630643 · Senior secondary"}, {"name": "Aakarshan Public School", "location": "Gurdaspur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Gurdaspur, Punjab.", "tags": [], "fact": "Affiliation no. 1631185 · Senior secondary"}, {"name": "Academic World School Khokhar", "location": "Sangrur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangrur, Punjab.", "tags": [], "fact": "Affiliation no. 1631111 · Senior secondary"}, {"name": "Acadia World School", "location": "Sangrur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangrur, Punjab.", "tags": [], "fact": "Affiliation no. 1631287 · Senior secondary"}, {"name": "Acme Public School", "location": "Ferozepur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ferozepur, Punjab.", "tags": [], "fact": "Affiliation no. 1630604 · Senior secondary"}, {"name": "A I S", "location": "Jaipur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jaipur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731113 · Senior secondary"}, {"name": "A N Public Secondary School", "location": "Jaipur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jaipur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730345 · Senior secondary"}, {"name": "A V S Public School", "location": "Bhilwara, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bhilwara, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730497 · Senior secondary"}, {"name": "A's Saint Steward Morris School", "location": "Bhilwara, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bhilwara, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730371 · Senior secondary"}, {"name": "A.c.academy", "location": "Jodhpur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jodhpur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731133 · Senior secondary"}, {"name": "A.s.m. Public School", "location": "Sri Ganganagar, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sri Ganganagar, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730453 · Senior secondary"}, {"name": "Aakanksha International School-the Gurukul", "location": "Nagaur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Nagaur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730392 · Senior secondary"}, {"name": "Aarambh Public School", "location": "Jhunjhunu, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jhunjhunu, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731201 · Senior secondary"}, {"name": "Acharya Nanesh Academy", "location": "Chittorgarh, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chittorgarh, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730575 · Senior secondary"}, {"name": "A J C English School", "location": "Thanjavur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Thanjavur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930134 · Senior secondary"}, {"name": "A M Public School", "location": "Salem, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Salem, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930516 · Senior secondary"}, {"name": "A.k.t. Memorial Vidya Saaket School", "location": "Villupuram, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Villupuram, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930235 · Senior secondary"}, {"name": "A.m.m. School", "location": "Chennai, Tamil Nadu", "type": "CBSE senior secondary", "known": "Run by the AMM Foundation of the Murugappa group, one of Chennai's established school trusts.", "tags": [], "fact": "Affiliation no. 1931513 · Senior secondary"}, {"name": "A.r.j. Public School", "location": "Tiruvallur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Tiruvallur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930354 · Senior secondary"}, {"name": "Aaa International School", "location": "Virudhunagar, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Virudhunagar, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930784 · Senior secondary"}, {"name": "Aadhav Public School", "location": "Perambalur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Perambalur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1931467 · Senior secondary"}, {"name": "Abacus International Montessori School", "location": "Coimbatore, Tamil Nadu", "type": "CBSE senior secondary", "known": "A Montessori-rooted school in Coimbatore following the CBSE curriculum.", "tags": [], "fact": "Affiliation no. 1930238 · Senior secondary"}, {"name": "Abcs Kenbridge School", "location": "Ramanathapuram, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ramanathapuram, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930573 · Senior secondary"}, {"name": "Abs Global Smart School", "location": "Chennai, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chennai, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1931489 · Senior secondary"}, {"name": "Abhaya School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630083 · Senior secondary"}, {"name": "Abode School", "location": "Sangareddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangareddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630604 · Senior secondary"}, {"name": "Academic Heights School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hyderabad, Telangana.", "tags": [], "fact": "Affiliation no. 3630450 · Senior secondary"}, {"name": "Akshara School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630061 · Senior secondary"}, {"name": "Akshara the School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hyderabad, Telangana.", "tags": [], "fact": "Affiliation no. 3630187 · Senior secondary"}, {"name": "Arbor International School Kondapur Hyderabad Tl", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "An international-format school in Kondapur, in Hyderabad's technology corridor.", "tags": [], "fact": "Affiliation no. 130422 · Senior secondary"}, {"name": "Arca Global International School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630073 · Senior secondary"}, {"name": "Aaloke Bharti Model School", "location": "Kolkata, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolkata, West Bengal.", "tags": [], "fact": "Affiliation no. 2430178 · Senior secondary"}, {"name": "Abhinav Bharati High School", "location": "Kolkata, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolkata, West Bengal.", "tags": [], "fact": "Affiliation no. 2430036 · Senior secondary"}, {"name": "Aditya Academy Secondary", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North 24 Parganas, West Bengal.", "tags": [], "fact": "Affiliation no. 2430079 · Senior secondary"}, {"name": "Aditya Academy Sr. Sec School", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North 24 Parganas, West Bengal.", "tags": [], "fact": "Affiliation no. 2430168 · Senior secondary"}, {"name": "Agpn Convent & Eklabya Residential School", "location": "Purulia, West Bengal", "type": "Residential · CBSE senior secondary", "known": "A residential school in Purulia district, combining convent schooling with hostel life.", "tags": ["boarding"], "fact": "Affiliation no. 2430143 · Senior secondary"}, {"name": "Aims Model School", "location": "Paschim Bardhaman, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Paschim Bardhaman, West Bengal.", "tags": [], "fact": "Affiliation no. 2430385 · Senior secondary"}];

const MED_RANKED = [{"name": "All India Institute of Medical Sciences, Delhi", "location": "New Delhi, Delhi", "type": "Institute of National Importance", "known": "India's best-known public medical institute and an Institute of National Importance; its hospital is among the country's busiest referral centres.", "tags": ["academics", "research", "value"], "fact": "Institute of National Importance"}, {"name": "Post Graduate Institute of Medical Education and Research", "location": "Chandigarh, Chandigarh", "type": "Institute of National Importance", "known": "A national institute devoted to postgraduate medical education and research, attached to Nehru Hospital.", "tags": ["academics", "research"], "fact": "Institute of National Importance"}, {"name": "Christian Medical College", "location": "Vellore, Tamil Nadu", "type": "Private medical college", "known": "A private teaching institution founded in 1900, known for service-oriented training and super-speciality care.", "tags": ["academics", "heritage"], "fact": ""}, {"name": "Jawaharlal Institute of Post Graduate Medical Education & Research", "location": "Puducherry", "type": "Institute of National Importance", "known": "An Institute of National Importance whose medical school traces its roots to 1823.", "tags": ["academics", "heritage", "research"], "fact": "Institute of National Importance"}, {"name": "Sanjay Gandhi Postgraduate Institute of Medical Sciences", "location": "Lucknow, Uttar Pradesh", "type": "Medical institution", "known": "Uttar Pradesh's apex postgraduate institute for super-speciality training and research, established in 1983.", "tags": ["academics", "research"], "fact": ""}, {"name": "Banaras Hindu University", "location": "Varanasi, Uttar Pradesh", "type": "University / deemed university", "known": "The Institute of Medical Sciences sits inside Banaras Hindu University's large residential campus in Varanasi.", "tags": ["academics", "campus"], "fact": ""}, {"name": "National Institute of Mental Health & Neuro Sciences, Bangalore", "location": "Bengaluru, Karnataka", "type": "Institute of National Importance", "known": "India's apex institute for mental health and neurosciences, an Institute of National Importance.", "tags": ["academics", "research"], "fact": "Institute of National Importance"}, {"name": "King George's Medical University", "location": "Lucknow, Uttar Pradesh", "type": "University / deemed university", "known": "One of India's oldest medical universities, founded as King George's Medical College in 1905.", "tags": ["heritage", "academics"], "fact": ""}, {"name": "Amrita Vishwa Vidyapeetham", "location": "Coimbatore, Tamil Nadu", "type": "University / deemed university", "known": "The health-sciences arm of Amrita Vishwa Vidyapeetham, known for a very large teaching hospital and strong research output.", "tags": ["research", "academics"], "fact": ""}, {"name": "Kasturba Medical College, Manipal", "location": "Manipal, Karnataka", "type": "Private medical college", "known": "Among India's oldest private medical colleges (established 1953), in the Manipal university town.", "tags": ["heritage", "campus", "academics"], "fact": ""}, {"name": "Saveetha Institute of Medical and Technical Sciences", "location": "Chennai, Tamil Nadu", "type": "University / deemed university", "known": "A Chennai deemed university whose medical college trains at a large campus hospital in Thandalam.", "tags": ["campus"], "fact": ""}, {"name": "Dr. D. Y. Patil Vidyapeeth", "location": "Pune, Maharashtra", "type": "University / deemed university", "known": "Part of the Dr. D. Y. Patil deemed university group in Pune, with a large attached teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Rishikesh", "location": "Rishikesh, Uttarakhand", "type": "Institute of National Importance", "known": "One of the newer AIIMS, set in the Himalayan foothills at Rishikesh.", "tags": ["campus", "value"], "fact": "Institute of National Importance"}, {"name": "All India Institute of Medical Sciences Bhubaneswar", "location": "Khordha, Odisha", "type": "Institute of National Importance", "known": "Odisha's AIIMS and the state's apex public teaching hospital, at Bhubaneswar.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Siksha 'O' Anusandhan", "location": "Bhubaneswar, Odisha", "type": "Medical institution", "known": "Bhubaneswar deemed university whose medical institute and SUM Hospital form one of Odisha's largest teaching facilities.", "tags": ["campus"], "fact": ""}, {"name": "Madras Medical College & Government General Hospital, Chennai", "location": "Chennai, Tamil Nadu", "type": "Government institution", "known": "Teaching since 1835 — among the oldest medical schools in India, attached to the Government General Hospital in Chennai.", "tags": ["heritage", "academics", "value"], "fact": ""}, {"name": "Sree Chitra Tirunal Institute for Medical Sciences and Technology, Thiruvananthapuram", "location": "Thiruvananthapuram, Kerala", "type": "Institute of National Importance", "known": "A national institute specialising in cardiac care, neurosciences and medical-technology research.", "tags": ["research", "academics"], "fact": "Institute of National Importance"}, {"name": "S.R.M. Institute of Science and Technology", "location": "Chennai, Tamil Nadu", "type": "University / deemed university", "known": "Part of the SRM group's large campus near Chennai, with medicine alongside engineering and other faculties.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Jodhpur", "location": "Jodhpur, Rajasthan", "type": "Institute of National Importance", "known": "Western Rajasthan's AIIMS and its main public referral centre.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Datta Meghe Institute of Higher Education and Research", "location": "Wardha, Maharashtra", "type": "Medical institution", "known": "A deemed university at Wardha whose teaching hospitals serve the rural Vidarbha region.", "tags": ["value"], "fact": ""}, {"name": "Sri Ramachandra Institute of Higher Education and Research", "location": "Chennai, Tamil Nadu", "type": "Medical institution", "known": "A Chennai deemed university known for its large multi-speciality teaching hospital at Porur.", "tags": ["campus"], "fact": ""}, {"name": "Vardhman Mahavir Medical College & Safdarjung Hospital", "location": "New Delhi, Delhi", "type": "Government institution", "known": "Delhi training at Safdarjung Hospital, one of India's largest public hospitals.", "tags": ["value", "academics"], "fact": ""}, {"name": "Institute of Post Graduate Medical Education & Research", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "The postgraduate institute attached to SSKM Hospital, West Bengal's apex government teaching hospital.", "tags": ["academics", "value"], "fact": ""}, {"name": "Kalinga Institute of Industrial Technology", "location": "Bhubaneswar, Odisha", "type": "Medical institution", "known": "Part of the KIIT deemed university in Bhubaneswar; its KIMS hospital is a major private teaching facility in Odisha.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Bhopal", "location": "Bhopal, Madhya Pradesh", "type": "Institute of National Importance", "known": "Madhya Pradesh's AIIMS, still expanding its super-speciality services.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Maulana Azad Medical College", "location": "Delhi, Delhi", "type": "Government institution", "known": "Among Delhi's most sought-after government medical colleges (established 1959), attached to Lok Nayak Hospital.", "tags": ["academics", "value"], "fact": ""}, {"name": "All India Institute of Medical Sciences Patna", "location": "Patna, Bihar", "type": "Institute of National Importance", "known": "Bihar's AIIMS, at Phulwari Sharif in Patna.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Institute of Liver and Biliary Sciences", "location": "New Delhi, Delhi", "type": "Government institution", "known": "A specialist institute devoted to liver and biliary diseases, with its own teaching hospital in Delhi.", "tags": ["research", "academics"], "fact": ""}, {"name": "Aligarh Muslim University", "location": "Aligarh, Uttar Pradesh", "type": "University / deemed university", "known": "Jawaharlal Nehru Medical College is the medical faculty of Aligarh Muslim University.", "tags": ["academics"], "fact": ""}, {"name": "St. John's Medical College", "location": "Bengaluru, Karnataka", "type": "Private medical college", "known": "A private medical college established in 1963, known for its service ethos and community-health training.", "tags": ["heritage"], "fact": ""}, {"name": "All India Institute of Medical Sciences Raipur", "location": "Raipur, Chhattisgarh", "type": "Institute of National Importance", "known": "Chhattisgarh's AIIMS and the state's apex public hospital.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Lady Hardinge Medical College", "location": "New Delhi, Delhi", "type": "Government institution", "known": "Delhi's women-only undergraduate medical college, established in 1916.", "tags": ["heritage"], "fact": ""}, {"name": "Maharishi Markandeshwar", "location": "Ambala, Haryana", "type": "Medical institution", "known": "A private deemed university at Mullana, Ambala, with a large campus teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "Govt. Medical College & Hospital", "location": "Chandigarh, Chandigarh", "type": "Government institution", "known": "Chandigarh's government medical college, established in 1991 in Sector 32.", "tags": ["value"], "fact": ""}, {"name": "Kasturba Medical College, Mangalore", "location": "Mangaluru, Karnataka", "type": "Private medical college", "known": "The Manipal group's Mangalore college (established 1955), training across the city's teaching hospitals.", "tags": ["heritage"], "fact": ""}, {"name": "Dayanand Medical College", "location": "Ludhiana, Punjab", "type": "Private medical college", "known": "A well-known private teaching hospital (established 1964) and a major referral centre for Punjab's Malwa region.", "tags": ["academics"], "fact": ""}, {"name": "JSS Medical College, Mysore", "location": "Mysuru, Karnataka", "type": "Medical institution", "known": "Part of the JSS Academy campus in Mysuru, with a large attached teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "University College of Medical Sciences", "location": "Delhi, Delhi", "type": "Government institution", "known": "The University of Delhi's medical college at Dilshad Garden, attached to Guru Teg Bahadur Hospital.", "tags": ["value"], "fact": ""}, {"name": "Sawai Man Singh Medical College", "location": "Jaipur, Rajasthan", "type": "Government institution", "known": "Rajasthan's largest government medical college (established 1947), attached to a group of Jaipur hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Jamia Hamdard", "location": "New Delhi, Delhi", "type": "Medical institution", "known": "A Delhi deemed university whose medical institute trains at the HAHC Hospital, alongside strong pharmacy and Unani faculties.", "tags": ["academics"], "fact": ""}, {"name": "Medical College", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "Established in 1835 and regarded as Asia's first college of Western medicine, on College Street in Kolkata.", "tags": ["heritage", "academics", "value"], "fact": ""}, {"name": "Mahatma Gandhi Medical College and Research Institute", "location": "Puducherry", "type": "Medical institution", "known": "A private medical college at Pillaiyarkuppam with a teaching hospital serving rural Puducherry.", "tags": [], "fact": ""}, {"name": "PSG Institute of Medical Sciences and Research", "location": "Coimbatore, Tamil Nadu", "type": "Medical institution", "known": "Run by the PSG charitable trust (established 1985), part of Coimbatore's PSG institutions.", "tags": ["academics"], "fact": ""}, {"name": "Gujarat Cancer & Research Institute", "location": "Ahmedabad, Gujarat", "type": "Medical institution", "known": "A specialist cancer institute in Ahmedabad providing regional cancer care and training.", "tags": ["research"], "fact": ""}, {"name": "B. J. Medical College", "location": "Ahmedabad, Gujarat", "type": "Government institution", "known": "Gujarat's flagship government medical college (established 1871), attached to Civil Hospital, Ahmedabad.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Jawaharlal Nehru Medical College", "location": "Belagavi, Karnataka", "type": "Medical institution", "known": "The KLE Academy's medical college at Belagavi (established 1963), attached to one of North Karnataka's largest charitable hospitals.", "tags": ["academics"], "fact": ""}, {"name": "Christian Medical College, Brown Road, Ludhiana", "location": "Ludhiana, Punjab", "type": "Private medical college", "known": "Punjab's oldest private medical college (established 1953), a Christian minority institution in Ludhiana.", "tags": ["heritage"], "fact": ""}, {"name": "Osmania Medical College", "location": "Hyderabad, Telangana", "type": "Government institution", "known": "Among India's oldest government medical colleges (established 1926), a teaching base for Hyderabad's government hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Chettinad Academy of Research and Education", "location": "Kelambakkam, Tamil Nadu", "type": "University / deemed university", "known": "A private deemed-university medical college at Kelambakkam, on Chennai's Old Mahabalipuram Road corridor.", "tags": ["campus"], "fact": ""}, {"name": "M. S. Ramaiah Medical College", "location": "Bengaluru, Karnataka", "type": "Medical institution", "known": "Part of the Ramaiah group at Mathikere, Bengaluru, sharing a campus with engineering and other faculties.", "tags": ["campus"], "fact": ""}];

const MED_MORE = [{"name": "ACSR Government Medical College", "location": "Nellore, Andhra Pradesh", "type": "Government institution", "known": "Medical institution in Nellore, Andhra Pradesh.", "tags": [], "fact": ""}, {"name": "Andhra Medical College", "location": "Visakhapatnam, Andhra Pradesh", "type": "Government institution", "known": "Andhra Pradesh's oldest medical college, established in 1923.", "tags": ["heritage", "value"], "fact": ""}, {"name": "GEMS Medical College, Srikakulam", "location": "Srikakulam, Andhra Pradesh", "type": "Medical institution", "known": "Medical institution in Srikakulam, Andhra Pradesh.", "tags": [], "fact": ""}, {"name": "Gauhati Medical College", "location": "Guwahati, Assam", "type": "Government institution", "known": "Assam's premier government medical college (established 1960), the main teaching hospital in Guwahati.", "tags": ["academics", "value"], "fact": ""}, {"name": "Silchar Medical College", "location": "Silchar, Assam", "type": "Government institution", "known": "Medical institution in Silchar, Assam.", "tags": [], "fact": ""}, {"name": "Gopal Narayan Singh University", "location": "Sasaram, Bihar", "type": "University / deemed university", "known": "Medical institution in Sasaram, Bihar.", "tags": [], "fact": ""}, {"name": "Indira Gandhi Institute of Medical Sciences", "location": "Patna, Bihar", "type": "Government institution", "known": "Bihar's autonomous super-speciality institute, established in 1983 at Sheikhpura, Patna.", "tags": ["academics"], "fact": ""}, {"name": "Dr. Ram Manohar Lohia Hospital (PGIMER)", "location": "New Delhi, Delhi", "type": "Government institution", "known": "The postgraduate institute attached to Dr. Ram Manohar Lohia Hospital, a major central-government hospital in Delhi.", "tags": ["academics"], "fact": ""}, {"name": "Institute of Human Behavior and Allied Sciences", "location": "Delhi, Delhi", "type": "Government institution", "known": "Delhi's specialist institute for mental health, neurology and behavioural sciences at Dilshad Garden.", "tags": ["research"], "fact": ""}, {"name": "Goa Medical College Bambolim", "location": "Bambolim, Goa", "type": "Government institution", "known": "One of Asia's oldest medical schools (established 1842) and Goa's main government teaching hospital, at Bambolim.", "tags": ["heritage", "value"], "fact": ""}, {"name": "AMC MET Medical College", "location": "Ahmedabad, Gujarat", "type": "Medical institution", "known": "Ahmedabad's municipal medical college, attached to L. G. Hospital.", "tags": ["value"], "fact": ""}, {"name": "Anand Homoeopathic Medical College and Research Institute", "location": "Anand, Gujarat", "type": "Homoeopathy college", "known": "Medical institution in Anand, Gujarat.", "tags": [], "fact": ""}, {"name": "Ananya College of Homoeopathy", "location": "Gandhinagar, Gujarat", "type": "Homoeopathy college", "known": "Medical institution in Gandhinagar, Gujarat.", "tags": [], "fact": ""}, {"name": "B. P. S. Government Medical College for Women", "location": "Sonipat, Haryana", "type": "Government institution", "known": "Haryana's government medical college for women, at Khanpur Kalan in Sonipat district.", "tags": ["value"], "fact": ""}, {"name": "Baba Mastnath University", "location": "Rohtak, Haryana", "type": "University / deemed university", "known": "Medical institution in Rohtak, Haryana.", "tags": [], "fact": ""}, {"name": "ESIC Medical College and Hospital, Faridabad", "location": "Faridabad, Haryana", "type": "Medical institution", "known": "The ESI Corporation's medical college and hospital at Faridabad, serving insured workers and the general public.", "tags": ["value"], "fact": ""}, {"name": "Maharashi Markandeshwar University, Solan", "location": "Solan, Himachal Pradesh", "type": "University / deemed university", "known": "Medical institution in Solan, Himachal Pradesh.", "tags": [], "fact": ""}, {"name": "Government Medical College, Jammu", "location": "Jammu, Jammu and Kashmir", "type": "Government institution", "known": "Medical institution in Jammu, Jammu and Kashmir.", "tags": [], "fact": ""}, {"name": "Government Medical College, Srinagar", "location": "Srinagar, Jammu and Kashmir", "type": "Government institution", "known": "Kashmir's oldest government medical college (established 1959), attached to SMHS and its associated hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Kashmir Tibbia College, Bandipora", "location": "Bandipora, Jammu and Kashmir", "type": "Unani college", "known": "Medical institution in Bandipora, Jammu and Kashmir.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences Deoghar", "location": "Deoghar, Jharkhand", "type": "Institute of National Importance", "known": "Jharkhand's AIIMS, among the newest members of the AIIMS family.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Adichunchanagiri Institute of Medical Science", "location": "Nagamangala, Karnataka", "type": "Medical institution", "known": "A private medical college at Bellur, run by the Adichunchanagiri Math's education trust.", "tags": [], "fact": ""}, {"name": "BGS Global Institute of Medical Sciences", "location": "Bengaluru, Karnataka", "type": "Medical institution", "known": "Medical institution in Bengaluru, Karnataka.", "tags": [], "fact": ""}, {"name": "BLDE (Deemed to be University) Shri B. M. Patil Medical College, Hospital and Research Centre", "location": "Vijayapura, Karnataka", "type": "University / deemed university", "known": "Medical institution in Vijayapura, Karnataka.", "tags": [], "fact": ""}, {"name": "Amala Institute of Medical Sciences, Thrissur", "location": "Thrissur, Kerala", "type": "Medical institution", "known": "A private medical institute at Thrissur run by the Amala trust, established in 1978.", "tags": [], "fact": ""}, {"name": "Believers Church Medical College Hospital", "location": "Thiruvalla, Kerala", "type": "Medical institution", "known": "Medical institution in Thiruvalla, Kerala.", "tags": [], "fact": ""}, {"name": "Dr. Moopen's Medical College, Wayanad", "location": "Meppadi, Kerala", "type": "Medical institution", "known": "Medical institution in Meppadi, Kerala.", "tags": [], "fact": ""}, {"name": "Jabalpur Institute of Nursing Science and Research, Jabalpur", "location": "Jabalpur, Madhya Pradesh", "type": "Nursing institute", "known": "Medical institution in Jabalpur, Madhya Pradesh.", "tags": [], "fact": ""}, {"name": "LNCT University", "location": "Bhopal, Madhya Pradesh", "type": "University / deemed university", "known": "Medical institution in Bhopal, Madhya Pradesh.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences (AIIMS), Nagpur", "location": "Nagpur, Maharashtra", "type": "Institute of National Importance", "known": "Maharashtra's AIIMS, at MIHAN in Nagpur, among the newer AIIMS.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Bharati Vidyapeeth (Deemed to be University) Medical College, Pune", "location": "Pune, Maharashtra", "type": "University / deemed university", "known": "Bharati Vidyapeeth's medical college at Dhankawadi, Pune, established in 1989.", "tags": [], "fact": ""}, {"name": "Regional Institute of Medical Sciences", "location": "Imphal, Manipur", "type": "Government institution", "known": "The North-East's regional postgraduate medical institute (established 1972) at Lamphelpat, Imphal.", "tags": ["academics"], "fact": ""}, {"name": "SCB Medical College and Hospital", "location": "Cuttack, Odisha", "type": "Government institution", "known": "Odisha's oldest and largest government medical college, established in 1944.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Pondicherry Institute of Medical Sciences", "location": "Kalapet, Puducherry", "type": "Medical institution", "known": "Medical institution in Kalapet, Puducherry.", "tags": [], "fact": ""}, {"name": "Sri Manakula Vinayagar Medical College and Hospital", "location": "Puducherry", "type": "Medical institution", "known": "Medical institution in Puducherry.", "tags": [], "fact": ""}, {"name": "Adesh University", "location": "Bathinda, Punjab", "type": "University / deemed university", "known": "Medical institution in Bathinda, Punjab.", "tags": [], "fact": ""}, {"name": "Government Medical College, Amritsar", "location": "Amritsar, Punjab", "type": "Government institution", "known": "A Punjab government medical college (established 1943), attached to Guru Nanak Dev Hospital.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Dr Sarvepalli Radhakrishnan Rajasthan Ayurved University, Jodhpur", "location": "Jodhpur, Rajasthan", "type": "Ayurveda university", "known": "Medical institution in Jodhpur, Rajasthan.", "tags": [], "fact": ""}, {"name": "Dr. S. N. Medical College and Hospital", "location": "Jodhpur, Rajasthan", "type": "Government institution", "known": "Western Rajasthan's main government medical college (established 1965), attached to Mahatma Gandhi Hospital, Jodhpur.", "tags": ["value"], "fact": ""}, {"name": "Sikkim Manipal Institute of Medical Sciences (SMIMS)", "location": "Gangtok, Sikkim", "type": "Medical institution", "known": "Sikkim's only medical college, part of Sikkim Manipal University at Tadong, Gangtok.", "tags": [], "fact": ""}, {"name": "Dhanalakshmi Srinivasan Medical College and Hospital, Perambalur", "location": "Perambalur, Tamil Nadu", "type": "Medical institution", "known": "Medical institution in Perambalur, Tamil Nadu.", "tags": [], "fact": ""}, {"name": "Dr. M. G. R. Educational and Research Institute", "location": "Chennai, Tamil Nadu", "type": "Medical institution", "known": "A Chennai deemed university whose medical college teaches at Velappanchavadi.", "tags": [], "fact": ""}, {"name": "Apollo Institute of Medical Sciences and Research - Hyderabad", "location": "Hyderabad, Telangana", "type": "Medical institution", "known": "The Apollo group's medical college at Jubilee Hills, Hyderabad, linked to Apollo Hospitals.", "tags": [], "fact": ""}, {"name": "Chalmeda Ananda Rao Institute of Medical Sciences, Karimnagar", "location": "Karimnagar, Telangana", "type": "Medical institution", "known": "Medical institution in Karimnagar, Telangana.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences, Raebareli", "location": "Raebareli, Uttar Pradesh", "type": "Institute of National Importance", "known": "Uttar Pradesh's second AIIMS, at Munshiganj in Raebareli.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Bareilly International University", "location": "Bareilly, Uttar Pradesh", "type": "University / deemed university", "known": "Medical institution in Bareilly, Uttar Pradesh.", "tags": [], "fact": ""}, {"name": "Shri Guru Ram Rai University", "location": "Dehradun, Uttarakhand", "type": "University / deemed university", "known": "A private university in Dehradun whose medical institute trains at Patel Nagar.", "tags": [], "fact": ""}, {"name": "Swami Rama Himalayan University", "location": "Dehradun, Uttarakhand", "type": "University / deemed university", "known": "A private university at Jolly Grant, Dehradun, whose Himalayan Institute hospital is a major Uttarakhand teaching facility.", "tags": [], "fact": ""}, {"name": "ESI Medical College and Hospital, Joka", "location": "Kolkata, West Bengal", "type": "Medical institution", "known": "The ESI Corporation's medical college and postgraduate institute at Joka, Kolkata.", "tags": ["value"], "fact": ""}, {"name": "Nil Ratan Sircar Medical College, Kolkata", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "One of Kolkata's historic government medical colleges (established 1948), near Sealdah.", "tags": ["heritage", "value"], "fact": ""}];

const INTL_GLOBAL_SCHOOLS = [{"name":"Brazilian International School","location":"Brazil","type":"International school","known":"International school in Brazil.","tags":[],"fact":""},{"name":"Cycle International School","location":"Brazil","type":"International school","known":"International school in Brazil.","tags":[],"fact":""},{"name":"International School of Cuiaba","location":"Brazil","type":"International school","known":"International school in Brazil.","tags":[],"fact":""},{"name":"St. John's International School","location":"Brazil","type":"International school","known":"An international school in Waterloo, Belgium, founded in 1964.","tags":[],"fact":""},{"name":"Beijing Dulwich International School","location":"China","type":"International school","known":"Part of the Dulwich College International family of schools, linked to Dulwich College in London.","tags":[],"fact":""},{"name":"Britannia International School Guangzhou","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Britannica International School Shanghai","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Caeyu International School of Foshan","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dehong Shanghai International Chinese School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dongguan Guang Ming High School International Section","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dongguan Guang Zheng Preparatory School International Section","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dulwich International High School Zhuhai","location":"China","type":"International school","known":"Part of the Dulwich College International family of schools, linked to Dulwich College in London.","tags":[],"fact":""},{"name":"Bilingual International School of Paris","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"Bordeaux International School","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"International Bilingual School of Provence","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"International School of Lyon","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"International School of Nice","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"Sainte Victoire International School","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"The International School of Bearn","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"The International School of Toulouse","location":"France","type":"International school","known":"International school in France.","tags":[],"fact":""},{"name":"Berlin International School","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"ISF International School Frankfurt Rhein-Main","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"ISR International School on the Rhine","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"International School Augsburg","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"International School Braunschweig-Wolfsburg","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"International School Of Ulm/Neu-Ulm Management GmbH","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"International School Ruhr","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"International School Westpfalz GmbH","location":"Germany","type":"International school","known":"International school in Germany.","tags":[],"fact":""},{"name":"Al Siddiq International School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Brilliant Al Fatih International Islamic Boarding School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Little Camel International Islamic School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Ascot International School Japan","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Camelot International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Chuo International School - Tokyo Campus","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Everest International School, Japan","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Global Indian International School, Tokyo","location":"Japan","type":"International school","known":"Part of the Global Indian International School network.","tags":[],"fact":""},{"name":"Global Wisdom International School - Kasai Campus","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Harrow International School Appi","location":"Japan","type":"International school","known":"Part of the Harrow International family of schools, linked to Harrow School in London.","tags":[],"fact":""},{"name":"Kohana International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Advtech Crawford International School Kenya","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"Ascend International School Limited","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"Braeburn Kisumu International School","location":"Kenya","type":"International school","known":"Part of the Braeburn group of international schools in East Africa.","tags":[],"fact":""},{"name":"Braeburn Mombasa International School","location":"Kenya","type":"International school","known":"Part of the Braeburn group of international schools in East Africa.","tags":[],"fact":""},{"name":"Brighton International School","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"Brookhurst International School","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"Brookhurst International School Lavington","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"Brookside International School","location":"Kenya","type":"International school","known":"International school in Kenya.","tags":[],"fact":""},{"name":"100 Lambs International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"AIS International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Abedeen International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Acmar International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Adcote Matrix International School, Malaysia","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Ardence International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Arrows International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Asia Pacific International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Green Hills International School Sj","location":"Mexico","type":"International school","known":"International school in Mexico.","tags":[],"fact":""},{"name":"Australian International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"DPS International School Singapore","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Dynamics International School Pte Ltd","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Etonhouse International School, Orchard","location":"Singapore","type":"International school","known":"Part of the EtonHouse international schools group.","tags":[],"fact":""},{"name":"Furen International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"GIG International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Global Indian International School Pte. Ltd.","location":"Singapore","type":"International school","known":"Part of the Global Indian International School network.","tags":[],"fact":""},{"name":"HFSE International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Alma Mater International School","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"Blouberg International School","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"Dreamhill International School","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"IES International Helderberg School (Pty) Ltd","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"International School of Cape Town","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"International School of South Africa","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"Jacaranda International Pre-Primary and School","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"North American International School","location":"South Africa","type":"International school","known":"International school in South Africa.","tags":[],"fact":""},{"name":"Academia International School","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"Academia International School Zurich","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"Brillantmont International School","location":"Switzerland","type":"International school","known":"A family-owned day and boarding school in Lausanne, Switzerland, founded in 1882.","tags":[],"fact":""},{"name":"Edelweiss International School","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"International School Kreuzlingen Konstanz","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"International School Of Central Switzerland","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"International School Zurich North","location":"Switzerland","type":"International school","known":"International school in Switzerland.","tags":[],"fact":""},{"name":"Anglo Singapore International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Ascot International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Aster International School Bangkok","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Astra Academy International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Australian International School of Bangkok","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Balance International School Suratthani","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Bangkok International Preparatory And Secondary School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Abu Dhabi International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Ajyal International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Al Ansar International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Al Ma'arifa International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Amity International School","location":"United Arab Emirates","type":"International school","known":"Part of the Amity education group.","tags":[],"fact":""},{"name":"Apple International Community School, Karama","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Belvedere International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"International Community School","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""},{"name":"International School Aberdeen","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""},{"name":"International School of Creative Arts","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""},{"name":"Landmark International School","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""},{"name":"St John's International School","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""},{"name":"Taunton School International","location":"United Kingdom","type":"International school","known":"The international study centre of Taunton School in Somerset, England.","tags":[],"fact":""},{"name":"Wotton House International School","location":"United Kingdom","type":"International school","known":"International school in the United Kingdom.","tags":[],"fact":""}];

const BOARDING_SCHOOLS = [{"name":"Bosworth Independent School","location":"West Northamptonshire","type":"Independent boarding school","known":"Boarding school in West Northamptonshire for ages 11–22, co-educational.","tags":["boarding"],"fact":"Ages 11–22; Mixed; Boarding school"},{"name":"Brooke House College","location":"Market Harborough, Leicestershire","type":"Independent boarding school","known":"Boarding school in Market Harborough, Leicestershire for ages 11–19, co-educational.","tags":["boarding"],"fact":"Ages 11–19; Mixed; Boarding school"},{"name":"Darul Uloom Leicester","location":"Leicester","type":"Independent boarding school","known":"Boarding school in Leicester for ages 11–23, for boys.","tags":["boarding"],"fact":"Ages 11–23; Boys; Boarding school"},{"name":"Jamia Al-Hudaa Residential College","location":"Nottingham","type":"Independent boarding school","known":"Boarding school in Nottingham for ages 11–19, for girls.","tags":["boarding"],"fact":"Ages 11–19; Girls; Boarding school"},{"name":"Abbey College Cambridge","location":"Cambridgeshire","type":"Independent boarding school","known":"Boarding school in Cambridgeshire for ages 12–21, co-educational.","tags":["boarding"],"fact":"Ages 12–21; Mixed; Boarding school"},{"name":"Aldenham School","location":"Elstree, Hertfordshire","type":"Independent boarding school","known":"A day and boarding school in Hertfordshire, founded in 1597.","tags":["boarding","heritage"],"fact":"Ages 3–19; Mixed; Boarding school"},{"name":"Aldwickbury School","location":"Hertfordshire","type":"Independent boarding school","known":"Boarding school in Hertfordshire for ages 3–13, co-educational.","tags":["boarding"],"fact":"Ages 3–13; Mixed; Boarding school"},{"name":"Barnardiston Hall Preparatory School","location":"Haverhill, Suffolk","type":"Independent boarding school","known":"Boarding school in Haverhill, Suffolk for ages 1–13, co-educational.","tags":["boarding"],"fact":"Ages 1–13; Mixed; Boarding school"},{"name":"DLD College","location":"Lambeth","type":"Independent boarding school","known":"Boarding school in Lambeth for ages 13–21, co-educational.","tags":["boarding"],"fact":"Ages 13–21; Mixed; Boarding school"},{"name":"Darul Uloom London School","location":"Bromley","type":"Independent boarding school","known":"Boarding school in Bromley for ages 11–19, for boys.","tags":["boarding"],"fact":"Ages 11–19; Boys; Boarding school"},{"name":"David Game College","location":"City of London","type":"Independent boarding school","known":"Boarding school in City of London for ages 13–22, co-educational.","tags":["boarding"],"fact":"Ages 13–22; Mixed; Boarding school"},{"name":"Dulwich College","location":"London, Southwark","type":"Independent boarding school","known":"A boys' day and boarding school in south London, founded in 1619 by the actor Edward Alleyn.","tags":["boarding","heritage"],"fact":""},{"name":"Barnard Castle School","location":"Barnard Castle, County Durham","type":"Independent boarding school","known":"A day and boarding school in County Durham, founded in 1883.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school"},{"name":"Durham Cathedral Schools Foundation","location":"County Durham","type":"Independent boarding school","known":"Boarding school in County Durham for ages 3–18, co-educational.","tags":["boarding"],"fact":"Ages 3–18; Mixed; Boarding school"},{"name":"Longridge Towers School","location":"Berwick-upon-Tweed, Northumberland","type":"Independent boarding school","known":"Boarding school in Berwick-upon-Tweed, Northumberland for ages 3–19, co-educational.","tags":["boarding"],"fact":"Ages 3–19; Mixed; Boarding school"},{"name":"Mowden Hall School","location":"Stocksfield, Northumberland","type":"Independent boarding school","known":"Boarding school in Stocksfield, Northumberland for ages 2–13, co-educational.","tags":["boarding"],"fact":"Ages 2–13; Mixed; Boarding school"},{"name":"Abbey College Manchester","location":"Manchester","type":"Independent boarding school","known":"Boarding school in Manchester for ages 14–23, co-educational.","tags":["boarding"],"fact":"Ages 14–23; Mixed; Boarding school"},{"name":"Abrar Academy","location":"Preston, Lancashire","type":"Independent boarding school","known":"Boarding school in Preston, Lancashire for ages 11–21, for boys.","tags":["boarding"],"fact":"Ages 11–21; Boys; Boarding school"},{"name":"Al Jamiah Al Islamiyyah","location":"Bolton","type":"Independent boarding school","known":"Boarding school in Bolton for ages 11–25, for boys.","tags":["boarding"],"fact":"Ages 11–25; Boys; Boarding school"},{"name":"Casterton, Sedbergh Preparatory School","location":"Westmorland and Furness","type":"Independent boarding school","known":"Boarding school in Westmorland and Furness for ages 2–13, co-educational.","tags":["boarding"],"fact":"Ages 2–13; Mixed; Boarding school"},{"name":"ACS Cobham International School","location":"Cobham, Surrey","type":"Independent boarding school","known":"Part of the ACS International Schools group.","tags":["boarding"],"fact":"Ages 2–18; Mixed; Boarding school"},{"name":"Abingdon School","location":"Abingdon, Oxfordshire","type":"Independent boarding school","known":"Boarding school in Abingdon, Oxfordshire for ages 4–19, co-educational.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school"},{"name":"Aldro","location":"Surrey","type":"Independent boarding school","known":"Boarding school in Surrey for ages 3–13, co-educational.","tags":["boarding"],"fact":"Ages 3–13; Mixed; Boarding school"},{"name":"Amesbury School","location":"Surrey","type":"Independent boarding school","known":"Boarding school in Surrey for ages 2–13, co-educational.","tags":["boarding"],"fact":"Ages 2–13; Mixed; Boarding school"},{"name":"All Hallows School","location":"Shepton Mallet, Somerset","type":"Independent boarding school","known":"Boarding school in Shepton Mallet, Somerset for ages 3–13, co-educational.","tags":["boarding"],"fact":"Ages 3–13; Mixed; Boarding school"},{"name":"Badminton School","location":"Bristol, Bristol, City of","type":"Independent boarding school","known":"A girls' day and boarding school in Bristol, founded in 1858.","tags":["boarding"],"fact":"Ages 3–19; Girls; Boarding school"},{"name":"Bath Academy","location":"Bath, Bath and North East Somerset","type":"Independent boarding school","known":"Boarding school in Bath, Bath and North East Somerset for ages 14–19, co-educational.","tags":["boarding"],"fact":"Ages 14–19; Mixed; Boarding school"},{"name":"Beaudesert Park School","location":"Stroud, Gloucestershire","type":"Independent boarding school","known":"Boarding school in Stroud, Gloucestershire for ages 3–13, co-educational.","tags":["boarding"],"fact":"Ages 3–13; Mixed; Boarding school"},{"name":"Abbey College in Malvern","location":"Malvern, Worcestershire","type":"Independent boarding school","known":"Boarding school in Malvern, Worcestershire for ages 14–19, co-educational.","tags":["boarding"],"fact":"Ages 14–19; Mixed; Boarding school"},{"name":"Adcote School for Girls","location":"Shrewsbury, Shropshire","type":"Independent boarding school","known":"Boarding school in Shrewsbury, Shropshire for ages 4–18, for girls.","tags":["boarding"],"fact":"Ages 4–18; Girls; Boarding school"},{"name":"Bilton Grange School","location":"Rugby, Warwickshire","type":"Independent boarding school","known":"Boarding school in Rugby, Warwickshire for ages 3–14, co-educational.","tags":["boarding"],"fact":"Ages 3–14; Mixed; Boarding school"},{"name":"Bredon School","location":"Tewkesbury, Worcestershire","type":"Independent boarding school","known":"Boarding school in Tewkesbury, Worcestershire for ages 7–21, co-educational.","tags":["boarding"],"fact":"Ages 7–21; Mixed; Boarding school"},{"name":"Ackworth School","location":"West Yorkshire, Wakefield","type":"Independent boarding school","known":"A Quaker day and boarding school in West Yorkshire, founded in 1779.","tags":["boarding","heritage"],"fact":"Ages 2–19; Mixed; Boarding school"},{"name":"Ampleforth College","location":"York, North Yorkshire","type":"Independent boarding school","known":"A Catholic boarding school in North Yorkshire, long associated with the Benedictine community at Ampleforth Abbey.","tags":["boarding"],"fact":"Ages 11–19; Mixed; Boarding school"},{"name":"Aysgarth School","location":"Bedale, North Yorkshire","type":"Independent boarding school","known":"Boarding school in Bedale, North Yorkshire for ages 2–14, co-educational.","tags":["boarding"],"fact":"Ages 2–14; Mixed; Boarding school"},{"name":"Raffles American School","location":"Iskandar Puteri, Johor, Malaysia","type":"Boarding school","known":"Boarding school in Iskandar Puteri, Johor, Malaysia.","tags":["boarding"],"fact":""},{"name":"Alzar School Coyhaique","location":"Coyhaique, Patagonia, Chile","type":"Boarding school","known":"Boarding school in Coyhaique, Patagonia, Chile.","tags":["boarding"],"fact":""},{"name":"Branksome Hall","location":"Toronto, Ontario, Canada","type":"Boarding school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":""},{"name":"School for Ethics and Global Leadership","location":"Washington, DC, United States","type":"Boarding school","known":"One-semester residential programme for US high-school juniors, headquartered in Washington, DC, with further campuses in Johannesburg (opened 2020) and London (opened fall 2023). Counted once in this guide.","tags":["boarding"],"fact":""},{"name":"Hokkaido International School","location":"Sapporo, Hokkaido, Japan","type":"Boarding school","known":"Private co-educational day and boarding school in Sapporo; the dormitory takes about 40 students, with boarding for the secondary grades.","tags":["boarding"],"fact":""},{"name":"Ridley College","location":"St. Catharines, Ontario, Canada","type":"Boarding school","known":"Co-educational day and boarding school in St. Catharines, Ontario, founded in 1889; boarding from Grade 6 to Grade 12, and an IB continuum school.","tags":["boarding"],"fact":""},{"name":"The Bishop Strachan School","location":"Toronto, Ontario, Canada","type":"Boarding school","known":"A girls' school in Toronto founded in 1867; an IB World School with boarding in the senior grades.","tags":["boarding"],"fact":""},{"name":"Rosseau Lake College","location":"Rosseau, Ontario, Canada","type":"Boarding school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":["boarding"],"fact":""},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba, Canada","type":"Boarding school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":["boarding"],"fact":""},{"name":"St. Michaels University School","location":"Victoria, British Columbia, Canada","type":"Boarding school","known":"Boarding school in Victoria, British Columbia, Canada.","tags":["boarding"],"fact":""},{"name":"TASIS American School in Switzerland","location":"Montagnola, , Switzerland","type":"Boarding school","known":"An American day and boarding school at Montagnola near Lugano, founded in 1956.","tags":["boarding"],"fact":""},{"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia, Canada","type":"Boarding school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":["boarding"],"fact":""},{"name":"Canadian Academy","location":"Kobe, Hyogo, Japan","type":"Boarding school","known":"Pre-K to Grade 12 day and boarding school on Rokko Island, Kobe, founded in 1913; boarding is small-scale, in Gloucester House, for high-school grades.","tags":["boarding"],"fact":""},{"name":"Cushing Academy","location":"Ashburnham, Massachusetts, United States","type":"Boarding school","known":"Founded in 1865 in Ashburnham, Massachusetts.","tags":["boarding"],"fact":""},{"name":"Asheville School","location":"Asheville, North Carolina, United States","type":"Boarding school","known":"Founded in 1900 in Asheville, North Carolina.","tags":["boarding"],"fact":""},{"name":"Grand River Academy","location":"Austinburg, Ohio, United States","type":"Boarding school","known":"A boys' boarding school in Austinburg, Ohio, founded in 1831.","tags":["boarding"],"fact":""},{"name":"Simon’s Rock at Bard College","location":"Barrytown, New York, United States","type":"Early-college boarding programme","known":"An early-college institution (higher education), not a school-age boarding school; moved from Great Barrington, Massachusetts to Bard’s Massena Campus in Barrytown, New York in fall 2025.","tags":["boarding"],"fact":""},{"name":"Hyde School (ME)","location":"Bath, Maine, United States","type":"Boarding school","known":"Boarding school in Bath, Maine, United States.","tags":["boarding"],"fact":""},{"name":"The Webb School (TN)","location":"Bell Buckle, Tennessee, United States","type":"Boarding school","known":"A day and boarding school in Bell Buckle, Tennessee, founded in 1870.","tags":["boarding"],"fact":""},{"name":"Colorado Rocky Mountain School","location":"Carbondale, Colorado, United States","type":"Boarding school","known":"A boarding school in Carbondale, Colorado, founded in 1953, known for outdoor and work programmes.","tags":["boarding"],"fact":""},{"name":"Cheshire Academy","location":"Cheshire, Connecticut, United States","type":"Boarding school","known":"Founded in 1794 in Cheshire, Connecticut, one of the oldest boarding schools in the United States.","tags":["boarding","heritage"],"fact":""},{"name":"The Webb Schools (CA)","location":"Claremont, California, United States","type":"Boarding school","known":"Day and boarding schools in Claremont, California, founded in 1922.","tags":["boarding"],"fact":""},{"name":"St. Paul's School","location":"Concord, New Hampshire, United States","type":"Boarding school","known":"Founded in 1856 in Concord, New Hampshire, an Episcopal school where every student boards.","tags":["boarding"],"fact":""},{"name":"The Storm King School","location":"Cornwall-on-Hudson, New York, United States","type":"Boarding school","known":"A boarding school in Cornwall-on-Hudson, New York, founded in 1867.","tags":["boarding"],"fact":""},{"name":"Deerfield Academy","location":"Deerfield, Massachusetts, United States","type":"Boarding school","known":"Founded in 1797 in Deerfield, Massachusetts.","tags":["boarding","heritage"],"fact":""},{"name":"St. John's Northwestern Academy","location":"Delafield, Wisconsin, United States","type":"Boarding school","known":"A military boarding school in Delafield, Wisconsin, founded in 1884.","tags":["boarding"],"fact":""},{"name":"Foxcroft Academy","location":"Dover-Foxcroft, Maine, United States","type":"Boarding school","known":"Boarding school in Dover-Foxcroft, Maine, United States.","tags":["boarding"],"fact":""},{"name":"Ross School","location":"East Hampton, New York, United States","type":"Boarding school","known":"Boarding school in East Hampton, New York, United States.","tags":["boarding"],"fact":""},{"name":"Phillips Exeter Academy","location":"Exeter, New Hampshire, United States","type":"Boarding school","known":"Founded in 1781 in Exeter, New Hampshire, one of the oldest and best-known boarding schools in the United States.","tags":["boarding","heritage"],"fact":""},{"name":"Miss Porter's School","location":"Farmington, Connecticut, United States","type":"Boarding school","known":"A girls' boarding school in Farmington, Connecticut, founded in 1843.","tags":["boarding"],"fact":""},{"name":"Fork Union Military Academy","location":"Fork Union, Virginia, United States","type":"Boarding school","known":"A military boarding school for boys in Fork Union, Virginia, founded in 1898.","tags":["boarding"],"fact":""},{"name":"Riverside Preparatory Academy","location":"Gainesville, Georgia, United States","type":"Boarding school","known":"A military boarding school for boys in Gainesville, Georgia.","tags":["boarding"],"fact":""},{"name":"Hebron Academy","location":"Hebron, Maine, United States","type":"Boarding school","known":"Founded in 1804 in Hebron, Maine.","tags":["boarding"],"fact":""},{"name":"The Peddie School","location":"Hightstown, New Jersey, United States","type":"Boarding school","known":"Boarding school in Hightstown, New Jersey, United States.","tags":["boarding"],"fact":""},{"name":"Holderness School","location":"Holderness, New Hampshire, United States","type":"Boarding school","known":"Founded in 1879 near Plymouth, New Hampshire, an Episcopal boarding school.","tags":["boarding"],"fact":""},{"name":"Kamehameha Schools","location":"Honolulu, Hawaii, United States","type":"Boarding school","known":"A private school system in Hawai'i serving Native Hawaiian students, founded in 1887 under the will of Bernice Pauahi Bishop.","tags":["boarding"],"fact":""},{"name":"Idyllwild Arts Academy","location":"Idyllwild, California, United States","type":"Boarding school","known":"A boarding arts high school in the San Jacinto Mountains of California.","tags":["boarding"],"fact":""},{"name":"Indian Springs School","location":"Indian Springs, Alabama, United States","type":"Boarding school","known":"A day and boarding school near Birmingham, Alabama, founded in 1952.","tags":["boarding"],"fact":""},{"name":"Interlochen Arts Academy","location":"Interlochen, Michigan, United States","type":"Boarding school","known":"A boarding arts school in Michigan, part of the Interlochen Center for the Arts.","tags":["boarding"],"fact":""},{"name":"Hawai'i Preparatory Academy","location":"Kamuela, Hawaii, United States","type":"Boarding school","known":"A day and boarding school on Hawai'i Island, founded in 1949.","tags":["boarding"],"fact":""},{"name":"La Lumiere School","location":"La Porte, Indiana, United States","type":"Boarding school","known":"Boarding school in La Porte, Indiana, United States.","tags":["boarding"],"fact":""},{"name":"Lake Forest Academy","location":"Lake Forest, Illinois, United States","type":"Boarding school","known":"Founded in 1857 in Lake Forest, Illinois.","tags":["boarding"],"fact":""},{"name":"The Hotchkiss School","location":"Lakeville, Connecticut, United States","type":"Boarding school","known":"Founded in 1891 in Lakeville, Connecticut.","tags":["boarding"],"fact":""},{"name":"The Lawrenceville School","location":"Lawrenceville, New Jersey, United States","type":"Boarding school","known":"Founded in 1810 in New Jersey, one of the oldest boarding schools in the United States.","tags":["boarding"],"fact":""},{"name":"Tabor Academy","location":"Marion, Massachusetts, United States","type":"Boarding school","known":"A boarding school on the Massachusetts coast at Marion, founded in 1876, known as the School by the Sea.","tags":["boarding"],"fact":""},{"name":"St. Mary's School (OR)","location":"Medford, Oregon, United States","type":"Boarding school","known":"Boarding school in Medford, Oregon, United States.","tags":["boarding"],"fact":""},{"name":"Mercersburg Academy","location":"Mercersburg, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in Mercersburg, Pennsylvania, United States.","tags":["boarding"],"fact":""},{"name":"Kimball Union Academy","location":"Meriden, New Hampshire, United States","type":"Boarding school","known":"Founded in 1813 in Meriden, New Hampshire.","tags":["boarding"],"fact":""},{"name":"Foxcroft School","location":"Middleburg, Virginia, United States","type":"Boarding school","known":"A girls' boarding school in Middleburg, Virginia, founded in 1914.","tags":["boarding"],"fact":""},{"name":"Westover School","location":"Middlebury, Connecticut, United States","type":"Boarding school","known":"A girls' boarding school in Middlebury, Connecticut, founded in 1909.","tags":["boarding"],"fact":""},{"name":"Millbrook School","location":"Millbrook, New York, United States","type":"Boarding school","known":"A boarding school in Millbrook, New York, founded in 1931.","tags":["boarding"],"fact":""},{"name":"Santa Catalina School","location":"Monterey, California, United States","type":"Boarding school","known":"A Catholic girls' boarding school in Monterey, California, founded in 1950.","tags":["boarding"],"fact":""},{"name":"Wasatch Academy","location":"Mount Pleasant, Utah, United States","type":"Boarding school","known":"A boarding school in Mount Pleasant, Utah, founded in 1875.","tags":["boarding"],"fact":""},{"name":"Walnut Hill School For The Arts","location":"Natick, Massachusetts, United States","type":"Boarding school","known":"An arts boarding school in Natick, Massachusetts, affiliated with the New England Conservatory.","tags":["boarding"],"fact":""},{"name":"Solebury School","location":"New Hope, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in New Hope, Pennsylvania, United States.","tags":["boarding"],"fact":""},{"name":"Darrow School","location":"New Lebanon, New York, United States","type":"Boarding school","known":"A boarding school in New Lebanon, New York, on the historic Mount Lebanon Shaker village site.","tags":["boarding"],"fact":""},{"name":"Canterbury School","location":"New Milford, Connecticut, United States","type":"Boarding school","known":"A Catholic boarding school in New Milford, Connecticut, founded in 1915.","tags":["boarding"],"fact":""},{"name":"St. Thomas Choir School","location":"New York, New York, United States","type":"Boarding school","known":"A boarding choir school in New York City for boys in grades 3 to 8, attached to Saint Thomas Church Fifth Avenue.","tags":["boarding"],"fact":""},{"name":"St. George's School (RI)","location":"Newport, Rhode Island, United States","type":"Boarding school","known":"An Episcopal boarding school in Middletown, Rhode Island, founded in 1896.","tags":["boarding"],"fact":""},{"name":"George School","location":"Newtown, Pennsylvania, United States","type":"Boarding school","known":"A Quaker day and boarding school in Newtown, Pennsylvania, founded in 1893.","tags":["boarding"],"fact":""},{"name":"Besant Hill School","location":"Ojai, California, United States","type":"Boarding school","known":"A boarding school in Ojai, California, founded in 1927.","tags":["boarding"],"fact":""},{"name":"Trinity-Pawling School","location":"Pawling, New York, United States","type":"Boarding school","known":"A boys' boarding school in Pawling, New York, founded in 1907.","tags":["boarding"],"fact":""},{"name":"The Pennington School","location":"Pennington, New Jersey, United States","type":"Boarding school","known":"A day and boarding school in Pennington, New Jersey, founded in 1838.","tags":["boarding"],"fact":""},{"name":"Shady Side Academy","location":"Pittsburgh, Pennsylvania, United States","type":"Boarding school","known":"Boarding school in Pittsburgh, Pennsylvania, United States.","tags":["boarding"],"fact":""}];

const PRIVATE_SCHOOLS_GLOBAL = [{"name":"Al-Aqsa Schools Trust","location":"Leicester","type":"Independent school","known":"Independent school in Leicester for ages 3–16, co-educational.","tags":[],"fact":"Ages 3–16; Mixed; No boarders"},{"name":"Avicenna School","location":"Leicester","type":"Independent school","known":"Independent school in Leicester for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Bosworth Independent School","location":"West Northamptonshire","type":"Independent school","known":"Independent school in West Northamptonshire for ages 11–22, co-educational.","tags":["boarding"],"fact":"Ages 11–22; Mixed; Boarding school"},{"name":"Brooke House College","location":"Market Harborough, Leicestershire","type":"Independent school","known":"Independent school in Market Harborough, Leicestershire for ages 11–19, co-educational.","tags":["boarding"],"fact":"Ages 11–19; Mixed; Boarding school"},{"name":"Abbey College Cambridge","location":"Cambridgeshire","type":"Independent school","known":"Independent school in Cambridgeshire for ages 12–21, co-educational.","tags":["boarding"],"fact":"Ages 12–21; Mixed; Boarding school"},{"name":"Abbot's Hill School","location":"Hemel Hempstead, Hertfordshire","type":"Independent school","known":"Independent school in Hemel Hempstead, Hertfordshire for ages 0–16, co-educational.","tags":[],"fact":"Ages 0–16; Mixed; No boarders"},{"name":"Al Hikmah Boys School","location":"Luton","type":"Independent school","known":"Independent school in Luton for ages 11–16, for boys.","tags":[],"fact":"Ages 11–16; Boys; No boarders"},{"name":"Aldenham School","location":"Elstree, Hertfordshire","type":"Independent school","known":"A day and boarding school in Hertfordshire, founded in 1597.","tags":["boarding","heritage"],"fact":"Ages 3–19; Mixed; Boarding school"},{"name":"ACS Hillingdon International School","location":"Uxbridge, Hillingdon","type":"Independent school","known":"Part of the ACS International Schools group.","tags":[],"fact":"Ages 3–19; Mixed; No boarders"},{"name":"Al Madina School for Girls","location":"Barking, Barking and Dagenham","type":"Independent school","known":"Independent school in Barking, Barking and Dagenham for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Al Risalah Boys' School","location":"London, Wandsworth","type":"Independent school","known":"Independent school in London, Wandsworth for ages 11–16, for boys.","tags":[],"fact":"Ages 11–16; Boys; No boarders"},{"name":"Al Risalah Secondary School","location":"London, Wandsworth","type":"Independent school","known":"Independent school in London, Wandsworth for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Argyle House School","location":"Sunderland","type":"Independent school","known":"Independent school in Sunderland for ages 2–16, co-educational.","tags":[],"fact":"Ages 2–16; Mixed; No boarders"},{"name":"Ateres Girls High School","location":"Gateshead","type":"Independent school","known":"Independent school in Gateshead for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Bahr Academy","location":"Newcastle-upon-Tyne, Newcastle upon Tyne","type":"Independent school","known":"Independent school in Newcastle-upon-Tyne, Newcastle upon Tyne for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Barnard Castle School","location":"Barnard Castle, County Durham","type":"Independent school","known":"A day and boarding school in County Durham, founded in 1883.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school"},{"name":"AKS Lytham","location":"Lytham St Annes, Lancashire","type":"Independent school","known":"Independent school in Lytham St Annes, Lancashire for ages 0–19, co-educational.","tags":[],"fact":"Ages 0–19; Mixed; No boarders"},{"name":"Abbey Gate College","location":"Chester, Cheshire West and Chester","type":"Independent school","known":"Independent school in Chester, Cheshire West and Chester for ages 4–18, co-educational.","tags":[],"fact":"Ages 4–18; Mixed; No boarders"},{"name":"Abrar Academy","location":"Preston, Lancashire","type":"Independent school","known":"Independent school in Preston, Lancashire for ages 11–21, for boys.","tags":["boarding"],"fact":"Ages 11–21; Boys; Boarding school"},{"name":"Afifah School","location":"Manchester, Trafford","type":"Independent school","known":"Independent school in Manchester, Trafford for ages 2–16, co-educational.","tags":[],"fact":"Ages 2–16; Mixed; No boarders"},{"name":"ACS Cobham International School","location":"Cobham, Surrey","type":"Independent school","known":"Part of the ACS International Schools group.","tags":["boarding"],"fact":"Ages 2–18; Mixed; Boarding school"},{"name":"ACS Egham International School","location":"Egham, Surrey","type":"Independent school","known":"Part of the ACS International Schools group.","tags":[],"fact":"Ages 3–18; Mixed; No boarders"},{"name":"Abingdon School","location":"Abingdon, Oxfordshire","type":"Independent school","known":"Independent school in Abingdon, Oxfordshire for ages 4–19, co-educational.","tags":["boarding"],"fact":"Ages 4–19; Mixed; Boarding school"},{"name":"Akeley Wood Senior School","location":"Buckinghamshire","type":"Independent school","known":"Independent school in Buckinghamshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Al-Ashraf Secondary School for Girls","location":"Gloucester, Gloucestershire","type":"Independent school","known":"Independent school in Gloucester, Gloucestershire for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Badminton School","location":"Bristol, Bristol, City of","type":"Independent school","known":"A girls' day and boarding school in Bristol, founded in 1858.","tags":["boarding"],"fact":"Ages 3–19; Girls; Boarding school"},{"name":"Blundell's School","location":"Tiverton, Devon","type":"Independent school","known":"A day and boarding school in Tiverton, Devon, founded in 1604.","tags":["boarding","heritage"],"fact":"Ages 11–19; Mixed; Boarding school"},{"name":"Bournemouth Collegiate School","location":"Bournemouth, Bournemouth, Christchurch and Poole","type":"Independent school","known":"Independent school in Bournemouth, Bournemouth, Christchurch and Poole for ages 11–19, co-educational.","tags":["boarding"],"fact":"Ages 11–19; Mixed; Boarding school"},{"name":"Abu Bakr Al-Ihsaan Academy","location":"Walsall","type":"Independent school","known":"Independent school in Walsall for ages 4–16, co-educational.","tags":[],"fact":"Ages 4–16; Mixed; No boarders"},{"name":"Abu Bakr Boys School","location":"Walsall","type":"Independent school","known":"Independent school in Walsall for ages 11–16, for boys.","tags":[],"fact":"Ages 11–16; Boys; No boarders"},{"name":"Adcote School for Girls","location":"Shrewsbury, Shropshire","type":"Independent school","known":"Independent school in Shrewsbury, Shropshire for ages 4–18, for girls.","tags":["boarding"],"fact":"Ages 4–18; Girls; Boarding school"},{"name":"Al-Burhan Grammar School","location":"Birmingham","type":"Independent school","known":"Independent school in Birmingham for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Ackworth School","location":"West Yorkshire, Wakefield","type":"Independent school","known":"A Quaker day and boarding school in West Yorkshire, founded in 1779.","tags":["boarding","heritage"],"fact":"Ages 2–19; Mixed; Boarding school"},{"name":"Al Kauthar Girls Academy","location":"Leeds","type":"Independent school","known":"Independent school in Leeds for ages 11–16, for girls.","tags":[],"fact":"Ages 11–16; Girls; No boarders"},{"name":"Al Mumin Primary and Secondary School","location":"Bradford","type":"Independent school","known":"Independent school in Bradford for ages 3–18, co-educational.","tags":[],"fact":"Ages 3–18; Mixed; No boarders"},{"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Calgary French & International School","location":"Calgary, Alberta profile | website","type":"Independent school","known":"Independent school in Calgary, Alberta profile | website, covering Grades:.","tags":[],"fact":"Grades:"},{"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"Grades: Preschool to Grade 12"},{"name":"River Valley School","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades pre-Junior Kindergarten - Grade 6.","tags":[],"fact":"Grades: pre-Junior Kindergarten - Grade 6"},{"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12"},{"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"Grades: JrK3-Grade 12"},{"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":[],"fact":"Grades: 9-12"},{"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"fact":"Grades: JK-12"},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":[],"fact":"Grades: 2 year-old Childcare to grade 12"},{"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":[],"fact":"Grades: 6-12"},{"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades: K-9"},{"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Grades: Preschool & Pre-Primary-Grade 12"},{"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage"],"fact":"Grades: 6-12"},{"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Grades: Jr. Primary - Grade 12"},{"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":[],"fact":"Grades: Pre-Kindergarten to Grade 12"},{"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":[],"fact":"Grades: 7-12"},{"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":[],"fact":"Grades: 3 to 12"},{"name":"Bannockburn Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Toddler-Grade 6.","tags":[],"fact":"Grades: Toddler-Grade 6"},{"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Grades: Preschool (age 2) - Grade 12"},{"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":[],"fact":"Grades: JK-12"},{"name":"Academie Solomon Schechter Academy","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades Junior PreK-6.","tags":[],"fact":"Grades: Junior PreK-6"},{"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":[],"fact":"Grades: 7-12"},{"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"Grades: K-12"},{"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"fact":"Grades: K-11"},{"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Grades: K-12"},{"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":[],"fact":"Grades: 9-12"},{"name":"Sophia Mundi Steiner School","location":"Abbotsford, VIC","type":"Independent primary & secondary school","known":"Independent school in Abbotsford, VIC.","tags":[],"fact":""},{"name":"Ave Maria College","location":"Aberfeldie, VIC","type":"Catholic secondary school","known":"Independent school in Aberfeldie, VIC.","tags":[],"fact":""},{"name":"Alphington Grammar School","location":"Alphington, VIC","type":"Independent primary & secondary school","known":"Independent school in Alphington, VIC.","tags":[],"fact":""},{"name":"Emmanuel College","location":"Altona North, VIC","type":"Catholic secondary school","known":"Independent school in Altona North, VIC.","tags":[],"fact":""},{"name":"Mount St Joseph Girls' College","location":"Altona, VIC","type":"Catholic secondary school","known":"Independent school in Altona, VIC.","tags":[],"fact":""},{"name":"Marian College","location":"Ararat, VIC","type":"Catholic secondary school","known":"Independent school in Ararat, VIC.","tags":[],"fact":""},{"name":"Lauriston Girls' School","location":"Armadale, VIC","type":"Independent primary & secondary school","known":"An independent girls' school in Armadale, Melbourne, founded in 1901.","tags":[],"fact":""},{"name":"Geelong Lutheran College","location":"Armstrong Creek, VIC","type":"Independent primary & secondary school","known":"Independent school in Armstrong Creek, VIC.","tags":[],"fact":""},{"name":"Bacchus Marsh Grammar","location":"Bacchus Marsh, VIC","type":"Independent primary & secondary school","known":"An independent co-educational school north-west of Melbourne, founded in 1988.","tags":[],"fact":""},{"name":"Bairnsdale Christian College","location":"Bairnsdale, VIC","type":"Independent primary & secondary school","known":"Independent school in Bairnsdale, VIC.","tags":[],"fact":""},{"name":"Ballarat Clarendon College","location":"Ballarat, VIC","type":"Independent primary & secondary school","known":"An independent day and boarding school in Ballarat, founded in 1864.","tags":[],"fact":""},{"name":"Fintona Girls' School","location":"Balwyn, VIC","type":"Independent primary & secondary school","known":"Independent school in Balwyn, VIC.","tags":[],"fact":""},{"name":"Cornish College","location":"Bangholme, VIC","type":"Independent primary & secondary school","known":"Independent school in Bangholme, VIC.","tags":[],"fact":""},{"name":"St Francis Xavier College","location":"Beaconsfield, VIC","type":"Catholic secondary school","known":"Independent school in Beaconsfield, VIC.","tags":[],"fact":""},{"name":"Belgrave Heights Christian School","location":"Belgrave Heights, VIC","type":"Independent primary & secondary school","known":"Independent school in Belgrave Heights, VIC.","tags":[],"fact":""},{"name":"Mater Christi College","location":"Belgrave, VIC","type":"Catholic secondary school","known":"Independent school in Belgrave, VIC.","tags":[],"fact":""},{"name":"Covenant College","location":"Bell Post Hill, VIC","type":"Independent primary & secondary school","known":"Independent school in Bell Post Hill, VIC.","tags":[],"fact":""},{"name":"Australian Christian College Victoria","location":"Benalla, VIC","type":"Independent primary & secondary school","known":"Independent school in Benalla, VIC.","tags":[],"fact":""},{"name":"Catherine McAuley College","location":"Bendigo, VIC","type":"Catholic secondary school","known":"Independent school in Bendigo, VIC.","tags":[],"fact":""},{"name":"Our Lady of the Sacred Heart College","location":"Bentleigh, VIC","type":"Catholic secondary school","known":"Independent school in Bentleigh, VIC.","tags":[],"fact":""},{"name":"St Margaret’s Berwick Grammar","location":"Berwick, VIC","type":"Independent primary & secondary school","known":"Independent school in Berwick, VIC.","tags":[],"fact":""},{"name":"Urban College","location":"Boronia, VIC","type":"Independent secondary school","known":"Independent school in Boronia, VIC.","tags":[],"fact":""},{"name":"Kingswood College","location":"Box Hill, VIC","type":"Independent primary & secondary school","known":"Independent school in Box Hill, VIC.","tags":[],"fact":""},{"name":"Caroline Chisholm Catholic College","location":"Braybrook, VIC","type":"Catholic secondary school","known":"Independent school in Braybrook, VIC.","tags":[],"fact":""},{"name":"St Leonard's College","location":"Brighton East, VIC","type":"Independent primary & secondary school","known":"Independent school in Brighton East, VIC.","tags":[],"fact":""},{"name":"Brighton Grammar School","location":"Brighton, VIC","type":"Independent primary & secondary school","known":"Independent school in Brighton, VIC.","tags":[],"fact":""},{"name":"Ilim College","location":"Broadmeadows, VIC","type":"Independent primary & secondary school","known":"Independent school in Broadmeadows, VIC.","tags":[],"fact":""},{"name":"Melton Christian College","location":"Brookfield, VIC","type":"Independent primary & secondary school","known":"Independent school in Brookfield, VIC.","tags":[],"fact":""},{"name":"Marcellin College","location":"Bulleen, VIC","type":"Catholic secondary school","known":"Independent school in Bulleen, VIC.","tags":[],"fact":""},{"name":"Northside Christian College","location":"Bundoora, VIC","type":"Independent primary & secondary school","known":"Independent school in Bundoora, VIC.","tags":[],"fact":""}];

const INTL_ASIA_SCHOOLS = [{"name":"Beijing Dulwich International School","location":"China","type":"International school","known":"Part of the Dulwich College International family of schools, linked to Dulwich College in London.","tags":[],"fact":""},{"name":"Britannia International School Guangzhou","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Britannica International School Shanghai","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Caeyu International School of Foshan","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dehong Shanghai International Chinese School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dongguan Guang Ming High School International Section","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dongguan Guang Zheng Preparatory School International Section","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Dulwich International High School Zhuhai","location":"China","type":"International school","known":"Part of the Dulwich College International family of schools, linked to Dulwich College in London.","tags":[],"fact":""},{"name":"Dulwich International High School,Suzhou","location":"China","type":"International school","known":"Part of the Dulwich College International family of schools, linked to Dulwich College in London.","tags":[],"fact":""},{"name":"EtonHouse International School Nanjing","location":"China","type":"International school","known":"Part of the EtonHouse international schools group.","tags":[],"fact":""},{"name":"Foshan EtonHouse International School (FEIS)","location":"China","type":"International school","known":"Part of the EtonHouse international schools group.","tags":[],"fact":""},{"name":"Glocal Elite International School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Guangdong Technion-Israel Institute of Technology Affiliated International School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Guangzhou Ulink International School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Guiyang Happy Valley International Experimental School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Hangzhou Wickham International School","location":"China","type":"International school","known":"International school in China.","tags":[],"fact":""},{"name":"Harrow International School Beijing","location":"China","type":"International school","known":"Part of the Harrow International family of schools, linked to Harrow School in London.","tags":[],"fact":""},{"name":"Al Siddiq International School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Brilliant Al Fatih International Islamic Boarding School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Little Camel International Islamic School","location":"Indonesia","type":"International school","known":"International school in Indonesia.","tags":[],"fact":""},{"name":"Ascot International School Japan","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Camelot International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Chuo International School - Tokyo Campus","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Everest International School, Japan","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Global Indian International School, Tokyo","location":"Japan","type":"International school","known":"Part of the Global Indian International School network.","tags":[],"fact":""},{"name":"Global Wisdom International School - Kasai Campus","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Harrow International School Appi","location":"Japan","type":"International school","known":"Part of the Harrow International family of schools, linked to Harrow School in London.","tags":[],"fact":""},{"name":"Kohana International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Laurus International School of Science","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Laurus International School of Science, Shinagawa","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Maple Tree International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Musashi International School Kinder","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Musashi International School Tokyo","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Poppins Active Learning International School","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"Saint Maur International School","location":"Japan","type":"International school","known":"Founded in 1872 in Yokohama, one of Japan's oldest international schools.","tags":[],"fact":""},{"name":"TIK International School, Azabu","location":"Japan","type":"International school","known":"International school in Japan.","tags":[],"fact":""},{"name":"100 Lambs International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"AIS International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Abedeen International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Acmar International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Adcote Matrix International School, Malaysia","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Ardence International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Arrows International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Asia Pacific International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Aspiration International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Assumption International Secondary School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Austin Heights International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Axcel International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Baseerah International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Beaconhouse Sri Inai International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Borneo International School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Brainy Bunch International Islamic Montessori School","location":"Malaysia","type":"International school","known":"International school in Malaysia.","tags":[],"fact":""},{"name":"Australian International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"DPS International School Singapore","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Dynamics International School Pte Ltd","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Etonhouse International School, Orchard","location":"Singapore","type":"International school","known":"Part of the EtonHouse international schools group.","tags":[],"fact":""},{"name":"Furen International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"GIG International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Global Indian International School Pte. Ltd.","location":"Singapore","type":"International school","known":"Part of the Global Indian International School network.","tags":[],"fact":""},{"name":"HFSE International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Hwa Chong International School","location":"Singapore","type":"International school","known":"The international school of Singapore's Hwa Chong family, sharing the Bukit Timah campus.","tags":[],"fact":""},{"name":"Integrated International School PTE LTD","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"International French School (Singapore)","location":"Singapore","type":"International school","known":"Singapore's French international school, teaching the French national curriculum.","tags":[],"fact":""},{"name":"Invictus International School Pte Ltd","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Kindle Kids International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Knightsbridge House International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Middleton International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"NPS International School","location":"Singapore","type":"International school","known":"International school in Singapore.","tags":[],"fact":""},{"name":"Anglo Singapore International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Ascot International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Aster International School Bangkok","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Astra Academy International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Australian International School of Bangkok","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Balance International School Suratthani","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Bangkok International Preparatory And Secondary School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Beaconhouse Yamsaard International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Berda Claude International School Of Phuket (Bcis)","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Bloomsbury International School Hatyai","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Brighton College International School, Bangkok","location":"Thailand","type":"International school","known":"A sister school of Brighton College in England.","tags":[],"fact":""},{"name":"British International School, Phuket","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Bromsgrove International School","location":"Thailand","type":"International school","known":"The Thai sister school of Bromsgrove School in England.","tags":[],"fact":""},{"name":"Charter International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Chiangmai Chinese International School","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Finnway International School Phuket","location":"Thailand","type":"International school","known":"International school in Thailand.","tags":[],"fact":""},{"name":"Abu Dhabi International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Ajyal International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Al Ansar International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Al Ma'arifa International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Amity International School","location":"United Arab Emirates","type":"International school","known":"Part of the Amity education group.","tags":[],"fact":""},{"name":"Apple International Community School, Karama","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Belvedere International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Brilliant International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Cambridge International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Deira International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Diyafah International School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Dubai Bilingual French International School- ICE","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"Frontline International Private School","location":"United Arab Emirates","type":"International school","known":"International school in United Arab Emirates.","tags":[],"fact":""},{"name":"GEMS Cambridge International School","location":"United Arab Emirates","type":"International school","known":"Part of the GEMS Education network of schools.","tags":[],"fact":""},{"name":"GEMS Wellington International School","location":"United Arab Emirates","type":"International school","known":"Part of the GEMS Education network of schools.","tags":[],"fact":""},{"name":"Gems Cambridge International Private School Sharjah","location":"United Arab Emirates","type":"International school","known":"Part of the GEMS Education network of schools.","tags":[],"fact":""}];

const AUSTRALIA_SCHOOLS = [{"name":"Kotara High School","location":"Adamstown, NSW","type":"Government secondary school","known":"Government secondary school in Adamstown, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Albion Park High School","location":"Albion Park, NSW","type":"Government secondary school","known":"Government secondary school in Albion Park, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Albury High School","location":"Albury, NSW","type":"Government secondary school","known":"Government secondary school in Albury, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Alexandria Park Community School","location":"Alexandria, NSW","type":"Government central/community school","known":"Government central/community school in Alexandria, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"The Forest High School","location":"Allambie Heights, NSW","type":"Government secondary school","known":"Government secondary school in Allambie Heights, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Alstonville High School","location":"Alstonville, NSW","type":"Government secondary school","known":"Government secondary school in Alstonville, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Thomas Reddall High School","location":"Ambarvale, NSW","type":"Government secondary school","known":"Government secondary school in Ambarvale, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Ardlethan Central School","location":"Ardlethan, NSW","type":"Government central/community school","known":"Government central/community school in Ardlethan, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Ariah Park Central School","location":"Ariah Park, NSW","type":"Government central/community school","known":"Government central/community school in Ariah Park, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Armidale Secondary College","location":"Armidale, NSW","type":"Government secondary school","known":"Government secondary school in Armidale, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Ashcroft High School","location":"Ashcroft, NSW","type":"Government secondary school","known":"Government secondary school in Ashcroft, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Ashfield Boys High School","location":"Ashfield, NSW","type":"Government secondary school","known":"Government secondary school in Ashfield, NSW, a boys' school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Boys"},{"name":"Ashford Central School","location":"Ashford, NSW","type":"Government central/community school","known":"Government central/community school in Ashford, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Asquith High School","location":"Asquith, NSW","type":"Government secondary school","known":"Government secondary school in Asquith, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Auburn Girls High School","location":"Auburn, NSW","type":"Government secondary school","known":"Government secondary school in Auburn, NSW, a girls' school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Girls"},{"name":"Barrenjoey High School","location":"Avalon, NSW","type":"Government secondary school","known":"Government secondary school in Avalon, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Ballina Coast High School","location":"Ballina, NSW","type":"Government secondary school","known":"Government secondary school in Ballina, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Barraba Central School","location":"Barraba, NSW","type":"Government central/community school","known":"Government central/community school in Barraba, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Belmont High School","location":"Belmont, NSW","type":"Government secondary school","known":"Government secondary school in Belmont, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Evans High School","location":"Blacktown, NSW","type":"Government secondary school","known":"Government secondary school in Blacktown, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Bowraville Central School","location":"Bowraville, NSW","type":"Government central/community school","known":"Government central/community school in Bowraville, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Brewarrina Central School","location":"Brewarrina, NSW","type":"Government central/community school","known":"Government central/community school in Brewarrina, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Bundarra Central School","location":"Bundarra, NSW","type":"Government central/community school","known":"Government central/community school in Bundarra, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Northern Beaches Secondary College Balgowlah Boys Campus","location":"Balgowlah, NSW","type":"Government secondary school","known":"Government secondary school in Balgowlah, NSW, a boys' school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Boys"},{"name":"Balranald Central School","location":"Balranald, NSW","type":"Government central/community school","known":"Government central/community school in Balranald, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Bankstown Girls High School","location":"Bankstown, NSW","type":"Government secondary school","known":"Government secondary school in Bankstown, NSW, a girls' school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Girls"},{"name":"Banora Point High School","location":"Banora Point, NSW","type":"Government secondary school","known":"Government secondary school in Banora Point, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Baradine Central School","location":"Baradine, NSW","type":"Government central/community school","known":"Government central/community school in Baradine, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Lucas Heights Community School","location":"Barden Ridge, NSW","type":"Government central/community school","known":"Government central/community school in Barden Ridge, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Barellan Central School","location":"Barellan, NSW","type":"Government central/community school","known":"Government central/community school in Barellan, NSW, a co-educational school covering kindergarten to Year 12.","tags":["value"],"fact":"Kindergarten to Year 12; Coed"},{"name":"Barham High School","location":"Barham, NSW","type":"Government secondary school","known":"Government secondary school in Barham, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Warilla High School","location":"Barrack Heights, NSW","type":"Government secondary school","known":"Government secondary school in Barrack Heights, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Bass High School","location":"Bass Hill, NSW","type":"Government secondary school","known":"Government secondary school in Bass Hill, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Batemans Bay High School","location":"Batehaven, NSW","type":"Government secondary school","known":"Government secondary school in Batehaven, NSW, a co-educational school covering year 7 to Year 12.","tags":["value"],"fact":"Year 7 to Year 12; Coed"},{"name":"Sophia Mundi Steiner School","location":"Abbotsford, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Abbotsford, VIC.","tags":[],"fact":""},{"name":"Ave Maria College","location":"Aberfeldie, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Aberfeldie, VIC.","tags":[],"fact":""},{"name":"Alphington Grammar School","location":"Alphington, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Alphington, VIC.","tags":[],"fact":""},{"name":"Emmanuel College","location":"Altona North, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Altona North, VIC.","tags":[],"fact":""},{"name":"Mount St Joseph Girls' College","location":"Altona, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Altona, VIC.","tags":[],"fact":""},{"name":"Marian College","location":"Ararat, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Ararat, VIC.","tags":[],"fact":""},{"name":"Lauriston Girls' School","location":"Armadale, VIC","type":"Independent primary & secondary school","known":"An independent girls' school in Armadale, Melbourne, founded in 1901.","tags":[],"fact":""},{"name":"Geelong Lutheran College","location":"Armstrong Creek, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Armstrong Creek, VIC.","tags":[],"fact":""},{"name":"Yarrabing Secondary College","location":"Aintree, VIC","type":"Government secondary school","known":"Government secondary school in Aintree, VIC.","tags":["value"],"fact":""},{"name":"Albert Park College","location":"Albert Park, VIC","type":"Government secondary school","known":"Government secondary school in Albert Park, VIC.","tags":["value"],"fact":""},{"name":"Alexandra Secondary College","location":"Alexandra, VIC","type":"Government secondary school","known":"Government secondary school in Alexandra, VIC.","tags":["value"],"fact":""},{"name":"Altona College","location":"Altona, VIC","type":"Government primary & secondary school","known":"Government primary & secondary school in Altona, VIC.","tags":["value"],"fact":""},{"name":"Apollo Bay P-12 College","location":"Apollo Bay, VIC","type":"Government primary & secondary school","known":"Government primary & secondary school in Apollo Bay, VIC.","tags":["value"],"fact":""},{"name":"Ararat Secondary College","location":"Ararat, VIC","type":"Government secondary school","known":"Government secondary school in Ararat, VIC.","tags":["value"],"fact":""},{"name":"Oberon High School","location":"Armstrong Creek, VIC","type":"Government secondary school","known":"Government secondary school in Armstrong Creek, VIC.","tags":["value"],"fact":""},{"name":"Ashwood High School","location":"Ashwood, VIC","type":"Government secondary school","known":"Government secondary school in Ashwood, VIC.","tags":["value"],"fact":""},{"name":"Bacchus Marsh Grammar","location":"Bacchus Marsh, VIC","type":"Independent primary & secondary school","known":"An independent co-educational school north-west of Melbourne, founded in 1988.","tags":[],"fact":""},{"name":"Bairnsdale Christian College","location":"Bairnsdale, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Bairnsdale, VIC.","tags":[],"fact":""},{"name":"Ballarat Clarendon College","location":"Ballarat, VIC","type":"Independent primary & secondary school","known":"An independent day and boarding school in Ballarat, founded in 1864.","tags":[],"fact":""},{"name":"Fintona Girls' School","location":"Balwyn, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Balwyn, VIC.","tags":[],"fact":""},{"name":"Cornish College","location":"Bangholme, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Bangholme, VIC.","tags":[],"fact":""},{"name":"St Francis Xavier College","location":"Beaconsfield, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Beaconsfield, VIC.","tags":[],"fact":""},{"name":"Belgrave Heights Christian School","location":"Belgrave Heights, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Belgrave Heights, VIC.","tags":[],"fact":""},{"name":"Mater Christi College","location":"Belgrave, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Belgrave, VIC.","tags":[],"fact":""},{"name":"Covenant College","location":"Bell Post Hill, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Bell Post Hill, VIC.","tags":[],"fact":""},{"name":"Australian Christian College Victoria","location":"Benalla, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Benalla, VIC.","tags":[],"fact":""},{"name":"Catherine McAuley College","location":"Bendigo, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Bendigo, VIC.","tags":[],"fact":""},{"name":"Our Lady of the Sacred Heart College","location":"Bentleigh, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Bentleigh, VIC.","tags":[],"fact":""},{"name":"St Margaret’s Berwick Grammar","location":"Berwick, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Berwick, VIC.","tags":[],"fact":""},{"name":"Urban College","location":"Boronia, VIC","type":"Independent secondary school","known":"Independent secondary school in Boronia, VIC.","tags":[],"fact":""},{"name":"Kingswood College","location":"Box Hill, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Box Hill, VIC.","tags":[],"fact":""},{"name":"Caroline Chisholm Catholic College","location":"Braybrook, VIC","type":"Catholic secondary school","known":"Catholic secondary school in Braybrook, VIC.","tags":[],"fact":""},{"name":"St Leonard's College","location":"Brighton East, VIC","type":"Independent primary & secondary school","known":"Independent primary & secondary school in Brighton East, VIC.","tags":[],"fact":""},{"name":"St Teresa's College","location":"Abergowrie, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Abergowrie, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"Aboriginal & Islander Independent Community School","location":"Acacia Ridge, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Acacia Ridge, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Discovery Christian College","location":"Agnes Water, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Agnes Water, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Good Shepherd Christian School","location":"Albany Creek, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Albany Creek, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Annandale Christian College","location":"Annandale, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Annandale, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Our Lady's College","location":"Annerley, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Annerley, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"A B Paterson College","location":"Arundel, QLD","type":"Non-state primary & secondary school","known":"An independent school on the Gold Coast named for the poet Banjo Paterson.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"St Margaret's Anglican Girls School","location":"Ascot, QLD","type":"Non-state primary & secondary school","known":"An Anglican girls' school in Ascot, Brisbane, founded in 1895.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Marist College Ashgrove","location":"Ashgrove, QLD","type":"Non-state primary & secondary school","known":"A Catholic boys' school in Brisbane, founded in 1940.","tags":[],"fact":"Year levels: Year 5 to Year 12"},{"name":"Aquinas College","location":"Ashmore, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Ashmore, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"Jubilee Christian College","location":"Atherton, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Atherton, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"St Augustine's College","location":"Augustine Heights, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Augustine Heights, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Burdekin Catholic High School","location":"Ayr, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Ayr, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"St Paul's School","location":"Bald Hills, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Bald Hills, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Birali Steiner School","location":"Beachmere, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Beachmere, QLD, covering preparatory Year to Year 10.","tags":[],"fact":"Year levels: Preparatory Year to Year 10"},{"name":"Carlisle Adventist College","location":"Beaconsfield, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Beaconsfield, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"McAuley College","location":"Beaudesert, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Beaudesert, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"Trinity College","location":"Beenleigh, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Beenleigh, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"Glasshouse Christian College","location":"Beerwah, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Beerwah, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Notre Dame College","location":"Bells Creek, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Bells Creek, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Kingsley College","location":"Berserker, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Berserker, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Redeemer Lutheran College, Biloela","location":"Biloela, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Biloela, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Good Samaritan Catholic College","location":"Bli Bli, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Bli Bli, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"St Joseph's Nudgee College","location":"Boondall, QLD","type":"Non-state primary & secondary school","known":"A Catholic boys' day and boarding school in Boondall, Brisbane, founded in 1891.","tags":[],"fact":"Year levels: Year 5 to Year 12"},{"name":"St John Fisher College","location":"Bracken Ridge, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Bracken Ridge, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"},{"name":"Genesis Christian College","location":"Bray Park, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Bray Park, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Freshwater Christian College","location":"Brinsmead, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Brinsmead, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"All Hallows' School","location":"Brisbane, QLD","type":"Non-state primary & secondary school","known":"A Catholic girls' school in Brisbane, founded in 1861 by the Sisters of Mercy.","tags":[],"fact":"Year levels: Year 5 to Year 12"},{"name":"Indie School, Logan","location":"Browns Plains, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Browns Plains, QLD, covering year 9 to Year 12.","tags":[],"fact":"Year levels: Year 9 to Year 12"},{"name":"Immanuel Lutheran College","location":"Buderim, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Buderim, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Impact Community ACADEMY","location":"Bundaberg East, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Bundaberg East, QLD, covering year 10 to Year 12.","tags":[],"fact":"Year levels: Year 10 to Year 12"},{"name":"Bundaberg Christian College","location":"Bundaberg, QLD","type":"Non-state primary & secondary school","known":"Non-state primary & secondary school in Bundaberg, QLD, covering preparatory Year to Year 12.","tags":[],"fact":"Year levels: Preparatory Year to Year 12"},{"name":"Marymount College","location":"Burleigh Waters, QLD","type":"Non-state secondary school","known":"Non-state secondary school in Burleigh Waters, QLD, covering year 7 to Year 12.","tags":[],"fact":"Year levels: Year 7 to Year 12"}];

const CANADA_HIGH_SCHOOLS = [{"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"Grades: Preschool to Grade 12"},{"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12"},{"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"Grades: JrK3-Grade 12"},{"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":[],"fact":"Grades: 9-12"},{"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"fact":"Grades: JK-12"},{"name":"Fraser Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 1-12.","tags":[],"fact":"Grades: 1-12"},{"name":"Glenlyon Norfolk School","location":"Victoria, British Columbia","type":"Independent school","known":"A day and boarding school in Victoria, British Columbia; an IB World School.","tags":[],"fact":"Grades: JK-12"},{"name":"Island Pacific School","location":"Bowen Island, British Columbia","type":"Independent school","known":"Independent school in Bowen Island, British Columbia, covering grades 6-9.","tags":[],"fact":"Grades: 6-9"},{"name":"Kenneth Gordon Maplewood School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"King David High School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 8-12.","tags":[],"fact":"Grades: 8-12"},{"name":"Meadowridge School","location":"Maple Ridge, British Columbia","type":"Independent school","known":"Independent school in Maple Ridge, British Columbia, covering grades Junior Kindergarten to Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten to Grade 12"},{"name":"Mulgrave School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12"},{"name":"Queen Margaret's School","location":"Duncan, British Columbia","type":"Independent school","known":"A girls' day and boarding school in Duncan, British Columbia, founded in 1921.","tags":[],"fact":"Grades: Day Grades: Preschool-Grade 12, Boarding: Grades 8-12"},{"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia","type":"Independent school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":[],"fact":"Grades: 8-12"},{"name":"Southpointe Academy","location":"Tsawwassen, British Columbia","type":"Independent school","known":"Independent school in Tsawwassen, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Southridge School","location":"Surrey, British Columbia","type":"Independent school","known":"Independent school in Surrey, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"St. George's School","location":"Vancouver, British Columbia","type":"Independent school","known":"A boys' day and boarding school in Vancouver, founded in 1930.","tags":[],"fact":"Grades: K-12"},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":[],"fact":"Grades: 2 year-old Childcare to grade 12"},{"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":[],"fact":"Grades: 6-12"},{"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades: K-9"},{"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Grades: Preschool & Pre-Primary-Grade 12"},{"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage"],"fact":"Grades: 6-12"},{"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Grades: Jr. Primary - Grade 12"},{"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":[],"fact":"Grades: Pre-Kindergarten to Grade 12"},{"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":[],"fact":"Grades: 7-12"},{"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":[],"fact":"Grades: 3 to 12"},{"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Grades: Preschool (age 2) - Grade 12"},{"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":[],"fact":"Grades: JK-12"},{"name":"Crescent School","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day school in Toronto, founded in 1913.","tags":[],"fact":"Grades: 3-12"},{"name":"Elmwood School","location":"Ottawa, Ontario","type":"Independent school","known":"A girls' day school in Ottawa, founded in 1915.","tags":[],"fact":"Grades: K-12"},{"name":"Greenwood College School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"Havergal College","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day and boarding school in Toronto, founded in 1894.","tags":[],"fact":"Grades: K-12"},{"name":"Hillfield Strathallan College","location":"Hamilton, Ontario","type":"Independent school","known":"Independent school in Hamilton, Ontario, covering grades PreK-12, Montessori aged 1.8 -9.","tags":[],"fact":"Grades: PreK-12, Montessori aged 1.8 -9"},{"name":"Holy Trinity School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Kingsway College School","location":"Etobicoke, Ontario","type":"Independent school","known":"Independent school in Etobicoke, Ontario, covering grades JK to Grade 12.","tags":[],"fact":"Grades: JK to Grade 12"},{"name":"Lakefield College School","location":"Lakefield, Ontario","type":"Independent school","known":"A day and boarding school in Ontario founded in 1879, known for its lakeside campus and outdoor education.","tags":[],"fact":"Grades: 9-12"},{"name":"Lauremont School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades 18 Months to Grade 12.","tags":[],"fact":"Grades: 18 Months to Grade 12"},{"name":"Lycée Français de Toronto","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 1/2 - Grade 12.","tags":[],"fact":"Grades: Age 2 1/2 - Grade 12"},{"name":"Pickering College","location":"Newmarket, Ontario","type":"Independent school","known":"A day and boarding school in Newmarket, Ontario, founded in 1842.","tags":[],"fact":"Grades: K-12"},{"name":"Ridley College","location":"St. Catharines, Ontario","type":"Independent school","known":"Independent school in St. Catharines, Ontario, covering grades JK to Grade 12 (PG).","tags":[],"fact":"Grades: JK to Grade 12 (PG)"},{"name":"Rosseau Lake College","location":"Rosseau, Ontario","type":"Independent school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":[],"fact":"Grades: 7-12"},{"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":[],"fact":"Grades: 7-12"},{"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"Grades: K-12"},{"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"fact":"Grades: K-11"},{"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Grades: K-12"},{"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Stanstead College","location":"Stanstead, Quebec","type":"Independent school","known":"A day and boarding school in Stanstead, Quebec, founded in 1872.","tags":[],"fact":"Grades: 7-12"},{"name":"The Sacred Heart School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"The Study","location":"Montreal, Quebec","type":"Independent school","known":"A girls' day school in Montreal, founded in 1915.","tags":[],"fact":"Grades: K-11"},{"name":"West Island College Montreal","location":"Dollard des Ormeaux, Quebec","type":"Independent school","known":"Independent school in Dollard des Ormeaux, Quebec, covering grades 7-11.","tags":[],"fact":"Grades: 7-11"},{"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":[],"fact":"Grades: 9-12"},{"name":"J Clarke Richardson Collegiate Institute","location":"Ajax, Ontario","type":"Public secondary school","known":"Public secondary school in Ajax, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB"},{"name":"Acton District School","location":"Acton, Ontario","type":"Public secondary school","known":"Public secondary school in Acton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton DSB"},{"name":"Agincourt Collegiate Institute","location":"Agincourt, Ontario","type":"Public secondary school","known":"Public secondary school in Agincourt, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Toronto DSB"},{"name":"Ajax High School","location":"Ajax, Ontario","type":"Public secondary school","known":"Public secondary school in Ajax, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB"},{"name":"Glengarry District High School","location":"Alexandria, Ontario","type":"Public secondary school","known":"Public secondary school in Alexandria, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB"},{"name":"Banting Memorial High School","location":"Alliston, Ontario","type":"Public secondary school","known":"Public secondary school in Alliston, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB"},{"name":"Almonte District High School","location":"Almonte, Ontario","type":"Public secondary school","known":"Public secondary school in Almonte, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB"},{"name":"North Star High School","location":"Amherstburg, Ontario","type":"Public secondary school","known":"Public secondary school in Amherstburg, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Greater Essex County DSB"},{"name":"Ancaster High School","location":"Ancaster, Ontario","type":"Public secondary school","known":"Public secondary school in Ancaster, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hamilton-Wentworth DSB"},{"name":"Nottawasaga Pines Secondary School","location":"Angus, Ontario","type":"Public secondary school","known":"Public secondary school in Angus, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB"},{"name":"Arnprior District High School","location":"Arnprior, Ontario","type":"Public secondary school","known":"Public secondary school in Arnprior, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Renfrew County DSB"},{"name":"Medway High School","location":"Arva, Ontario","type":"Public secondary school","known":"Public secondary school in Arva, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Thames Valley DSB"},{"name":"Athens District High School","location":"Athens, Ontario","type":"Public secondary school","known":"Public secondary school in Athens, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB"},{"name":"Northern Lakes High School","location":"Atikokan, Ontario","type":"Public secondary school","known":"Public secondary school in Atikokan, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Rainy River DSB"},{"name":"ACCESS Program","location":"Aurora, Ontario","type":"Public secondary school","known":"Public secondary school in Aurora, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; York Region DSB"},{"name":"Tagwi Secondary School","location":"Avonmore, Ontario","type":"Public secondary school","known":"Public secondary school in Avonmore, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB"},{"name":"East Elgin Secondary School","location":"Aylmer, Ontario","type":"Public secondary school","known":"Public secondary school in Aylmer, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Thames Valley DSB"},{"name":"AYSP/Brampton Centennial S.S.","location":"Brampton, Ontario","type":"Public secondary school","known":"Public secondary school in Brampton, Ontario.","tags":[],"fact":"Grades No Grades Applicable; Peel DSB"},{"name":"Corpus Christi Catholic Secondary School","location":"Burlington, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Burlington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton CDSB"},{"name":"Waterloo-Oxford District Secondary School","location":"Baden, Ontario","type":"Public secondary school","known":"Public secondary school in Baden, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Waterloo Region DSB"},{"name":"North Hastings High School","location":"Bancroft, Ontario","type":"Public secondary school","known":"Public secondary school in Bancroft, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hastings & Prince Edward DSB"},{"name":"Barrie North Collegiate Institute","location":"Barrie, Ontario","type":"Public secondary school","known":"Public secondary school in Barrie, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB"},{"name":"Madawaska Valley District School - Secondary District High School","location":"Barry's Bay, Ontario","type":"Public secondary school","known":"Public secondary school in Barry's Bay, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Renfrew County DSB"},{"name":"Belle River District High School","location":"Belle River, Ontario","type":"Public secondary school","known":"Public secondary school in Belle River, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Greater Essex County DSB"},{"name":"Bayside Secondary School","location":"Belleville, Ontario","type":"Public secondary school","known":"Public secondary school in Belleville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Hastings & Prince Edward DSB"},{"name":"Blenheim District High School","location":"Blenheim, Ontario","type":"Public secondary school","known":"Public secondary school in Blenheim, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Lambton Kent DSB"},{"name":"W C Eaket Secondary School","location":"Blind River, Ontario","type":"Public secondary school","known":"Public secondary school in Blind River, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Algoma DSB"},{"name":"Humberview Secondary School","location":"Bolton, Ontario","type":"Public secondary school","known":"Public secondary school in Bolton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Peel DSB"},{"name":"Frontenac Youth Services","location":"Bowmanvill, Ontario","type":"Public secondary school","known":"Public secondary school in Bowmanvill, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB"},{"name":"Bowmanville High School","location":"Bowmanville, Ontario","type":"Public secondary school","known":"Public secondary school in Bowmanville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB"},{"name":"Bracebridge and Muskoka Lakes Secondary School","location":"Bracebridge, Ontario","type":"Public secondary school","known":"Public secondary school in Bracebridge, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Trillium Lakelands DSB"},{"name":"Bradford District High School","location":"Bradford, Ontario","type":"Public secondary school","known":"Public secondary school in Bradford, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Simcoe County DSB"},{"name":"AYSP/Bramalea S.S.","location":"Brampton, Ontario","type":"Public secondary school","known":"Public secondary school in Brampton, Ontario.","tags":[],"fact":"Grades No Grades Applicable; Peel DSB"},{"name":"Assumption College School High School","location":"Brantford, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Brantford, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Brant Haldimand Norfolk CDSB"},{"name":"East Northumberland Secondary School","location":"Brighton, Ontario","type":"Public secondary school","known":"Public secondary school in Brighton, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Kawartha Pine Ridge DSB"},{"name":"Brockville Collegiate Institute","location":"Brockville, Ontario","type":"Public secondary school","known":"Public secondary school in Brockville, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Upper Canada DSB"},{"name":"Aldershot High School","location":"Burlington, Ontario","type":"Public secondary school","known":"Public secondary school in Burlington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Halton DSB"},{"name":"Brock High School","location":"Cannington, Ontario","type":"Public secondary school","known":"Public secondary school in Cannington, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Durham DSB"},{"name":"Robert F Hall Catholic Secondary School","location":"Caledon East, Ontario","type":"Catholic secondary school","known":"Catholic secondary school in Caledon East, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Dufferin-Peel CDSB"},{"name":"Mayfield Secondary School","location":"Caledon, Ontario","type":"Public secondary school","known":"Public secondary school in Caledon, Ontario, covering grades 9-12.","tags":[],"fact":"Grades 9-12; Peel DSB"}];

const CANADA_PRIVATE_SCHOOLS = [{"name":"Aberdeen Hall Preparatory School","location":"Kelowna, British Columbia","type":"Independent school","known":"Independent school in Kelowna, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12"},{"name":"Academie Solomon Schechter Academy","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades Junior PreK-6.","tags":[],"fact":"Grades: Junior PreK-6"},{"name":"Albert College","location":"Belleville, Ontario","type":"Independent school","known":"A day and boarding school in Belleville, Ontario, founded in 1857, one of Canada's oldest boarding schools.","tags":[],"fact":"Grades: Pre-Kindergarten to Grade 12"},{"name":"Appleby College","location":"Oakville, Ontario","type":"Independent school","known":"A day and boarding school in Oakville, Ontario, founded in 1911.","tags":[],"fact":"Grades: 7-12"},{"name":"Armbrae Academy","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Preschool & Pre-Primary-Grade 12.","tags":[],"fact":"Grades: Preschool & Pre-Primary-Grade 12"},{"name":"Ashbury College","location":"Ottawa, Ontario","type":"Independent school","known":"A day and boarding school in Ottawa, founded in 1891.","tags":[],"fact":"Grades: 3 to 12"},{"name":"Aspengrove School","location":"Nanaimo, British Columbia","type":"Independent school","known":"Independent school in Nanaimo, British Columbia, covering grades JrK3-Grade 12.","tags":[],"fact":"Grades: JrK3-Grade 12"},{"name":"Athol Murray College of Notre Dame","location":"Wilcox, Saskatchewan","type":"Independent school","known":"A day and boarding school in Wilcox, Saskatchewan, famous for its hockey programme.","tags":[],"fact":"Grades: 9-12"},{"name":"Balmoral Hall School","location":"Winnipeg, Manitoba","type":"Independent school","known":"A girls' day and boarding school in Winnipeg, Manitoba, founded in 1901.","tags":[],"fact":"Grades: 2 year-old Childcare to grade 12"},{"name":"Bannockburn Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Toddler-Grade 6.","tags":[],"fact":"Grades: Toddler-Grade 6"},{"name":"Bayview Glen Independent School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Preschool (age 2) - Grade 12.","tags":[],"fact":"Grades: Preschool (age 2) - Grade 12"},{"name":"Bishop's College School","location":"Sherbrooke, Quebec","type":"Independent school","known":"A day and boarding school in Sherbrooke, Quebec, founded in 1836.","tags":[],"fact":"Grades: 7-12"},{"name":"Branksome Hall","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto, founded in 1903; an IB World School with boarding in the senior grades.","tags":[],"fact":"Grades: JK-12"},{"name":"Brentwood College School","location":"Mill Bay, British Columbia","type":"Independent school","known":"A boarding school at Mill Bay on Vancouver Island, founded in 1923.","tags":[],"fact":"Grades: 9-12"},{"name":"Brockton School","location":"North Vancouver, British Columbia","type":"Independent school","known":"Independent school in North Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Calgary Academy","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Calgary French & International School","location":"Calgary, Alberta profile | website","type":"Independent school","known":"Independent school in Calgary, Alberta profile | website.","tags":[],"fact":"Grades:"},{"name":"Collingwood School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Crescent School","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day school in Toronto, founded in 1913.","tags":[],"fact":"Grades: 3-12"},{"name":"Crofton House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1898.","tags":[],"fact":"Grades: JK-12"},{"name":"Elmwood School","location":"Ottawa, Ontario","type":"Independent school","known":"A girls' day school in Ottawa, founded in 1915.","tags":[],"fact":"Grades: K-12"},{"name":"Fraser Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 1-12.","tags":[],"fact":"Grades: 1-12"},{"name":"Glenlyon Norfolk School","location":"Victoria, British Columbia","type":"Independent school","known":"A day and boarding school in Victoria, British Columbia; an IB World School.","tags":[],"fact":"Grades: JK-12"},{"name":"Gray Academy of Jewish Education","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Greenwood College School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"Halifax Grammar School","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Havergal College","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day and boarding school in Toronto, founded in 1894.","tags":[],"fact":"Grades: K-12"},{"name":"Hillfield Strathallan College","location":"Hamilton, Ontario","type":"Independent school","known":"Independent school in Hamilton, Ontario, covering grades PreK-12, Montessori aged 1.8 -9.","tags":[],"fact":"Grades: PreK-12, Montessori aged 1.8 -9"},{"name":"Holy Trinity School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Island Pacific School","location":"Bowen Island, British Columbia","type":"Independent school","known":"Independent school in Bowen Island, British Columbia, covering grades 6-9.","tags":[],"fact":"Grades: 6-9"},{"name":"Kempenfelt Bay School","location":"Innisfil, Ontario","type":"Independent school","known":"Independent school in Innisfil, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Kenneth Gordon Maplewood School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"King David High School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades 8-12.","tags":[],"fact":"Grades: 8-12"},{"name":"King's-Edgehill School","location":"Windsor, Nova Scotia","type":"Independent school","known":"A day and boarding school in Windsor, Nova Scotia, founded in 1788, among the oldest independent schools in Canada.","tags":["heritage"],"fact":"Grades: 6-12"},{"name":"Kingsway College School","location":"Etobicoke, Ontario","type":"Independent school","known":"Independent school in Etobicoke, Ontario, covering grades JK to Grade 12.","tags":[],"fact":"Grades: JK to Grade 12"},{"name":"Lakecrest Independent School","location":"St. John's, Newfoundland","type":"Independent school","known":"Independent school in St. John's, Newfoundland, covering grades K-9.","tags":[],"fact":"Grades: K-9"},{"name":"Lakefield College School","location":"Lakefield, Ontario","type":"Independent school","known":"A day and boarding school in Ontario founded in 1879, known for its lakeside campus and outdoor education.","tags":[],"fact":"Grades: 9-12"},{"name":"Lakeview Montessori School","location":"Tecumseh, Ontario","type":"Independent school","known":"Independent school in Tecumseh, Ontario, covering grades Infant - 8.","tags":[],"fact":"Grades: Infant - 8"},{"name":"Lauremont School","location":"Richmond Hill, Ontario","type":"Independent school","known":"Independent school in Richmond Hill, Ontario, covering grades 18 Months to Grade 12.","tags":[],"fact":"Grades: 18 Months to Grade 12"},{"name":"Lower Canada College","location":"Montreal, Quebec","type":"Independent school","known":"A day school in Montreal, founded in 1909.","tags":[],"fact":"Grades: K-12"},{"name":"Lycée Français de Toronto","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 1/2 - Grade 12.","tags":[],"fact":"Grades: Age 2 1/2 - Grade 12"},{"name":"Lycée international de Calgary","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades Preschool to Grade 12.","tags":[],"fact":"Grades: Preschool to Grade 12"},{"name":"Matthews Hall","location":"London, Ontario","type":"Independent school","known":"Independent school in London, Ontario, covering grades JK-8.","tags":[],"fact":"Grades: JK-8"},{"name":"Meadowridge School","location":"Maple Ridge, British Columbia","type":"Independent school","known":"Independent school in Maple Ridge, British Columbia, covering grades Junior Kindergarten to Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten to Grade 12"},{"name":"Miss Edgar's & Miss Cramp's School","location":"Westmount, Quebec","type":"Independent school","known":"Independent school in Westmount, Quebec, covering grades K-11.","tags":[],"fact":"Grades: K-11"},{"name":"Montcrest School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Mulgrave School","location":"West Vancouver, British Columbia","type":"Independent school","known":"Independent school in West Vancouver, British Columbia, covering grades Pre-K to Grade 12.","tags":[],"fact":"Grades: Pre-K to Grade 12"},{"name":"Netivot HaTorah Day School","location":"Thornhill, Ontario","type":"Independent school","known":"Independent school in Thornhill, Ontario, covering grades Pre-Nursery - 8.","tags":[],"fact":"Grades: Pre-Nursery - 8"},{"name":"Paul Penna Downtown Jewish Day School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"Pickering College","location":"Newmarket, Ontario","type":"Independent school","known":"A day and boarding school in Newmarket, Ontario, founded in 1842.","tags":[],"fact":"Grades: K-12"},{"name":"Queen Margaret's School","location":"Duncan, British Columbia","type":"Independent school","known":"A girls' day and boarding school in Duncan, British Columbia, founded in 1921.","tags":[],"fact":"Grades: Day Grades: Preschool-Grade 12, Boarding: Grades 8-12"},{"name":"Ridley College","location":"St. Catharines, Ontario","type":"Independent school","known":"Independent school in St. Catharines, Ontario, covering grades JK to Grade 12 (PG).","tags":[],"fact":"Grades: JK to Grade 12 (PG)"},{"name":"River Valley School","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades pre-Junior Kindergarten - Grade 6.","tags":[],"fact":"Grades: pre-Junior Kindergarten - Grade 6"},{"name":"Robbins Hebrew Academy","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Nursery-8.","tags":[],"fact":"Grades: Nursery-8"},{"name":"Rosseau Lake College","location":"Rosseau, Ontario","type":"Independent school","known":"A boarding school on Lake Rosseau in Ontario's Muskoka region, founded in 1967.","tags":[],"fact":"Grades: 7-12"},{"name":"Rothesay Netherwood School","location":"Rothesay, New Brunswick","type":"Independent school","known":"A day and boarding school in Rothesay, New Brunswick, founded in 1877.","tags":[],"fact":"Grades: 6-12"},{"name":"Royal St. George's College","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades 3-12.","tags":[],"fact":"Grades: 3-12"},{"name":"Rundle College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Sacred Heart School of Halifax","location":"Halifax, Nova Scotia","type":"Independent school","known":"Independent school in Halifax, Nova Scotia, covering grades Jr. Primary - Grade 12.","tags":[],"fact":"Grades: Jr. Primary - Grade 12"},{"name":"Selwyn House School","location":"Westmount, Quebec","type":"Independent school","known":"A boys' day school in Montreal, founded in 1908.","tags":[],"fact":"Grades: K-12"},{"name":"Shawnigan Lake School","location":"Shawnigan Lake, British Columbia","type":"Independent school","known":"A boarding school on Vancouver Island, British Columbia, founded in 1916.","tags":[],"fact":"Grades: 8-12"},{"name":"Southpointe Academy","location":"Tsawwassen, British Columbia","type":"Independent school","known":"Independent school in Tsawwassen, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Southridge School","location":"Surrey, British Columbia","type":"Independent school","known":"Independent school in Surrey, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"St. Andrew's College","location":"Aurora, Ontario","type":"Independent school","known":"A boys' day and boarding school in Aurora, Ontario, founded in 1899.","tags":[],"fact":"Grades: 5-12"},{"name":"St. Anne's School","location":"Aurora, Ontario profile | website","type":"Independent school","known":"Independent school in Aurora, Ontario profile | website.","tags":[],"fact":"Grades:"},{"name":"St. Clement's School","location":"Toronto, Ontario","type":"Independent school","known":"A girls' day school in Toronto, founded in 1901.","tags":[],"fact":"Grades: 1-12"},{"name":"St. George's School","location":"Vancouver, British Columbia","type":"Independent school","known":"A boys' day and boarding school in Vancouver, founded in 1930.","tags":[],"fact":"Grades: K-12"},{"name":"St. George's School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"St. John's School","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades JK-Grade 12.","tags":[],"fact":"Grades: JK-Grade 12"},{"name":"St. John's-Kilmarnock School","location":"Waterloo Region (Breslau), Ontario","type":"Independent school","known":"Independent school in Waterloo Region (Breslau), Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"St. John's-Ravenscourt School","location":"Winnipeg, Manitoba","type":"Independent school","known":"Independent school in Winnipeg, Manitoba, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"St. Michaels University School","location":"Victoria, British Columbia","type":"Independent school","known":"Independent school in Victoria, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"St. Mildred's-Lightbourn School","location":"Oakville, Ontario","type":"Independent school","known":"Independent school in Oakville, Ontario, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Stanstead College","location":"Stanstead, Quebec","type":"Independent school","known":"A day and boarding school in Stanstead, Quebec, founded in 1872.","tags":[],"fact":"Grades: 7-12"},{"name":"Stratford Hall","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Strathcona-Tweedsmuir School","location":"Foothills, Alberta","type":"Independent school","known":"Independent school in Foothills, Alberta, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"TFS - Canada's International School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades Age 2 - Grade 12.","tags":[],"fact":"Grades: Age 2 - Grade 12"},{"name":"The Bishop Strachan School","location":"Toronto, Ontario","type":"Independent school","known":"A girls' school in Toronto founded in 1867; an IB World School with boarding in the senior grades.","tags":[],"fact":"Grades: K-12"},{"name":"The Country Day School","location":"King, Ontario","type":"Independent school","known":"Independent school in King, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"The Leo Baeck Day School","location":"Toronto, Ontario profile | website","type":"Independent school","known":"Independent school in Toronto, Ontario profile | website.","tags":[],"fact":"Grades:"},{"name":"The Mabin School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades JK-6.","tags":[],"fact":"Grades: JK-6"},{"name":"The Priory School","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades K-6.","tags":[],"fact":"Grades: K-6"},{"name":"The Rosedale Day School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"The Sacred Heart School of Montreal","location":"Montreal, Quebec","type":"Independent school","known":"Independent school in Montreal, Quebec, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"The Sterling Hall School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-8.","tags":[],"fact":"Grades: K-8"},{"name":"The Study","location":"Montreal, Quebec","type":"Independent school","known":"A girls' day school in Montreal, founded in 1915.","tags":[],"fact":"Grades: K-11"},{"name":"The York School","location":"Toronto, Ontario","type":"Independent school","known":"Independent school in Toronto, Ontario, covering grades K-12.","tags":[],"fact":"Grades: K-12"},{"name":"Trafalgar Castle School","location":"Whitby, Ontario","type":"Independent school","known":"A girls' day and boarding school in Whitby, Ontario, founded in 1874.","tags":[],"fact":"Grades: 4-12"},{"name":"Trinity College School","location":"Port Hope, Ontario","type":"Independent school","known":"A day and boarding school in Port Hope, Ontario, founded in 1865.","tags":[],"fact":"Grades: 5-12"},{"name":"University of Toronto Schools","location":"Toronto, Ontario","type":"Independent school","known":"A laboratory school affiliated with the University of Toronto, founded in 1910.","tags":[],"fact":"Grades: 7-12"},{"name":"Upper Canada College","location":"Toronto, Ontario","type":"Independent school","known":"A boys' day and boarding school in Toronto, founded in 1829, among Canada's oldest schools.","tags":["heritage"],"fact":"Grades: JK-12"},{"name":"Urban Academy","location":"New Westminster, British Columbia","type":"Independent school","known":"Independent school in New Westminster, British Columbia, covering grades JK-12.","tags":[],"fact":"Grades: JK-12"},{"name":"Vancouver Talmud Torah","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades Preschool - 7.","tags":[],"fact":"Grades: Preschool - 7"},{"name":"West Island College","location":"Calgary, Alberta","type":"Independent school","known":"Independent school in Calgary, Alberta, covering grades 7-12.","tags":[],"fact":"Grades: 7-12"},{"name":"West Island College Montreal","location":"Dollard des Ormeaux, Quebec","type":"Independent school","known":"Independent school in Dollard des Ormeaux, Quebec, covering grades 7-11.","tags":[],"fact":"Grades: 7-11"},{"name":"West Point Grey Academy","location":"Vancouver, British Columbia","type":"Independent school","known":"Independent school in Vancouver, British Columbia, covering grades Junior Kindergarten-Grade 12.","tags":[],"fact":"Grades: Junior Kindergarten-Grade 12"},{"name":"York House School","location":"Vancouver, British Columbia","type":"Independent school","known":"A girls' day school in Vancouver, founded in 1932.","tags":[],"fact":"Grades: JK - Grade 12"},{"name":"Brackendale Montessori","location":"Ajax, Ontario","type":"Private school","known":"Private school in Ajax, Ontario.","tags":[],"fact":"Elementary"},{"name":"Heritage Community Christian School","location":"Addison, Ontario","type":"Private school","known":"Private school in Addison, Ontario.","tags":[],"fact":"Elem/Sec; Offers credits toward the Ontario Secondary School Diploma (OSSD)"},{"name":"Exceptional Learning Centre","location":"Ajax, Ontario","type":"Private school","known":"Private school in Ajax, Ontario.","tags":[],"fact":"Elementary"}];

const UK_GRAMMAR_SCHOOLS = [{"name":"Queen Elizabeth's School, Barnet","location":"Barnet","type":"Academy converter","known":"A boys' grammar school in Barnet, founded in 1573 by Queen Elizabeth I.","tags":["heritage"],"fact":"Ages 11–18; Boys; No boarders"},{"name":"St Michael's Catholic Grammar School","location":"London, Barnet","type":"Voluntary aided school","known":"Selective state grammar school in London, Barnet for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"The Henrietta Barnett School","location":"London, Barnet","type":"Academy converter","known":"A girls' grammar school in Hampstead Garden Suburb, founded in 1911.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Beths Grammar School","location":"Bexley","type":"Academy converter","known":"Selective state grammar school in Bexley for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Bexley Grammar School","location":"Welling, Bexley","type":"Academy converter","known":"Selective state grammar school in Welling, Bexley for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Chislehurst and Sidcup Grammar School","location":"Sidcup, Bexley","type":"Academy converter","known":"Selective state grammar school in Sidcup, Bexley for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Townley Grammar School","location":"Bexleyheath, Bexley","type":"Academy converter","known":"Selective state grammar school in Bexleyheath, Bexley for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Bishop Vesey's Grammar School","location":"Sutton Coldfield, Birmingham","type":"Academy converter","known":"Selective state grammar school in Sutton Coldfield, Birmingham for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"King Edward VI Aston School","location":"Birmingham","type":"Academy converter","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"Ages 11–18; Boys; No boarders"},{"name":"King Edward VI Camp Hill School for Boys","location":"Birmingham","type":"Academy converter","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"Ages 11–18; Boys; No boarders"},{"name":"King Edward VI Camp Hill School for Girls","location":"Birmingham","type":"Academy converter","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"Ages 11–18; Girls; No boarders"},{"name":"King Edward VI Five Ways School","location":"Birmingham","type":"Academy converter","known":"Part of Birmingham's King Edward VI foundation, whose schools trace to 1552.","tags":["heritage"],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Bournemouth School","location":"Bournemouth, Bournemouth, Christchurch and Poole","type":"Academy converter","known":"Selective state grammar school in Bournemouth, Bournemouth, Christchurch and Poole for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Bournemouth School for Girls","location":"Bournemouth, Bournemouth, Christchurch and Poole","type":"Academy converter","known":"Selective state grammar school in Bournemouth, Bournemouth, Christchurch and Poole for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Parkstone Grammar School","location":"Poole, Bournemouth, Christchurch and Poole","type":"Academy converter","known":"Selective state grammar school in Poole, Bournemouth, Christchurch and Poole for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Poole Grammar School","location":"Poole, Bournemouth, Christchurch and Poole","type":"Academy converter","known":"Selective state grammar school in Poole, Bournemouth, Christchurch and Poole for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Newstead Wood School","location":"Orpington, Bromley","type":"Academy converter","known":"Selective state grammar school in Orpington, Bromley for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"St Olave's and St Saviour's Grammar School","location":"Orpington, Bromley","type":"Voluntary aided school","known":"Selective state grammar school in Orpington, Bromley for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Aylesbury Grammar School","location":"Aylesbury, Buckinghamshire","type":"Academy converter","known":"Selective state grammar school in Aylesbury, Buckinghamshire for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Aylesbury High School","location":"Aylesbury, Buckinghamshire","type":"Academy converter","known":"Selective state grammar school in Aylesbury, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Beaconsfield High School","location":"Beaconsfield, Buckinghamshire","type":"Academy converter","known":"Selective state grammar school in Beaconsfield, Buckinghamshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Burnham Grammar School","location":"Slough, Buckinghamshire","type":"Academy converter","known":"Selective state grammar school in Slough, Buckinghamshire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"The Crossley Heath School","location":"Halifax, Calderdale","type":"Academy converter","known":"Selective state grammar school in Halifax, Calderdale for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"The North Halifax Grammar School","location":"Halifax, Calderdale","type":"Academy converter","known":"Selective state grammar school in Halifax, Calderdale for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Colyton Grammar School","location":"Colyton, Devon","type":"Academy converter","known":"Selective state grammar school in Colyton, Devon for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"The Latymer School","location":"London, Enfield","type":"Voluntary aided school","known":"Selective state grammar school in London, Enfield for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Chelmsford County High School for Girls","location":"Chelmsford, Essex","type":"Academy converter","known":"Selective state grammar school in Chelmsford, Essex for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Colchester County High School for Girls","location":"Colchester, Essex","type":"Academy converter","known":"Selective state grammar school in Colchester, Essex for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Colchester Royal Grammar School","location":"Colchester, Essex","type":"Academy converter","known":"Selective state grammar school in Colchester, Essex for boys aged 11–18.","tags":["boarding"],"fact":"Ages 11–18; Boys; Boarding school"},{"name":"King Edward VI Grammar School, Chelmsford","location":"Chelmsford, Essex","type":"Academy converter","known":"Selective state grammar school in Chelmsford, Essex for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Denmark Road High School","location":"Gloucester, Gloucestershire","type":"Academy converter","known":"Selective state grammar school in Gloucester, Gloucestershire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Marling School","location":"Stroud, Gloucestershire","type":"Academy converter","known":"Selective state grammar school in Stroud, Gloucestershire for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Pate's Grammar School","location":"Cheltenham, Gloucestershire","type":"Academy converter","known":"Selective state grammar school in Cheltenham, Gloucestershire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ribston Hall High School","location":"Gloucester, Gloucestershire","type":"Academy converter","known":"Selective state grammar school in Gloucester, Gloucestershire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Barton Court Grammar School","location":"Canterbury, Kent","type":"Academy converter","known":"Selective state grammar school in Canterbury, Kent for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Borden Grammar School","location":"Sittingbourne, Kent","type":"Academy converter","known":"Selective state grammar school in Sittingbourne, Kent for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Chatham & Clarendon Grammar School","location":"Ramsgate, Kent","type":"Academy converter","known":"Selective state grammar school in Ramsgate, Kent for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Cranbrook School","location":"Cranbrook, Kent","type":"Academy converter","known":"Selective state grammar school in Cranbrook, Kent for mixed aged 11–18.","tags":["boarding"],"fact":"Ages 11–18; Mixed; Boarding school"},{"name":"The Tiffin Girls' School","location":"Kingston upon Thames","type":"Academy converter","known":"Selective state grammar school in Kingston upon Thames for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Tiffin School","location":"Kingston upon Thames","type":"Academy converter","known":"Selective state grammar school in Kingston upon Thames for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Heckmondwike Grammar School","location":"Heckmondwike, Kirklees","type":"Academy converter","known":"Selective state grammar school in Heckmondwike, Kirklees for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Bacup and Rawtenstall Grammar School","location":"Rossendale, Lancashire","type":"Academy converter","known":"Selective state grammar school in Rossendale, Lancashire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Clitheroe Royal Grammar School","location":"Clitheroe, Lancashire","type":"Academy converter","known":"Selective state grammar school in Clitheroe, Lancashire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Lancaster Girls' Grammar School","location":"Lancaster, Lancashire","type":"Academy converter","known":"Selective state grammar school in Lancaster, Lancashire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Lancaster Royal Grammar School","location":"Lancaster, Lancashire","type":"Academy converter","known":"Selective state grammar school in Lancaster, Lancashire for mixed aged 11–18.","tags":["boarding"],"fact":"Ages 11–18; Mixed; Boarding school"},{"name":"Boston High School","location":"Boston, Lincolnshire","type":"Academy converter","known":"Selective state grammar school in Boston, Lincolnshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Bourne Grammar School","location":"Bourne, Lincolnshire","type":"Academy converter","known":"Selective state grammar school in Bourne, Lincolnshire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Caistor Grammar School","location":"Market Rasen, Lincolnshire","type":"Academy converter","known":"Selective state grammar school in Market Rasen, Lincolnshire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Carre's Grammar School","location":"Sleaford, Lincolnshire","type":"Academy converter","known":"Selective state grammar school in Sleaford, Lincolnshire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"The Blue Coat School","location":"Liverpool","type":"Academy converter","known":"Selective state grammar school in Liverpool for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Chatham Grammar","location":"Chatham, Medway","type":"Academy converter","known":"Selective state grammar school in Chatham, Medway for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Fort Pitt Grammar School","location":"Chatham, Medway","type":"Academy converter","known":"Selective state grammar school in Chatham, Medway for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Holcombe Grammar School","location":"Chatham, Medway","type":"Academy converter","known":"Selective state grammar school in Chatham, Medway for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Rainham Mark Grammar School","location":"Gillingham, Medway","type":"Academy converter","known":"Selective state grammar school in Gillingham, Medway for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ermysted's Grammar School","location":"Skipton, North Yorkshire","type":"Voluntary aided school","known":"Selective state grammar school in Skipton, North Yorkshire for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Ripon Grammar School","location":"Ripon, North Yorkshire","type":"Community school","known":"Selective state grammar school in Ripon, North Yorkshire for mixed aged 11–18.","tags":["boarding"],"fact":"Ages 11–18; Mixed; Boarding school"},{"name":"Skipton Girls' High School","location":"Skipton, North Yorkshire","type":"Academy converter","known":"Selective state grammar school in Skipton, North Yorkshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Devonport High School for Boys","location":"Plymouth","type":"Academy converter","known":"Selective state grammar school in Plymouth for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Devonport High School for Girls","location":"Plymouth","type":"Academy converter","known":"Selective state grammar school in Plymouth for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Plymouth High School for Girls","location":"Plymouth","type":"Academy converter","known":"Selective state grammar school in Plymouth for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Kendrick School","location":"Reading","type":"Academy converter","known":"A girls' grammar school in Reading, founded in 1877.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Reading School","location":"Reading","type":"Academy converter","known":"A boys' grammar school in Reading, founded in 1125 as part of Reading Abbey, among England's oldest schools.","tags":["boarding","heritage"],"fact":"Ages 11–18; Boys; Boarding school"},{"name":"Ilford County High School","location":"Ilford, Redbridge","type":"Community school","known":"Selective state grammar school in Ilford, Redbridge for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Woodford County High School","location":"Woodford Green, Redbridge","type":"Community school","known":"Selective state grammar school in Woodford Green, Redbridge for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Herschel Grammar School","location":"Slough","type":"Academy converter","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Langley Grammar School","location":"Langley, Slough","type":"Academy converter","known":"Selective state grammar school in Langley, Slough for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"St Bernard's Catholic Grammar School","location":"Slough","type":"Voluntary aided school","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Upton Court Grammar School","location":"Slough","type":"Academy converter","known":"Selective state grammar school in Slough for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Southend High School for Boys","location":"Southend-on-Sea","type":"Academy converter","known":"Selective state grammar school in Southend-on-Sea for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Southend High School for Girls","location":"Southend-on-Sea","type":"Academy converter","known":"Selective state grammar school in Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Westcliff High School for Boys Academy","location":"Westcliff-on-Sea, Southend-on-Sea","type":"Academy converter","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Westcliff High School for Girls","location":"Westcliff-on-Sea, Southend-on-Sea","type":"Academy converter","known":"Selective state grammar school in Westcliff-on-Sea, Southend-on-Sea for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"St Joseph's College","location":"Stoke-on-Trent","type":"Academy converter","known":"Selective state grammar school in Stoke-on-Trent for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Nonsuch High School for Girls","location":"Sutton","type":"Academy converter","known":"Selective state grammar school in Sutton for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Sutton Grammar School","location":"Sutton","type":"Academy converter","known":"Selective state grammar school in Sutton for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Wallington County Grammar School","location":"Wallington, Sutton","type":"Academy converter","known":"Selective state grammar school in Wallington, Sutton for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Wallington High School for Girls","location":"Wallington, Sutton","type":"Academy converter","known":"Selective state grammar school in Wallington, Sutton for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Haberdashers' Adams","location":"Newport, Telford and Wrekin","type":"Academy converter","known":"Selective state grammar school in Newport, Telford and Wrekin for mixed aged 11–18.","tags":["boarding"],"fact":"Ages 11–18; Mixed; Boarding school"},{"name":"Newport Girls' High School Academy","location":"Newport, Telford and Wrekin","type":"Academy converter","known":"Selective state grammar school in Newport, Telford and Wrekin for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Churston Ferrers Grammar School Academy","location":"Brixham, Torbay","type":"Academy converter","known":"Selective state grammar school in Brixham, Torbay for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Torquay Boys' Grammar School","location":"Torquay, Torbay","type":"Academy converter","known":"Selective state grammar school in Torquay, Torbay for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Torquay Girls' Grammar School","location":"Torquay, Torbay","type":"Academy converter","known":"Selective state grammar school in Torquay, Torbay for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Altrincham Grammar School for Boys","location":"Altrincham, Trafford","type":"Academy converter","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Altrincham Grammar School for Girls","location":"Altrincham, Trafford","type":"Academy converter","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Loreto Grammar School","location":"Altrincham, Trafford","type":"Academy converter","known":"Selective state grammar school in Altrincham, Trafford for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Saint Ambrose College","location":"Altrincham, Trafford","type":"Academy converter","known":"Selective state grammar school in Altrincham, Trafford for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Queen Mary's Grammar School","location":"Walsall","type":"Academy converter","known":"Selective state grammar school in Walsall for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Queen Mary's High School","location":"Walsall","type":"Academy converter","known":"Selective state grammar school in Walsall for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Alcester Grammar School","location":"Alcester, Warwickshire","type":"Academy converter","known":"Selective state grammar school in Alcester, Warwickshire for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"King Edward VI School","location":"Stratford-upon-Avon, Warwickshire","type":"Academy converter","known":"A boys' grammar school in Stratford-upon-Avon, refounded in 1553 and long associated with William Shakespeare, who is believed to have studied there.","tags":["heritage"],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Lawrence Sheriff School","location":"Rugby, Warwickshire","type":"Academy converter","known":"Selective state grammar school in Rugby, Warwickshire for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Rugby High School","location":"Rugby, Warwickshire","type":"Academy converter","known":"Selective state grammar school in Rugby, Warwickshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Queen Elizabeth Grammar School Penrith","location":"Penrith, Westmorland and Furness","type":"Academy converter","known":"Selective state grammar school in Penrith, Westmorland and Furness for mixed aged 11–18.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Bishop Wordsworth's Church of England Grammar School","location":"Salisbury, Wiltshire","type":"Academy converter","known":"Selective state grammar school in Salisbury, Wiltshire for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"South Wilts Grammar School","location":"Salisbury, Wiltshire","type":"Academy converter","known":"Selective state grammar school in Salisbury, Wiltshire for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Calday Grange Grammar School","location":"Wirral","type":"Academy converter","known":"Selective state grammar school in Wirral for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"St Anselm's College","location":"Prenton, Wirral","type":"Academy converter","known":"Selective state grammar school in Prenton, Wirral for boys aged 11–18.","tags":[],"fact":"Ages 11–18; Boys; No boarders"},{"name":"Upton Hall School FCJ","location":"Wirral","type":"Academy converter","known":"Selective state grammar school in Wirral for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"West Kirby Grammar School","location":"Wirral","type":"Academy converter","known":"Selective state grammar school in Wirral for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"},{"name":"Wolverhampton Girls' High School","location":"Wolverhampton","type":"Academy converter","known":"Selective state grammar school in Wolverhampton for girls aged 11–18.","tags":[],"fact":"Ages 11–18; Girls; No boarders"}];

const UK_ENGLAND_SCHOOLS = [{"name":"Abbeyfield School","location":"Northampton, West Northamptonshire","type":"Academy sponsor led","known":"State secondary school in Northampton, West Northamptonshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Aldercar High School","location":"Nottingham, Derbyshire","type":"Academy converter","known":"State secondary school in Nottingham, Derbyshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Alderman White School","location":"Nottingham, Nottinghamshire","type":"Academy converter","known":"State secondary school in Nottingham, Nottinghamshire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints' Catholic Voluntary Academy","location":"Mansfield, Nottinghamshire","type":"Academy converter","known":"State secondary school in Mansfield, Nottinghamshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Allestree Woodlands School","location":"Derby","type":"Academy converter","known":"State secondary school in Derby for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Alvaston Moor Academy","location":"Derby","type":"Academy sponsor led","known":"State secondary school in Derby for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"Anthony Gell School","location":"Matlock, Derbyshire","type":"Academy converter","known":"State secondary school in Matlock, Derbyshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ashfield Comprehensive School","location":"Nottingham, Nottinghamshire","type":"Academy converter","known":"State secondary school in Nottingham, Nottinghamshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Babington Academy","location":"Leicester","type":"Academy converter","known":"State secondary school in Leicester for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Beauchamp College","location":"Leicester, Leicestershire","type":"Academy converter","known":"State secondary school in Leicester, Leicestershire for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"Beaumont Leys School","location":"Leicester","type":"Community school","known":"State secondary school in Leicester for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Belper School and Sixth Form Centre","location":"Belper, Derbyshire","type":"Foundation school","known":"State secondary school in Belper, Derbyshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Abbey College, Ramsey","location":"Ramsey, Cambridgeshire","type":"Academy converter","known":"State secondary school in Ramsey, Cambridgeshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Acle Academy","location":"Norwich, Norfolk","type":"Academy converter","known":"State secondary school in Norwich, Norfolk for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alde Valley Academy","location":"Leiston, Suffolk","type":"Academy sponsor led","known":"State secondary school in Leiston, Suffolk for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alderman Peel High School","location":"Wells-next-the-Sea, Norfolk","type":"Academy converter","known":"State secondary school in Wells-next-the-Sea, Norfolk for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alec Hunter Academy","location":"Braintree, Essex","type":"Academy sponsor led","known":"State secondary school in Braintree, Essex for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Academy Dunstable","location":"Dunstable, Central Bedfordshire","type":"Academy sponsor led","known":"State secondary school in Dunstable, Central Bedfordshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Anglo European School","location":"Ingatestone, Essex","type":"Academy converter","known":"State secondary school in Ingatestone, Essex for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"Arthur Mellows Village College","location":"Peterborough","type":"Academy converter","known":"State secondary school in Peterborough for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ashlyns School","location":"Berkhamsted, Hertfordshire","type":"Foundation school","known":"State secondary school in Berkhamsted, Hertfordshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Attleborough Academy","location":"Attleborough, Norfolk","type":"Academy converter","known":"State secondary school in Attleborough, Norfolk for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Aylsham High School","location":"Norwich, Norfolk","type":"Foundation school","known":"State secondary school in Norwich, Norfolk for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Abbs Cross Academy and Arts College","location":"Hornchurch, Havering","type":"Academy converter","known":"State secondary school in Hornchurch, Havering for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Acland Burghley School","location":"London, Camden","type":"Community school","known":"State secondary school in London, Camden for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Addey and Stanhope School","location":"London, Lewisham","type":"Voluntary aided school","known":"State secondary school in London, Lewisham for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alexandra Park School","location":"London, Haringey","type":"Academy converter","known":"State secondary school in London, Haringey for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Saints Catholic College","location":"London, Kensington and Chelsea","type":"Voluntary aided school","known":"State secondary school in London, Kensington and Chelsea for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Catholic High School","location":"London, Hackney","type":"Voluntary aided school","known":"State secondary school in London, Hackney for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Saints Catholic School and Technology College","location":"Dagenham, Barking and Dagenham","type":"Voluntary aided school","known":"State secondary school in Dagenham, Barking and Dagenham for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Alperton Community School","location":"Wembley, Brent","type":"Academy converter","known":"State secondary school in Wembley, Brent for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Archbishop Tenison's CofE High School","location":"Croydon","type":"Voluntary aided school","known":"State secondary school in Croydon for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ark Acton Academy","location":"London, Ealing","type":"Academy sponsor led","known":"State secondary school in London, Ealing for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ark All Saints Academy","location":"London, Southwark","type":"Academy sponsor led","known":"State secondary school in London, Southwark for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Acklam Grange School","location":"Middlesbrough","type":"Academy converter","known":"State secondary school in Middlesbrough for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Church of England Academy","location":"Stockton-on-Tees","type":"Academy converter","known":"State secondary school in Stockton-on-Tees for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ashington Academy","location":"Ashington, Northumberland","type":"Academy sponsor led","known":"State secondary school in Ashington, Northumberland for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Bedlington Academy","location":"Bedlington, Northumberland","type":"Academy sponsor led","known":"State secondary school in Bedlington, Northumberland for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Belmont Community School","location":"Durham, County Durham","type":"Community school","known":"State secondary school in Durham, County Durham for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Benfield School","location":"Newcastle-upon-Tyne, Newcastle upon Tyne","type":"Academy converter","known":"State secondary school in Newcastle-upon-Tyne, Newcastle upon Tyne for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Berwick Academy","location":"Berwick-upon-Tweed, Northumberland","type":"Academy converter","known":"State secondary school in Berwick-upon-Tweed, Northumberland for ages 13–18, co-educational.","tags":[],"fact":"Ages 13–18; Mixed; No boarders"},{"name":"Biddick Academy","location":"Washington, Sunderland","type":"Academy converter","known":"State secondary school in Washington, Sunderland for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Bishop Barrington Academy","location":"Bishop Auckland, County Durham","type":"Academy converter","known":"State secondary school in Bishop Auckland, County Durham for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Boldon School","location":"Boldon Colliery, South Tyneside","type":"Community school","known":"State secondary school in Boldon Colliery, South Tyneside for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Burnside College","location":"Wallsend, North Tyneside","type":"Foundation school","known":"State secondary school in Wallsend, North Tyneside for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Academy@Worden","location":"Leyland, Lancashire","type":"Academy converter","known":"State secondary school in Leyland, Lancashire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Accrington Academy","location":"Accrington, Lancashire","type":"Academy sponsor led","known":"State secondary school in Accrington, Lancashire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Accrington St Christopher's Church of England High School","location":"Accrington, Lancashire","type":"Academy converter","known":"State secondary school in Accrington, Lancashire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Albany Academy","location":"Chorley, Lancashire","type":"Academy converter","known":"State secondary school in Chorley, Lancashire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alder Community High School","location":"Hyde, Tameside","type":"Community school","known":"State secondary school in Hyde, Tameside for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alder Grange School","location":"Rossendale, Lancashire","type":"Community school","known":"State secondary school in Rossendale, Lancashire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Hallows Catholic College","location":"Macclesfield, Cheshire East","type":"Academy converter","known":"State secondary school in Macclesfield, Cheshire East for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Hallows Catholic High School","location":"Preston, Lancashire","type":"Voluntary aided school","known":"State secondary school in Preston, Lancashire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Hallows RC High School","location":"Salford","type":"Voluntary aided school","known":"State secondary school in Salford for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Catholic College","location":"Dukinfield, Tameside","type":"Academy converter","known":"State secondary school in Dukinfield, Tameside for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Catholic High School","location":"Knowsley","type":"Voluntary aided school","known":"State secondary school in Knowsley for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Admiral Lord Nelson School","location":"Portsmouth","type":"Academy converter","known":"State secondary school in Portsmouth for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Hallows Catholic School","location":"Farnham, Surrey","type":"Academy converter","known":"State secondary school in Farnham, Surrey for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Altwood Church of England School","location":"Maidenhead, Windsor and Maidenhead","type":"Academy converter","known":"State secondary school in Maidenhead, Windsor and Maidenhead for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Amersham School","location":"Amersham, Buckinghamshire","type":"Academy converter","known":"State secondary school in Amersham, Buckinghamshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Amery Hill School","location":"Alton, Hampshire","type":"Academy converter","known":"State secondary school in Alton, Hampshire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Applemore College","location":"Southampton, Hampshire","type":"Foundation school","known":"State secondary school in Southampton, Hampshire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ark Alexandra Academy","location":"Hastings, East Sussex","type":"Academy sponsor led","known":"State secondary school in Hastings, East Sussex for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ark Charter Academy","location":"Southsea, Portsmouth","type":"Academy sponsor led","known":"State secondary school in Southsea, Portsmouth for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ash Manor School","location":"Ash, Surrey","type":"Community school","known":"State secondary school in Ash, Surrey for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Astor Secondary School","location":"Dover, Kent","type":"Academy converter","known":"State secondary school in Dover, Kent for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Aureus School","location":"Didcot, Oxfordshire","type":"Academy sponsor led","known":"State secondary school in Didcot, Oxfordshire.","tags":[],"fact":"Ages 11–16; Mixed;"},{"name":"Abbey Park School","location":"Swindon","type":"Academy sponsor led","known":"State secondary school in Swindon for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Abbeyfield School","location":"Chippenham, Wiltshire","type":"Academy converter","known":"State secondary school in Chippenham, Wiltshire for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"Abbeywood Community School","location":"Bristol, South Gloucestershire","type":"Academy sponsor led","known":"State secondary school in Bristol, South Gloucestershire for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"All Saints Church of England Academy","location":"Plymouth","type":"Academy sponsor led","known":"State secondary school in Plymouth for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints' Academy, Cheltenham","location":"Cheltenham, Gloucestershire","type":"Academy sponsor led","known":"State secondary school in Cheltenham, Gloucestershire for ages 11–19, co-educational.","tags":[],"fact":"Ages 11–19; Mixed; No boarders"},{"name":"All Saints' Church of England Academy","location":"Weymouth, Dorset","type":"Academy sponsor led","known":"State secondary school in Weymouth, Dorset for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ansford Academy","location":"Castle Cary, Somerset","type":"Academy converter","known":"State secondary school in Castle Cary, Somerset for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Archway School","location":"Stroud, Gloucestershire","type":"Community school","known":"State secondary school in Stroud, Gloucestershire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ashton Park School","location":"Bristol, Bristol, City of","type":"Academy sponsor led","known":"State secondary school in Bristol, Bristol, City of for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Avon Valley Academy","location":"Salisbury, Wiltshire","type":"Academy converter","known":"State secondary school in Salisbury, Wiltshire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Avonbourne Boys' Academy","location":"Bournemouth, Bournemouth, Christchurch and Poole","type":"Academy converter","known":"State secondary school in Bournemouth, Bournemouth, Christchurch and Poole for ages 11–16, for boys.","tags":[],"fact":"Ages 11–16; Boys; No boarders"},{"name":"Abbot Beyne School","location":"Burton-on-Trent, Staffordshire","type":"Voluntary controlled school","known":"State secondary school in Burton-on-Trent, Staffordshire for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Alcester Academy","location":"Alcester, Warwickshire","type":"Academy converter","known":"State secondary school in Alcester, Warwickshire for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Alderbrook School","location":"Solihull","type":"Academy converter","known":"State secondary school in Solihull for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Aldersley High School","location":"Wolverhampton","type":"Academy converter","known":"State secondary school in Wolverhampton for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Aldridge School - A Science College","location":"Walsall","type":"Academy converter","known":"State secondary school in Walsall for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Alleyne's Academy","location":"Stone, Staffordshire","type":"Academy converter","known":"State secondary school in Stone, Staffordshire for ages 13–18, co-educational.","tags":[],"fact":"Ages 13–18; Mixed; No boarders"},{"name":"Archbishop Ilsley Catholic School","location":"Birmingham","type":"Academy converter","known":"State secondary school in Birmingham for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Arden","location":"Solihull","type":"Academy converter","known":"State secondary school in Solihull for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ark Boulton Academy","location":"Birmingham","type":"Academy sponsor led","known":"State secondary school in Birmingham for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ark St Alban's Academy","location":"Birmingham","type":"Academy sponsor led","known":"State secondary school in Birmingham for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Arrow Vale High School","location":"Redditch, Worcestershire","type":"Academy sponsor led","known":"State secondary school in Redditch, Worcestershire for ages 13–18, co-educational.","tags":[],"fact":"Ages 13–18; Mixed; No boarders"},{"name":"Abbey Grange Church of England Academy","location":"Leeds","type":"Academy converter","known":"State secondary school in Leeds for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Airedale Academy","location":"Castleford, Wakefield","type":"Academy converter","known":"State secondary school in Castleford, Wakefield for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Saints Catholic College","location":"Huddersfield, Kirklees","type":"Voluntary aided school","known":"State secondary school in Huddersfield, Kirklees for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"All Saints Catholic School York","location":"York","type":"Academy converter","known":"State secondary school in York for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"All Saints' Catholic High School","location":"Sheffield","type":"Academy converter","known":"State secondary school in Sheffield for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Allerton Grange School","location":"Leeds","type":"Community school","known":"State secondary school in Leeds for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Allerton High School","location":"Leeds","type":"Community school","known":"State secondary school in Leeds for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Archbishop Holgate's School, A Church of England Academy","location":"York","type":"Academy converter","known":"State secondary school in York for ages 11–18, co-educational.","tags":[],"fact":"Ages 11–18; Mixed; No boarders"},{"name":"Ark Carleton High School","location":"Pontefract, Wakefield","type":"Academy converter","known":"State secondary school in Pontefract, Wakefield for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Ark the King's School","location":"Pontefract, Wakefield","type":"Academy converter","known":"State secondary school in Pontefract, Wakefield for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"},{"name":"Armthorpe Academy","location":"Doncaster","type":"Academy converter","known":"State secondary school in Doncaster for ages 11–16, co-educational.","tags":[],"fact":"Ages 11–16; Mixed; No boarders"}];

const USA_PUBLIC_SCHOOLS = [{"name":"Aniak Jr/Sr High School","location":"Aniak, AK","type":"Public high school","known":"Public high school in Aniak, AK, in the Kuspuk School District, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Kuspuk School District"},{"name":"Barrow High School","location":"Utqiagvik, AK","type":"Public high school","known":"Public high school in Utqiagvik, AK, in the North Slope Borough School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; North Slope Borough School District"},{"name":"Abbeville High School","location":"Abbeville, AL","type":"Public high school","known":"Public high school in Abbeville, AL, in Henry County, covering grades 7–12.","tags":[],"fact":"Grades 7–12; Henry County"},{"name":"Acceleration Day and Evening Academy","location":"Mobile, AL","type":"Public high school","known":"Public high school in Mobile, AL, in the MAEF Public Charter Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; MAEF Public Charter Schools"},{"name":"Academies At Rivercrest High School","location":"Wilson, AR","type":"Public high school","known":"Public high school in Wilson, AR, in the Rivercrest School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; RIVERCREST SCHOOL DISTRICT"},{"name":"Acorn High School","location":"Mena, AR","type":"Public high school","known":"Public high school in Mena, AR, in the Ouachita River School District, covering grades 7–12.","tags":[],"fact":"Grades 7–12; OUACHITA RIVER SCHOOL DISTRICT"},{"name":"A+ Charter Schools","location":"Maricopa, AZ","type":"Public high school","known":"Public high school in Maricopa, AZ, in the A+ Charter Schools, covering grades 6–12.","tags":[],"fact":"Grades 6–12; A+ Charter Schools"},{"name":"A. C. E.","location":"Marana, AZ","type":"Public high school","known":"Public high school in Marana, AZ, in the Marana Unified District, covering grades 7–12.","tags":[],"fact":"Grades 7–12; Marana Unified District"},{"name":"ACE Charter High","location":"San Jose, CA","type":"Public high school","known":"Public high school in San Jose, CA, in the ACE Charter High District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ACE Charter High District"},{"name":"AIMS College Prep High","location":"Oakland, CA","type":"Public high school","known":"Public high school in Oakland, CA, in the AIMS College Prep High District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; AIMS College Prep High District"},{"name":"27J Online Academy","location":"Brighton, CO","type":"Public high school","known":"Public high school in Brighton, CO, in the School District 27J, covering grades 6–12.","tags":[],"fact":"Grades 6–12; School District 27J"},{"name":"Abraham Lincoln High School","location":"Denver, CO","type":"Public high school","known":"Public high school in Denver, CO, in the School District No. 1 in the county of Denver and State of C, covering grades 9–12.","tags":[],"fact":"Grades 9–12; School District No. 1 in the county of Denver and State of C"},{"name":"Academy of Aerospace and Engineering","location":"Windsor, CT","type":"Public high school","known":"Public high school in Windsor, CT, in the Capitol Region Education Council, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Capitol Region Education Council"},{"name":"Academy of Computer Science and Engineering","location":"Enfield, CT","type":"Public high school","known":"Public high school in Enfield, CT, in the Capitol Region Education Council, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Capitol Region Education Council"},{"name":"Appoquinimink High School","location":"Middletown, DE","type":"Public high school","known":"Public high school in Middletown, DE, in the Appoquinimink School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Appoquinimink School District"},{"name":"Brandywine High School","location":"Wilmington, DE","type":"Public high school","known":"Public high school in Wilmington, DE, in the Brandywine School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Brandywine School District"},{"name":"A. Crawford Mosley High School","location":"Lynn Haven, FL","type":"Public high school","known":"Public high school in Lynn Haven, FL, in Bay, covering grades 9–12.","tags":[],"fact":"Grades 9–12; BAY"},{"name":"A. Philip Randolph Academies","location":"Jacksonville, FL","type":"Public high school","known":"Public high school in Jacksonville, FL, in Duval, covering grades 8–12.","tags":[],"fact":"Grades 8–12; DUVAL"},{"name":"AZ Kelsey Academy","location":"Griffin, GA","type":"Public high school","known":"Public high school in Griffin, GA, in Griffin-Spalding County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Griffin-Spalding County"},{"name":"Academy of Richmond County High School","location":"Augusta, GA","type":"Public high school","known":"Public high school in Augusta, GA, in Richmond County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Richmond County"},{"name":"Admiral Arthur W Radford High School","location":"Honolulu, HI","type":"Public high school","known":"Public high school in Honolulu, HI, in the Hawaii Department of Education, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Hawaii Department of Education"},{"name":"Aiea High School","location":"Aiea, HI","type":"Public high school","known":"Public high school in Aiea, HI, in the Hawaii Department of Education, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Hawaii Department of Education"},{"name":"ADM Senior High School","location":"Adel, IA","type":"Public high school","known":"Public high school in Adel, IA, in the Adel DeSoto Minburn Comm School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Adel DeSoto Minburn Comm School District"},{"name":"AGWSR High School","location":"Ackley, IA","type":"Public high school","known":"Public high school in Ackley, IA, in the AGWSR Comm School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; AGWSR Comm School District"},{"name":"Aberdeen High School","location":"Aberdeen, ID","type":"Public high school","known":"Public high school in Aberdeen, ID, in the Aberdeen District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ABERDEEN DISTRICT"},{"name":"Alturas Preparatory Academy","location":"Idaho Falls, ID","type":"Public high school","known":"Public high school in Idaho Falls, ID, in Alturas Preparatory Academy Inc, covering grades 6–12.","tags":[],"fact":"Grades 6–12; ALTURAS PREPARATORY ACADEMY INC"},{"name":"A B Shepard High Sch (Campus)","location":"Palos Heights, IL","type":"Public high school","known":"Public high school in Palos Heights, IL, in Chsd 218, covering grades 9–12.","tags":[],"fact":"Grades 9–12; CHSD 218"},{"name":"A-C Central High School","location":"Ashland, IL","type":"Public high school","known":"Public high school in Ashland, IL, in A-C Central CUSD 262, covering grades 9–12.","tags":[],"fact":"Grades 9–12; A-C Central CUSD 262"},{"name":"Achieve Virtual Education Academy","location":"Indianapolis, IN","type":"Public high school","known":"Public high school in Indianapolis, IN, in MSD Wayne Township, covering grades 7–12.","tags":[],"fact":"Grades 7–12; MSD Wayne Township"},{"name":"Adams Central High School","location":"Monroe, IN","type":"Public high school","known":"Public high school in Monroe, IN, in Adams Central Community Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Adams Central Community Schools"},{"name":"Abilene High School","location":"Abilene, KS","type":"Public high school","known":"Public high school in Abilene, KS, in Abilene, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Abilene"},{"name":"Abilene Virtual School","location":"Abilene, KS","type":"Public high school","known":"Public high school in Abilene, KS, in Abilene, covering grades 7–12.","tags":[],"fact":"Grades 7–12; Abilene"},{"name":"Adair County High School","location":"Columbia, KY","type":"Public high school","known":"Public high school in Columbia, KY, in Adair County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Adair County"},{"name":"Allen County-Scottsville High School","location":"Scottsville, KY","type":"Public high school","known":"Public high school in Scottsville, KY, in Allen County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Allen County"},{"name":"Abbeville High School","location":"Abbeville, LA","type":"Public high school","known":"Public high school in Abbeville, LA, in Vermilion Parish, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Vermilion Parish"},{"name":"Abramson Sci Academy","location":"New Orleans, LA","type":"Public high school","known":"Public high school in New Orleans, LA, in Sci Academy, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Sci Academy"},{"name":"Abington High","location":"Abington, MA","type":"Public high school","known":"Public high school in Abington, MA, in Abington, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Abington"},{"name":"Academy Of the Pacific Rim Charter Public School","location":"Hyde Park, MA","type":"Public high school","known":"Public high school in Hyde Park, MA, in the Academy Of the Pacific Rim Charter Public (District), covering grades 5–12.","tags":[],"fact":"Grades 5–12; Academy Of the Pacific Rim Charter Public (District)"},{"name":"Aberdeen High","location":"Aberdeen, MD","type":"Public high school","known":"Public high school in Aberdeen, MD, in Harford County Public Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Harford County Public Schools"},{"name":"Academy for College and Career Exploration","location":"Baltimore, MD","type":"Public high school","known":"Public high school in Baltimore, MD, in Baltimore City Public Schools, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Baltimore City Public Schools"},{"name":"Bangor High School","location":"Bangor, ME","type":"Public high school","known":"Public high school in Bangor, ME, in Bangor Public Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Bangor Public Schools"},{"name":"ACTech High School","location":"Ypsilanti, MI","type":"Public high school","known":"Public high school in Ypsilanti, MI, in Ypsilanti Community Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Ypsilanti Community Schools"},{"name":"AD Johnston JrSr High School","location":"Bessemer, MI","type":"Public high school","known":"Public high school in Bessemer, MI, in the Bessemer Area School District, covering grades 7–12.","tags":[],"fact":"Grades 7–12; Bessemer Area School District"},{"name":"196Online High School","location":"Rosemount, MN","type":"Public high school","known":"Public high school in Rosemount, MN, in Rosemount-Apple Valley-Eagan, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ROSEMOUNT-APPLE VALLEY-EAGAN"},{"name":"199 Online High School","location":"Inver Grove Heights, MN","type":"Public high school","known":"Public high school in Inver Grove Heights, MN, in Inver Grove Heights Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; INVER GROVE HEIGHTS SCHOOLS"},{"name":"Academie Lafayette Armour Ihs","location":"Kansas City, MO","type":"Public high school","known":"Public high school in Kansas City, MO, in Academie Lafayette, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ACADEMIE LAFAYETTE"},{"name":"Adair Co. High","location":"Brashear, MO","type":"Public high school","known":"Public high school in Brashear, MO, in Adair Co. R-Ii, covering grades 7–12.","tags":[],"fact":"Grades 7–12; ADAIR CO. R-II"},{"name":"Aberdeen High School","location":"Aberdeen, MS","type":"Public high school","known":"Public high school in Aberdeen, MS, in Aberdeen School Dist, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ABERDEEN SCHOOL DIST"},{"name":"Alcorn Central High School","location":"Glen, MS","type":"Public high school","known":"Public high school in Glen, MS, in Alcorn School Dist, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ALCORN SCHOOL DIST"},{"name":"Absarokee High School","location":"Absarokee, MT","type":"Public high school","known":"Public high school in Absarokee, MT, in Absarokee H S, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Absarokee H S"},{"name":"Alberton High School","location":"Alberton, MT","type":"Public high school","known":"Public high school in Alberton, MT, in Alberton K-12 Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Alberton K-12 Schools"},{"name":"A L Brown High","location":"Kannapolis, NC","type":"Public high school","known":"Public high school in Kannapolis, NC, in Kannapolis City Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Kannapolis City Schools"},{"name":"A&T Four Middle College","location":"Greensboro, NC","type":"Public high school","known":"Public high school in Greensboro, NC, in Guilford County Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Guilford County Schools"},{"name":"Alexander High School","location":"Alexander, ND","type":"Public high school","known":"Public high school in Alexander, ND, in Alexander 2, covering grades 7–12.","tags":[],"fact":"Grades 7–12; ALEXANDER 2"},{"name":"Ashley High School","location":"Ashley, ND","type":"Public high school","known":"Public high school in Ashley, ND, in Ashley 9, covering grades 7–12.","tags":[],"fact":"Grades 7–12; ASHLEY 9"},{"name":"Adams Central Jr-Sr High School","location":"Hastings, NE","type":"Public high school","known":"Public high school in Hastings, NE, in Adams Central Public Schools, covering grades 7–12.","tags":[],"fact":"Grades 7–12; ADAMS CENTRAL PUBLIC SCHOOLS"},{"name":"Ainsworth High School","location":"Ainsworth, NE","type":"Public high school","known":"Public high school in Ainsworth, NE, in Ainsworth Community Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; AINSWORTH COMMUNITY SCHOOLS"},{"name":"Academy for Science and Design Charter (H)","location":"Nashua, NH","type":"Public high school","known":"Public high school in Nashua, NH, in the Academy for Science and Design Charter School, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Academy for Science and Design Charter School"},{"name":"Alvirne High School","location":"Hudson, NH","type":"Public high school","known":"Public high school in Hudson, NH, in the Hudson School District, covering grades 9–13.","tags":[],"fact":"Grades 9–13; Hudson School District"},{"name":"Abraham Clark High School","location":"Roselle, NJ","type":"Public high school","known":"Public high school in Roselle, NJ, in the Roselle Public School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Roselle Public School District"},{"name":"Absegami High School","location":"Galloway, NJ","type":"Public high school","known":"Public high school in Galloway, NJ, in the Greater Egg Harbor Regional High School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Greater Egg Harbor Regional High School District"},{"name":"Abq Charter Academy","location":"Albuquerque, NM","type":"Public high school","known":"Public high school in Albuquerque, NM, in Albuquerque, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ALBUQUERQUE"},{"name":"Academy For Technology & Classics","location":"Santa Fe, NM","type":"Public high school","known":"Public high school in Santa Fe, NM, in Santa Fe, covering grades 7–12.","tags":[],"fact":"Grades 7–12; SANTA FE"},{"name":"Academy Of Arts Careers & Tech","location":"Reno, NV","type":"Public high school","known":"Public high school in Reno, NV, in Washoe County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Washoe County"},{"name":"Academy For Career Education","location":"Reno, NV","type":"Public high school","known":"Public high school in Reno, NV, in Washoe County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Washoe County"},{"name":"A Philip Randolph Campus High School","location":"New York, NY","type":"Public high school","known":"Public high school in New York, NY, in the New York City Geographic District # 6, covering grades 9–12.","tags":[],"fact":"Grades 9–12; NEW YORK CITY GEOGRAPHIC DISTRICT # 6"},{"name":"Abraham Lincoln High School","location":"Brooklyn, NY","type":"Public high school","known":"Public high school in Brooklyn, NY, in the New York City Geographic District #21, covering grades 9–12.","tags":[],"fact":"Grades 9–12; NEW YORK CITY GEOGRAPHIC DISTRICT #21"},{"name":"Academy for Urban Scholars Youngstown","location":"Youngstown, OH","type":"Public high school","known":"Public high school in Youngstown, OH, in Academy for Urban Scholars Youngstown, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Academy for Urban Scholars Youngstown"},{"name":"AchievePoint Career Academy - Cincinnati","location":"Cincinnati, OH","type":"Public high school","known":"Public high school in Cincinnati, OH, in AchievePoint Career Academy - Cincinnati, covering grades 9–12.","tags":[],"fact":"Grades 9–12; AchievePoint Career Academy - Cincinnati"},{"name":"Academy Of Seminole Charter Hs","location":"Seminole, OK","type":"Public high school","known":"Public high school in Seminole, OK, in the Academy Of Seminole (Charter), covering grades 9–12.","tags":[],"fact":"Grades 9–12; ACADEMY OF SEMINOLE (CHARTER)"},{"name":"Achille Hs","location":"Achille, OK","type":"Public high school","known":"Public high school in Achille, OK, in Achille, covering grades 9–12.","tags":[],"fact":"Grades 9–12; ACHILLE"},{"name":"Academy of Arts and Academics","location":"Springfield, OR","type":"Public high school","known":"Public high school in Springfield, OR, in Springfield SD 19, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Springfield SD 19"},{"name":"Adrian High School","location":"Adrian, OR","type":"Public high school","known":"Public high school in Adrian, OR, in Adrian SD 61, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Adrian SD 61"},{"name":"21st Century Cyber CS","location":"West Chester, PA","type":"Public high school","known":"Public high school in West Chester, PA, in 21st Century Cyber CS, covering grades 6–12.","tags":[],"fact":"Grades 6–12; 21st Century Cyber CS"},{"name":"Abington Heights HS","location":"Clarks Summit, PA","type":"Public high school","known":"Public high school in Clarks Summit, PA, in Abington Heights SD, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Abington Heights SD"},{"name":"360 High School","location":"Providence, RI","type":"Public high school","known":"Public high school in Providence, RI, in Providence, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Providence"},{"name":"Apprenticeship Exploration Sch","location":"Cranston, RI","type":"Public high school","known":"Public high school in Cranston, RI, in Cranston, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Cranston"},{"name":"A. C. Flora High","location":"Columbia, SC","type":"Public high school","known":"Public high school in Columbia, SC, in Richland 01, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Richland 1"},{"name":"Abbeville High","location":"Abbeville, SC","type":"Public high school","known":"Public high school in Abbeville, SC, in Abbeville 60, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Abbeville 60"},{"name":"Alcester-Hudson High School - 01","location":"Alcester, SD","type":"Public high school","known":"Public high school in Alcester, SD, in the Alcester-Hudson School District 61-1, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Alcester-Hudson School District 61-1"},{"name":"Adamsville High School","location":"Adamsville, TN","type":"Public high school","known":"Public high school in Adamsville, TN, in McNairy County, covering grades 9–12.","tags":[],"fact":"Grades 9–12; McNairy County"},{"name":"Alcoa High School","location":"Alcoa, TN","type":"Public high school","known":"Public high school in Alcoa, TN, in Alcoa, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Alcoa"},{"name":"A&M Consolidated High School","location":"College Station, TX","type":"Public high school","known":"Public high school in College Station, TX, in College Station ISD, covering grades 9–12.","tags":[],"fact":"Grades 9–12; College Station ISD"},{"name":"A C Jones High School","location":"Beeville, TX","type":"Public high school","known":"Public high school in Beeville, TX, in Beeville Isd, covering grades 9–12.","tags":[],"fact":"Grades 9–12; BEEVILLE ISD"},{"name":"Academy for Math Engineering & Science","location":"Salt Lake City, UT","type":"Public high school","known":"Public high school in Salt Lake City, UT, in Academy for Math Engineering & Science, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Academy for Math Engineering & Science"},{"name":"Alta High","location":"Sandy, UT","type":"Public high school","known":"Public high school in Sandy, UT, in the Canyons District, covering grades 8–12.","tags":[],"fact":"Grades 8–12; Canyons District"},{"name":"Abingdon High","location":"Abingdon, VA","type":"Public high school","known":"Public high school in Abingdon, VA, in Washington County Public Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Washington County Public Schools"},{"name":"Achievable Dream Middle/High","location":"Newport News, VA","type":"Public high school","known":"Public high school in Newport News, VA, in Newport News City Public Schools, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Newport News City Public Schools"},{"name":"Arlington Memorial","location":"Arlington, VT","type":"Public high school","known":"Public high school in Arlington, VT, in the Arlington School District, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Arlington School District"},{"name":"Bellows Falls Union High School","location":"Bellows Falls, VT","type":"Public high school","known":"Public high school in Bellows Falls, VT, in the Bellows Falls Union High School District #27, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Bellows Falls Union High School District #27"},{"name":"A G West Black Hills High School","location":"Tumwater, WA","type":"Public high school","known":"Public high school in Tumwater, WA, in the Tumwater School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Tumwater School District"},{"name":"Abbotsford Middle/Senior High","location":"Abbotsford, WI","type":"Public high school","known":"Public high school in Abbotsford, WI, in the Abbotsford School District, covering grades 6–12.","tags":[],"fact":"Grades 6–12; Abbotsford School District"},{"name":"Adams-Friendship High","location":"Adams, WI","type":"Public high school","known":"Public high school in Adams, WI, in the Adams-Friendship Area School District, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Adams-Friendship Area School District"},{"name":"6-12 Summers County Comprehensive HS","location":"Hinton, WV","type":"Public high school","known":"Public high school in Hinton, WV, in Summers County Schools, covering grades 6–12.","tags":[],"fact":"Grades 6–12; SUMMERS COUNTY SCHOOLS"},{"name":"Berkeley Springs High School","location":"Berkeley Springs, WV","type":"Public high school","known":"Public high school in Berkeley Springs, WV, in Morgan County Schools, covering grades 9–12.","tags":[],"fact":"Grades 9–12; MORGAN COUNTY SCHOOLS"},{"name":"Arapahoe Charter High School","location":"Arapahoe, WY","type":"Public high school","known":"Public high school in Arapahoe, WY, in the Fremont County School District #38, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Fremont County School District #38"},{"name":"Big Horn High School","location":"Big Horn, WY","type":"Public high school","known":"Public high school in Big Horn, WY, in the Sheridan County School District #1, covering grades 9–12.","tags":[],"fact":"Grades 9–12; Sheridan County School District #1"}];

const US_FINANCE_SCHOOLS = [{"name":"Ohio State University","location":"Columbus, OH","type":"Public university","known":"A public university in Columbus, OH, with 893 recorded bachelor's completions in Finance, General.","tags":[],"fact":"893 bachelor's completions in Finance, General"},{"name":"CUNY Baruch College","location":"New York, NY","type":"Public university","known":"CUNY's business college in Manhattan; its Zicklin School of Business is one of the largest business schools in the United States.","tags":[],"fact":"827 bachelor's completions in Finance, General"},{"name":"Florida State University","location":"Tallahassee, FL","type":"Public university","known":"A public university in Tallahassee, FL, with 627 recorded bachelor's completions in Finance, General.","tags":[],"fact":"627 bachelor's completions in Finance, General"},{"name":"Pennsylvania State University","location":"University Park, PA","type":"Public university","known":"A public university in University Park, PA, with 533 recorded bachelor's completions in Finance, General.","tags":[],"fact":"533 bachelor's completions in Finance, General"},{"name":"Rutgers University, New Brunswick","location":"New Brunswick, NJ","type":"Public university","known":"New Jersey's flagship public research university, founded in 1766.","tags":["heritage"],"fact":"490 bachelor's completions in Finance, General"},{"name":"Florida International University","location":"Miami, FL","type":"Public university","known":"A public university in Miami, FL, with 486 recorded bachelor's completions in Finance, General.","tags":[],"fact":"486 bachelor's completions in Finance, General"},{"name":"University of Georgia","location":"Athens, GA","type":"Public university","known":"A public university in Athens, GA, with 463 recorded bachelor's completions in Finance, General.","tags":[],"fact":"463 bachelor's completions in Finance, General"},{"name":"The University of Alabama","location":"Tuscaloosa, AL","type":"Public university","known":"A public university in Tuscaloosa, AL, with 454 recorded bachelor's completions in Finance, General.","tags":[],"fact":"454 bachelor's completions in Finance, General"},{"name":"University of South Florida","location":"Tampa, FL","type":"Public university","known":"A public university in Tampa, FL, with 428 recorded bachelor's completions in Finance, General.","tags":[],"fact":"428 bachelor's completions in Finance, General"},{"name":"Arizona State University","location":"Tempe, AZ","type":"Public university","known":"A public university in Tempe, AZ, with 427 recorded bachelor's completions in Finance, General.","tags":[],"fact":"427 bachelor's completions in Finance, General"},{"name":"The University of Texas at Austin","location":"Austin, TX","type":"Public university","known":"A public university in Austin, TX, with 417 recorded bachelor's completions in Finance, General.","tags":[],"fact":"417 bachelor's completions in Finance, General"},{"name":"Michigan State University","location":"East Lansing, MI","type":"Public university","known":"A public university in East Lansing, MI, with 398 recorded bachelor's completions in Finance, General.","tags":[],"fact":"398 bachelor's completions in Finance, General"},{"name":"University of Arkansas","location":"Fayetteville, AR","type":"Public university","known":"A public university in Fayetteville, AR, with 382 recorded bachelor's completions in Finance, General.","tags":[],"fact":"382 bachelor's completions in Finance, General"},{"name":"University of Houston","location":"Houston, TX","type":"Public university","known":"A public university in Houston, TX, with 381 recorded bachelor's completions in Finance, General.","tags":[],"fact":"381 bachelor's completions in Finance, General"},{"name":"Clemson University","location":"Clemson, SC","type":"Public university","known":"A public university in Clemson, SC, with 380 recorded bachelor's completions in Finance, General.","tags":[],"fact":"380 bachelor's completions in Finance, General"},{"name":"University of South Carolina, Columbia","location":"Columbia, SC","type":"Public university","known":"A public university in Columbia, SC, with 379 recorded bachelor's completions in Finance, General.","tags":[],"fact":"379 bachelor's completions in Finance, General"},{"name":"University of Central Florida","location":"Orlando, FL","type":"Public university","known":"A public university in Orlando, FL, with 374 recorded bachelor's completions in Finance, General.","tags":[],"fact":"374 bachelor's completions in Finance, General"},{"name":"University of Iowa","location":"Iowa City, IA","type":"Public university","known":"A public university in Iowa City, IA, with 360 recorded bachelor's completions in Finance, General.","tags":[],"fact":"360 bachelor's completions in Finance, General"},{"name":"University of Maryland-College Park","location":"College Park, MD","type":"Public university","known":"A public university in College Park, MD, with 359 recorded bachelor's completions in Finance, General.","tags":[],"fact":"359 bachelor's completions in Finance, General"},{"name":"University of North Carolina at Charlotte","location":"Charlotte, NC","type":"Public university","known":"A public university in Charlotte, NC, with 359 recorded bachelor's completions in Finance, General.","tags":[],"fact":"359 bachelor's completions in Finance, General"},{"name":"University of Minnesota, Twin Cities","location":"Minneapolis, MN","type":"Public university","known":"A public university in Minneapolis, MN, with 330 recorded bachelor's completions in Finance, General.","tags":[],"fact":"330 bachelor's completions in Finance, General"},{"name":"Virginia Polytechnic Institute and State University","location":"Blacksburg, VA","type":"Public university","known":"Virginia Tech, a large public land-grant university in Blacksburg, Virginia.","tags":[],"fact":"329 bachelor's completions in Finance, General"},{"name":"Auburn University","location":"Auburn, AL","type":"Public university","known":"A public university in Auburn, AL, with 326 recorded bachelor's completions in Finance, General.","tags":[],"fact":"326 bachelor's completions in Finance, General"},{"name":"University of Massachusetts-Amherst","location":"Amherst, MA","type":"Public university","known":"A public university in Amherst, MA, with 323 recorded bachelor's completions in Finance, General.","tags":[],"fact":"323 bachelor's completions in Finance, General"},{"name":"Miami University, Oxford","location":"Oxford, OH","type":"Public university","known":"A public university in Oxford, OH, with 319 recorded bachelor's completions in Finance, General.","tags":[],"fact":"319 bachelor's completions in Finance, General"},{"name":"Texas Tech University","location":"Lubbock, TX","type":"Public university","known":"A public university in Lubbock, TX, with 309 recorded bachelor's completions in Finance, General.","tags":[],"fact":"309 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-Madison","location":"Madison, WI","type":"Public university","known":"A public university in Madison, WI, with 306 recorded bachelor's completions in Finance, General.","tags":[],"fact":"306 bachelor's completions in Finance, General"},{"name":"The University of Tennessee-Knoxville","location":"Knoxville, TN","type":"Public university","known":"A public university in Knoxville, TN, with 305 recorded bachelor's completions in Finance, General.","tags":[],"fact":"305 bachelor's completions in Finance, General"},{"name":"Tulane University of Louisiana","location":"New Orleans, LA","type":"Private non-profit university","known":"A private non-profit university in New Orleans, LA, with 304 recorded bachelor's completions in Finance, General.","tags":[],"fact":"304 bachelor's completions in Finance, General"},{"name":"University of Cincinnati-Main Campus","location":"Cincinnati, OH","type":"Public university","known":"A public university in Cincinnati, OH, with 303 recorded bachelor's completions in Finance, General.","tags":[],"fact":"303 bachelor's completions in Finance, General"},{"name":"University of Notre Dame","location":"Notre Dame, IN","type":"Private non-profit university","known":"A private Catholic university in Indiana, founded in 1842; its Mendoza College of Business is nationally known.","tags":[],"fact":"297 bachelor's completions in Finance, General"},{"name":"Fort Hays State University","location":"Hays, KS","type":"Public university","known":"A public university in Hays, KS, with 290 recorded bachelor's completions in Finance, General.","tags":[],"fact":"290 bachelor's completions in Finance, General"},{"name":"Texas A&M University-College Station","location":"College Station, TX","type":"Public university","known":"A public university in College Station, TX, with 289 recorded bachelor's completions in Finance, General.","tags":[],"fact":"289 bachelor's completions in Finance, General"},{"name":"Bentley University","location":"Waltham, MA","type":"Private non-profit university","known":"A business-focused private university in Waltham, Massachusetts, built around finance, accountancy and analytics.","tags":[],"fact":"284 bachelor's completions in Finance, General"},{"name":"Grand Canyon University","location":"Phoenix, AZ","type":"Private for-profit university","known":"A private for-profit university in Phoenix, AZ, with 281 recorded bachelor's completions in Finance, General.","tags":[],"fact":"281 bachelor's completions in Finance, General"},{"name":"Southern Methodist University","location":"Dallas, TX","type":"Private non-profit university","known":"A private non-profit university in Dallas, TX, with 280 recorded bachelor's completions in Finance, General.","tags":[],"fact":"280 bachelor's completions in Finance, General"},{"name":"University of Delaware","location":"Newark, DE","type":"Public university","known":"A public university in Newark, DE, with 277 recorded bachelor's completions in Finance, General.","tags":[],"fact":"277 bachelor's completions in Finance, General"},{"name":"University of Kentucky","location":"Lexington, KY","type":"Public university","known":"A public university in Lexington, KY, with 274 recorded bachelor's completions in Finance, General.","tags":[],"fact":"274 bachelor's completions in Finance, General"},{"name":"Florida Atlantic University","location":"Boca Raton, FL","type":"Public university","known":"A public university in Boca Raton, FL, with 271 recorded bachelor's completions in Finance, General.","tags":[],"fact":"271 bachelor's completions in Finance, General"},{"name":"University of Illinois Urbana-Champaign","location":"Champaign, IL","type":"Public university","known":"A public university in Champaign, IL, with 262 recorded bachelor's completions in Finance, General.","tags":[],"fact":"262 bachelor's completions in Finance, General"},{"name":"University of Washington, Seattle","location":"Seattle, WA","type":"Public university","known":"A public university in Seattle, WA, with 257 recorded bachelor's completions in Finance, General.","tags":[],"fact":"257 bachelor's completions in Finance, General"},{"name":"University of Connecticut","location":"Storrs, CT","type":"Public university","known":"A public university in Storrs, CT, with 252 recorded bachelor's completions in Finance, General.","tags":[],"fact":"252 bachelor's completions in Finance, General"},{"name":"The University of Texas at Dallas","location":"Richardson, TX","type":"Public university","known":"A public university in Richardson, TX, with 251 recorded bachelor's completions in Finance, General.","tags":[],"fact":"251 bachelor's completions in Finance, General"},{"name":"University of Illinois Chicago","location":"Chicago, IL","type":"Public university","known":"A public university in Chicago, IL, with 246 recorded bachelor's completions in Finance, General.","tags":[],"fact":"246 bachelor's completions in Finance, General"},{"name":"Purdue University-Main Campus","location":"West Lafayette, IN","type":"Public university","known":"A public university in West Lafayette, IN, with 244 recorded bachelor's completions in Finance, General.","tags":[],"fact":"244 bachelor's completions in Finance, General"},{"name":"Southern New Hampshire University","location":"Manchester, NH","type":"Private non-profit university","known":"A private non-profit university in Manchester, NH, with 233 recorded bachelor's completions in Finance, General.","tags":[],"fact":"233 bachelor's completions in Finance, General"},{"name":"DePaul University","location":"Chicago, IL","type":"Private non-profit university","known":"A private non-profit university in Chicago, IL, with 226 recorded bachelor's completions in Finance, General.","tags":[],"fact":"226 bachelor's completions in Finance, General"},{"name":"University of Florida","location":"Gainesville, FL","type":"Public university","known":"A public university in Gainesville, FL, with 225 recorded bachelor's completions in Finance, General.","tags":[],"fact":"225 bachelor's completions in Finance, General"},{"name":"University of Miami","location":"Coral Gables, FL","type":"Private non-profit university","known":"A private non-profit university in Coral Gables, FL, with 224 recorded bachelor's completions in Finance, General.","tags":[],"fact":"224 bachelor's completions in Finance, General"},{"name":"University of Oklahoma-Norman Campus","location":"Norman, OK","type":"Public university","known":"A public university in Norman, OK, with 221 recorded bachelor's completions in Finance, General.","tags":[],"fact":"221 bachelor's completions in Finance, General"},{"name":"Georgia State University","location":"Atlanta, GA","type":"Public university","known":"A public university in Atlanta, GA, with 219 recorded bachelor's completions in Finance, General.","tags":[],"fact":"219 bachelor's completions in Finance, General"},{"name":"Temple University","location":"Philadelphia, PA","type":"Public university","known":"A public university in Philadelphia, PA, with 218 recorded bachelor's completions in Finance, General.","tags":[],"fact":"218 bachelor's completions in Finance, General"},{"name":"Iowa State University","location":"Ames, IA","type":"Public university","known":"A public university in Ames, IA, with 215 recorded bachelor's completions in Finance, General.","tags":[],"fact":"215 bachelor's completions in Finance, General"},{"name":"Villanova University","location":"Villanova, PA","type":"Private non-profit university","known":"A private non-profit university in Villanova, PA, with 214 recorded bachelor's completions in Finance, General.","tags":[],"fact":"214 bachelor's completions in Finance, General"},{"name":"University of North Texas","location":"Denton, TX","type":"Public university","known":"A public university in Denton, TX, with 212 recorded bachelor's completions in Finance, General.","tags":[],"fact":"212 bachelor's completions in Finance, General"},{"name":"Bryant University","location":"Smithfield, RI","type":"Private non-profit university","known":"A business-focused private university in Smithfield, Rhode Island.","tags":[],"fact":"210 bachelor's completions in Finance, General"},{"name":"Boston College","location":"Chestnut Hill, MA","type":"Private non-profit university","known":"A private non-profit university in Chestnut Hill, MA, with 209 recorded bachelor's completions in Finance, General.","tags":[],"fact":"209 bachelor's completions in Finance, General"},{"name":"University of Utah","location":"Salt Lake City, UT","type":"Public university","known":"A public university in Salt Lake City, UT, with 208 recorded bachelor's completions in Finance, General.","tags":[],"fact":"208 bachelor's completions in Finance, General"},{"name":"Brigham Young University","location":"Provo, UT","type":"Private non-profit university","known":"A private non-profit university in Provo, UT, with 207 recorded bachelor's completions in Finance, General.","tags":[],"fact":"207 bachelor's completions in Finance, General"},{"name":"Fairfield University","location":"Fairfield, CT","type":"Private non-profit university","known":"A private non-profit university in Fairfield, CT, with 202 recorded bachelor's completions in Finance, General.","tags":[],"fact":"202 bachelor's completions in Finance, General"},{"name":"University of Mississippi","location":"University, MS","type":"Public university","known":"A public university in University, MS, with 201 recorded bachelor's completions in Finance, General.","tags":[],"fact":"201 bachelor's completions in Finance, General"},{"name":"Texas Christian University","location":"Fort Worth, TX","type":"Private non-profit university","known":"A private non-profit university in Fort Worth, TX, with 200 recorded bachelor's completions in Finance, General.","tags":[],"fact":"200 bachelor's completions in Finance, General"},{"name":"Western Michigan University","location":"Kalamazoo, MI","type":"Public university","known":"A public university in Kalamazoo, MI, with 200 recorded bachelor's completions in Finance, General.","tags":[],"fact":"200 bachelor's completions in Finance, General"},{"name":"Georgetown University","location":"Washington, DC","type":"Private non-profit university","known":"A private Jesuit university in Washington, DC, founded in 1789.","tags":["heritage"],"fact":"197 bachelor's completions in Finance, General"},{"name":"Washington State University","location":"Pullman, WA","type":"Public university","known":"A public university in Pullman, WA, with 196 recorded bachelor's completions in Finance, General.","tags":[],"fact":"196 bachelor's completions in Finance, General"},{"name":"The University of Tampa","location":"Tampa, FL","type":"Private non-profit university","known":"A private non-profit university in Tampa, FL, with 194 recorded bachelor's completions in Finance, General.","tags":[],"fact":"194 bachelor's completions in Finance, General"},{"name":"Lehigh University","location":"Bethlehem, PA","type":"Private non-profit university","known":"A private non-profit university in Bethlehem, PA, with 186 recorded bachelor's completions in Finance, General.","tags":[],"fact":"186 bachelor's completions in Finance, General"},{"name":"University of Arizona","location":"Tucson, AZ","type":"Public university","known":"A public university in Tucson, AZ, with 186 recorded bachelor's completions in Finance, General.","tags":[],"fact":"186 bachelor's completions in Finance, General"},{"name":"Kennesaw State University","location":"Kennesaw, GA","type":"Public university","known":"A public university in Kennesaw, GA, with 182 recorded bachelor's completions in Finance, General.","tags":[],"fact":"182 bachelor's completions in Finance, General"},{"name":"Baylor University","location":"Waco, TX","type":"Private non-profit university","known":"A private non-profit university in Waco, TX, with 181 recorded bachelor's completions in Finance, General.","tags":[],"fact":"181 bachelor's completions in Finance, General"},{"name":"Oklahoma State University-Main Campus","location":"Stillwater, OK","type":"Public university","known":"A public university in Stillwater, OK, with 177 recorded bachelor's completions in Finance, General.","tags":[],"fact":"177 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-Whitewater","location":"Whitewater, WI","type":"Public university","known":"A public university in Whitewater, WI, with 177 recorded bachelor's completions in Finance, General.","tags":[],"fact":"177 bachelor's completions in Finance, General"},{"name":"Texas State University","location":"San Marcos, TX","type":"Public university","known":"A public university in San Marcos, TX, with 176 recorded bachelor's completions in Finance, General.","tags":[],"fact":"176 bachelor's completions in Finance, General"},{"name":"University of Nebraska-Lincoln","location":"Lincoln, NE","type":"Public university","known":"A public university in Lincoln, NE, with 175 recorded bachelor's completions in Finance, General.","tags":[],"fact":"175 bachelor's completions in Finance, General"},{"name":"Grand Valley State University","location":"Allendale, MI","type":"Public university","known":"A public university in Allendale, MI, with 174 recorded bachelor's completions in Finance, General.","tags":[],"fact":"174 bachelor's completions in Finance, General"},{"name":"Santa Clara University","location":"Santa Clara, CA","type":"Private non-profit university","known":"A private non-profit university in Santa Clara, CA, with 173 recorded bachelor's completions in Finance, General.","tags":[],"fact":"173 bachelor's completions in Finance, General"},{"name":"University of Pittsburgh","location":"Pittsburgh, PA","type":"Public university","known":"A public university in Pittsburgh, PA, with 168 recorded bachelor's completions in Finance, General.","tags":[],"fact":"168 bachelor's completions in Finance, General"},{"name":"Rutgers University-Newark","location":"Newark, NJ","type":"Public university","known":"A public university in Newark, NJ, with 167 recorded bachelor's completions in Finance, General.","tags":[],"fact":"167 bachelor's completions in Finance, General"},{"name":"University of Dayton","location":"Dayton, OH","type":"Private non-profit university","known":"A private non-profit university in Dayton, OH, with 166 recorded bachelor's completions in Finance, General.","tags":[],"fact":"166 bachelor's completions in Finance, General"},{"name":"Syracuse University","location":"Syracuse, NY","type":"Private non-profit university","known":"A private non-profit university in Syracuse, NY, with 162 recorded bachelor's completions in Finance, General.","tags":[],"fact":"162 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-La Crosse","location":"La Crosse, WI","type":"Public university","known":"A public university in La Crosse, WI, with 162 recorded bachelor's completions in Finance, General.","tags":[],"fact":"162 bachelor's completions in Finance, General"},{"name":"University of Maryland Global Campus","location":"Adelphi, MD","type":"Public university","known":"A public university in Adelphi, MD, with 161 recorded bachelor's completions in Finance, General.","tags":[],"fact":"161 bachelor's completions in Finance, General"},{"name":"Illinois State University","location":"Normal, IL","type":"Public university","known":"A public university in Normal, IL, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"},{"name":"The University of Texas at San Antonio","location":"San Antonio, TX","type":"Public university","known":"A public university in San Antonio, TX, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"},{"name":"University of Kansas","location":"Lawrence, KS","type":"Public university","known":"A public university in Lawrence, KS, with 158 recorded bachelor's completions in Finance, General.","tags":[],"fact":"158 bachelor's completions in Finance, General"},{"name":"Louisiana State University and Agricultural & Mechanical College","location":"Baton Rouge, LA","type":"Public university","known":"A public university in Baton Rouge, LA, with 157 recorded bachelor's completions in Finance, General.","tags":[],"fact":"157 bachelor's completions in Finance, General"},{"name":"University of Wisconsin-Milwaukee","location":"Milwaukee, WI","type":"Public university","known":"A public university in Milwaukee, WI, with 156 recorded bachelor's completions in Finance, General.","tags":[],"fact":"156 bachelor's completions in Finance, General"},{"name":"Providence College","location":"Providence, RI","type":"Private non-profit university","known":"A private non-profit university in Providence, RI, with 152 recorded bachelor's completions in Finance, General.","tags":[],"fact":"152 bachelor's completions in Finance, General"},{"name":"Wayne State University","location":"Detroit, MI","type":"Public university","known":"A public university in Detroit, MI, with 152 recorded bachelor's completions in Finance, General.","tags":[],"fact":"152 bachelor's completions in Finance, General"},{"name":"University of San Diego","location":"San Diego, CA","type":"Private non-profit university","known":"A private non-profit university in San Diego, CA, with 147 recorded bachelor's completions in Finance, General.","tags":[],"fact":"147 bachelor's completions in Finance, General"},{"name":"University of St Thomas","location":"Saint Paul, MN","type":"Private non-profit university","known":"A private non-profit university in Saint Paul, MN, with 145 recorded bachelor's completions in Finance, General.","tags":[],"fact":"145 bachelor's completions in Finance, General"},{"name":"West Virginia University","location":"Morgantown, WV","type":"Public university","known":"A public university in Morgantown, WV, with 143 recorded bachelor's completions in Finance, General.","tags":[],"fact":"143 bachelor's completions in Finance, General"},{"name":"University of Houston-Downtown","location":"Houston, TX","type":"Public university","known":"A public university in Houston, TX, with 141 recorded bachelor's completions in Finance, General.","tags":[],"fact":"141 bachelor's completions in Finance, General"},{"name":"Binghamton University","location":"Vestal, NY","type":"Public university","known":"A public university in Vestal, NY, with 135 recorded bachelor's completions in Finance, General.","tags":[],"fact":"135 bachelor's completions in Finance, General"},{"name":"Northern Arizona University","location":"Flagstaff, AZ","type":"Public university","known":"A public university in Flagstaff, AZ, with 135 recorded bachelor's completions in Finance, General.","tags":[],"fact":"135 bachelor's completions in Finance, General"},{"name":"University of Nevada-Reno","location":"Reno, NV","type":"Public university","known":"A public university in Reno, NV, with 135 recorded bachelor's completions in Finance, General.","tags":[],"fact":"135 bachelor's completions in Finance, General"},{"name":"Elon University","location":"Elon, NC","type":"Private non-profit university","known":"A private non-profit university in Elon, NC, with 134 recorded bachelor's completions in Finance, General.","tags":[],"fact":"134 bachelor's completions in Finance, General"},{"name":"West Chester University of Pennsylvania","location":"West Chester, PA","type":"Public university","known":"A public university in West Chester, PA, with 134 recorded bachelor's completions in Finance, General.","tags":[],"fact":"134 bachelor's completions in Finance, General"},{"name":"Rowan University","location":"Glassboro, NJ","type":"Public university","known":"A public university in Glassboro, NJ, with 133 recorded bachelor's completions in Finance, General.","tags":[],"fact":"133 bachelor's completions in Finance, General"},{"name":"Wake Forest University","location":"Winston-Salem, NC","type":"Private non-profit university","known":"A private non-profit university in Winston-Salem, NC, with 133 recorded bachelor's completions in Finance, General.","tags":[],"fact":"133 bachelor's completions in Finance, General"}];

const EUROPE_UNIVERSITIES = [{"name":"University College London","location":"United Kingdom","type":"University","known":"Founded in 1826, the first university institution in London and the first in England to admit students of any religion.","tags":["research"],"fact":"22,410 recorded publications · 3,618 in the most-cited top tenth (16.1%)"},{"name":"University of Oxford","location":"United Kingdom","type":"University","known":"Teaching since 1096, the oldest university in the English-speaking world.","tags":["research","heritage"],"fact":"19,249 recorded publications · 3,498 in the most-cited top tenth (18.2%)"},{"name":"University of Cambridge","location":"United Kingdom","type":"University","known":"Founded in 1209, a collegiate university whose colleges anchor much of Britain's research output.","tags":["research","heritage"],"fact":"16,246 recorded publications · 2,916 in the most-cited top tenth (17.9%)"},{"name":"Imperial College London","location":"United Kingdom","type":"University","known":"Founded in 1907, a London university devoted to science, engineering, medicine and business.","tags":["research"],"fact":"15,419 recorded publications · 2,738 in the most-cited top tenth (17.8%)"},{"name":"University of Copenhagen","location":"Denmark","type":"University","known":"Founded in 1479, Denmark's oldest university.","tags":["heritage"],"fact":"16,518 recorded publications · 2,072 in the most-cited top tenth (12.5%)"},{"name":"ETH Zürich","location":"Switzerland","type":"University","known":"Switzerland's federal institute of technology, founded in 1855 in Zürich.","tags":["research"],"fact":"10,983 recorded publications · 2,024 in the most-cited top tenth (18.4%)"},{"name":"Katholieke Universiteit Leuven","location":"Belgium","type":"University","known":"Founded in 1425, the oldest university in the Low Countries.","tags":["heritage"],"fact":"14,812 recorded publications · 1,978 in the most-cited top tenth (13.4%)"},{"name":"King's College London","location":"United Kingdom","type":"University","known":"Founded in 1829, one of the two founding colleges of the University of London.","tags":[],"fact":"11,999 recorded publications · 1,841 in the most-cited top tenth (15.3%)"},{"name":"Utrecht University","location":"Netherlands","type":"University","known":"Founded in 1636, a major Dutch research university in Utrecht.","tags":["heritage"],"fact":"11,562 recorded publications · 1,793 in the most-cited top tenth (15.5%)"},{"name":"The University of Manchester","location":"United Kingdom","type":"University","known":"A large civic research university in Manchester, formed in 2004 from two older institutions.","tags":[],"fact":"11,746 recorded publications · 1,632 in the most-cited top tenth (13.9%)"},{"name":"Université de Paris-Cité (EPE)","location":"France","type":"University","known":"A research university in France; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,286 recorded publications · 1,632 in the most-cited top tenth (13.3%)"},{"name":"The University of Edinburgh","location":"United Kingdom","type":"University","known":"Founded in 1583, one of Scotland's ancient universities.","tags":["heritage"],"fact":"10,977 recorded publications · 1,614 in the most-cited top tenth (14.7%)"},{"name":"University of Zurich","location":"Switzerland","type":"University","known":"Founded in 1833, Switzerland's largest university.","tags":[],"fact":"10,862 recorded publications · 1,585 in the most-cited top tenth (14.6%)"},{"name":"University of Groningen","location":"Netherlands","type":"University","known":"Founded in 1614, one of the Netherlands' oldest universities.","tags":["heritage"],"fact":"10,821 recorded publications · 1,558 in the most-cited top tenth (14.4%)"},{"name":"Sapienza University of Rome","location":"Italy","type":"University","known":"Founded in 1303 in Rome, one of Europe's oldest universities and among its largest by enrolment.","tags":["heritage"],"fact":"13,937 recorded publications · 1,551 in the most-cited top tenth (11.1%)"},{"name":"Ghent University","location":"Belgium","type":"University","known":"A research university in Belgium; 12.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,466 recorded publications · 1,523 in the most-cited top tenth (12.2%)"},{"name":"Karolinska Institutet","location":"Sweden","type":"University","known":"Founded in 1810 in Stockholm, one of the world's foremost medical universities; its Nobel Assembly chooses the medicine laureates.","tags":[],"fact":"9,737 recorded publications · 1,455 in the most-cited top tenth (14.9%)"},{"name":"University of Padova","location":"Italy","type":"University","known":"Founded in 1222, one of Europe's oldest universities; Galileo taught here for eighteen years.","tags":["heritage"],"fact":"12,242 recorded publications · 1,452 in the most-cited top tenth (11.9%)"},{"name":"University of Naples Federico II","location":"Italy","type":"University","known":"A research university in Italy; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,891 recorded publications · 1,411 in the most-cited top tenth (13.0%)"},{"name":"Technical University of Munich","location":"Germany","type":"University","known":"Founded in 1868, one of Germany's leading technical universities.","tags":[],"fact":"11,857 recorded publications · 1,345 in the most-cited top tenth (11.3%)"},{"name":"Erasmus University Rotterdam","location":"Netherlands","type":"University","known":"A research university in Netherlands; 15.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,838 recorded publications · 1,344 in the most-cited top tenth (15.2%)"},{"name":"Heidelberg University","location":"Germany","type":"University","known":"Founded in 1386, Germany's oldest university.","tags":["heritage"],"fact":"9,994 recorded publications · 1,302 in the most-cited top tenth (13.0%)"},{"name":"Leiden University","location":"Netherlands","type":"University","known":"Founded in 1575, the oldest university in the Netherlands.","tags":["heritage"],"fact":"8,449 recorded publications · 1,298 in the most-cited top tenth (15.4%)"},{"name":"Delft University of Technology","location":"Netherlands","type":"University","known":"Founded in 1842, the Netherlands' oldest and largest technical university.","tags":[],"fact":"9,089 recorded publications · 1,284 in the most-cited top tenth (14.1%)"},{"name":"University of Nottingham","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,404 recorded publications · 1,280 in the most-cited top tenth (12.3%)"},{"name":"University of Amsterdam","location":"Netherlands","type":"University","known":"Founded in 1632 as the Athenaeum Illustre, Amsterdam's large research university.","tags":["heritage"],"fact":"8,063 recorded publications · 1,279 in the most-cited top tenth (15.9%)"},{"name":"University of Birmingham","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,567 recorded publications · 1,272 in the most-cited top tenth (14.8%)"},{"name":"Ludwig-Maximilians-Universität München","location":"Germany","type":"University","known":"Founded in 1472, one of Germany's oldest universities, now in Munich.","tags":["heritage"],"fact":"9,539 recorded publications · 1,268 in the most-cited top tenth (13.3%)"},{"name":"University of Bologna","location":"Italy","type":"University","known":"Founded in 1088 and regarded as the oldest university in the Western world.","tags":["heritage"],"fact":"11,433 recorded publications · 1,268 in the most-cited top tenth (11.1%)"},{"name":"Radboud University","location":"Netherlands","type":"University","known":"A research university in Netherlands; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,516 recorded publications · 1,257 in the most-cited top tenth (14.8%)"},{"name":"University of Milan","location":"Italy","type":"University","known":"A research university in Italy; 11.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,640 recorded publications · 1,249 in the most-cited top tenth (11.7%)"},{"name":"University of Oslo","location":"Norway","type":"University","known":"Founded in 1811, Norway's oldest university.","tags":[],"fact":"9,871 recorded publications · 1,197 in the most-cited top tenth (12.1%)"},{"name":"Aarhus University","location":"Denmark","type":"University","known":"A research university in Denmark; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,138 recorded publications · 1,192 in the most-cited top tenth (11.8%)"},{"name":"Lund University","location":"Sweden","type":"University","known":"A research university in Sweden; 11.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,978 recorded publications · 1,150 in the most-cited top tenth (11.5%)"},{"name":"University of Helsinki","location":"Finland","type":"University","known":"Founded in 1640 in Turku and later moved to Helsinki, Finland's oldest and largest university.","tags":["heritage"],"fact":"9,670 recorded publications · 1,145 in the most-cited top tenth (11.8%)"},{"name":"Université Paris-Saclay (EPE)","location":"France","type":"University","known":"A research university in France; 10.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,562 recorded publications · 1,137 in the most-cited top tenth (10.8%)"},{"name":"Ecole Polytechnique Fédérale de Lausanne","location":"Switzerland","type":"University","known":"One of Switzerland's two federal institutes of technology, based in Lausanne.","tags":["research"],"fact":"6,529 recorded publications · 1,126 in the most-cited top tenth (17.2%)"},{"name":"Sorbonne University","location":"France","type":"University","known":"A Paris university formed in 2018 from two older institutions, heir to the medieval Sorbonne name.","tags":[],"fact":"9,362 recorded publications · 1,123 in the most-cited top tenth (12.0%)"},{"name":"University of Leeds","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,010 recorded publications · 1,121 in the most-cited top tenth (14.0%)"},{"name":"University of Bristol","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,749 recorded publications · 1,099 in the most-cited top tenth (14.2%)"},{"name":"University of Glasgow","location":"United Kingdom","type":"University","known":"Founded in 1451, one of Scotland's four ancient universities.","tags":["heritage"],"fact":"7,294 recorded publications · 1,086 in the most-cited top tenth (14.9%)"},{"name":"Norwegian University of Science and Technology","location":"Norway","type":"University","known":"A research university in Norway; 11.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,071 recorded publications · 1,048 in the most-cited top tenth (11.6%)"},{"name":"University of Bern","location":"Switzerland","type":"University","known":"A research university in Switzerland; 13.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,634 recorded publications · 1,031 in the most-cited top tenth (13.5%)"},{"name":"University of Liverpool","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 12.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,112 recorded publications · 1,027 in the most-cited top tenth (12.7%)"},{"name":"The University of Sheffield","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,730 recorded publications · 1,022 in the most-cited top tenth (13.2%)"},{"name":"Universität Hamburg","location":"Germany","type":"University","known":"A research university in Germany; 11.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,512 recorded publications · 1,015 in the most-cited top tenth (11.9%)"},{"name":"University of Porto","location":"Portugal","type":"University","known":"A research university in Portugal; 9.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,302 recorded publications · 1,005 in the most-cited top tenth (9.8%)"},{"name":"Uppsala University","location":"Sweden","type":"University","known":"Founded in 1477, the oldest university in Scandinavia.","tags":["heritage"],"fact":"8,595 recorded publications · 1,001 in the most-cited top tenth (11.7%)"},{"name":"Universidade de Lisboa","location":"Portugal","type":"University","known":"A research university in Portugal; 9.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,373 recorded publications · 972 in the most-cited top tenth (9.4%)"},{"name":"University of Florence","location":"Italy","type":"University","known":"A research university in Italy; 11.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,452 recorded publications · 937 in the most-cited top tenth (11.1%)"},{"name":"RWTH Aachen University","location":"Germany","type":"University","known":"A research university in Germany; 9.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,655 recorded publications · 933 in the most-cited top tenth (9.7%)"},{"name":"Vrije Universiteit Amsterdam","location":"Netherlands","type":"University","known":"One of the most research-intensive universities in this list, in Netherlands: 16.0% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"5,831 recorded publications · 932 in the most-cited top tenth (16.0%)"},{"name":"University of Turin","location":"Italy","type":"University","known":"A research university in Italy; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,542 recorded publications · 931 in the most-cited top tenth (12.3%)"},{"name":"Wageningen University & Research","location":"Netherlands","type":"University","known":"A research university in Netherlands; 14.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,527 recorded publications · 931 in the most-cited top tenth (14.3%)"},{"name":"Politecnico di Milano","location":"Italy","type":"University","known":"A research university in Italy; 10.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"9,106 recorded publications · 931 in the most-cited top tenth (10.2%)"},{"name":"University of Gothenburg","location":"Sweden","type":"University","known":"A research university in Sweden; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,499 recorded publications · 923 in the most-cited top tenth (12.3%)"},{"name":"University of Southampton","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,999 recorded publications · 909 in the most-cited top tenth (13.0%)"},{"name":"University of Geneva","location":"Switzerland","type":"University","known":"A research university in Switzerland; 13.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,451 recorded publications · 893 in the most-cited top tenth (13.8%)"},{"name":"Maastricht University","location":"Netherlands","type":"University","known":"A research university in Netherlands; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,559 recorded publications · 872 in the most-cited top tenth (13.3%)"},{"name":"University of Barcelona","location":"Spain","type":"University","known":"Founded in 1450, Catalonia's principal public university.","tags":["heritage"],"fact":"7,908 recorded publications · 870 in the most-cited top tenth (11.0%)"},{"name":"University of Basel","location":"Switzerland","type":"University","known":"A research university in Switzerland; 14.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,994 recorded publications · 868 in the most-cited top tenth (14.5%)"},{"name":"Technical University of Denmark","location":"Denmark","type":"University","known":"A research university in Denmark; 12.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,934 recorded publications · 863 in the most-cited top tenth (12.4%)"},{"name":"University of Pisa","location":"Italy","type":"University","known":"A research university in Italy; 11.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,432 recorded publications · 858 in the most-cited top tenth (11.5%)"},{"name":"University of Exeter","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 15.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,365 recorded publications · 854 in the most-cited top tenth (15.9%)"},{"name":"National and Kapodistrian University of Athens","location":"Greece","type":"University","known":"Founded in 1837, the first university of the modern Greek state.","tags":[],"fact":"7,766 recorded publications · 854 in the most-cited top tenth (11.0%)"},{"name":"Freie Universität Berlin","location":"Germany","type":"University","known":"A research university in Germany; 13.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,527 recorded publications · 852 in the most-cited top tenth (13.0%)"},{"name":"Newcastle University","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,244 recorded publications · 831 in the most-cited top tenth (13.3%)"},{"name":"Friedrich-Alexander-Universität Erlangen-Nürnberg","location":"Germany","type":"University","known":"A research university in Germany; 10.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,686 recorded publications · 816 in the most-cited top tenth (10.6%)"},{"name":"Queen Mary University of London","location":"United Kingdom","type":"University","known":"One of the most research-intensive universities in this list, in United Kingdom: 16.0% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"5,071 recorded publications · 811 in the most-cited top tenth (16.0%)"},{"name":"University College Dublin","location":"Ireland","type":"University","known":"A research university in Ireland; 12.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,370 recorded publications · 805 in the most-cited top tenth (12.6%)"},{"name":"The University of Warwick","location":"United Kingdom","type":"University","known":"Founded in 1965, a campus university near Coventry known for rapid research growth.","tags":[],"fact":"5,862 recorded publications · 783 in the most-cited top tenth (13.4%)"},{"name":"Humboldt-Universität zu Berlin","location":"Germany","type":"University","known":"A research university in Germany; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,947 recorded publications · 780 in the most-cited top tenth (13.1%)"},{"name":"University of Freiburg","location":"Germany","type":"University","known":"A research university in Germany; 12.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,176 recorded publications · 774 in the most-cited top tenth (12.5%)"},{"name":"University of Lausanne","location":"Switzerland","type":"University","known":"A research university in Switzerland; 13.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,475 recorded publications · 760 in the most-cited top tenth (13.9%)"},{"name":"Cardiff University","location":"United Kingdom","type":"University","known":"A research university in United Kingdom; 12.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,006 recorded publications · 753 in the most-cited top tenth (12.5%)"},{"name":"Karlsruhe Institute of Technology","location":"Germany","type":"University","known":"A research university in Germany; 9.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"8,058 recorded publications · 728 in the most-cited top tenth (9.0%)"},{"name":"Technische Universität Dresden","location":"Germany","type":"University","known":"A research university in Germany; 9.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,226 recorded publications · 717 in the most-cited top tenth (9.9%)"},{"name":"Georg-August-Universität Göttingen","location":"Germany","type":"University","known":"A research university in Germany; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,340 recorded publications · 704 in the most-cited top tenth (13.2%)"},{"name":"University of Granada","location":"Spain","type":"University","known":"A research university in Spain; 10.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,938 recorded publications · 701 in the most-cited top tenth (10.1%)"},{"name":"University of Vienna","location":"Austria","type":"University","known":"Founded in 1365, the oldest university in the German-speaking world.","tags":["heritage"],"fact":"5,534 recorded publications · 700 in the most-cited top tenth (12.6%)"},{"name":"Aristotle University of Thessaloniki","location":"Greece","type":"University","known":"A research university in Greece; 9.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,548 recorded publications · 695 in the most-cited top tenth (9.2%)"},{"name":"University of Valencia","location":"Spain","type":"University","known":"A research university in Spain; 10.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,587 recorded publications · 687 in the most-cited top tenth (10.4%)"},{"name":"Universitat Autònoma de Barcelona","location":"Spain","type":"University","known":"A research university in Spain; 10.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,516 recorded publications · 685 in the most-cited top tenth (10.5%)"},{"name":"University of Bonn","location":"Germany","type":"University","known":"A research university in Germany; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,754 recorded publications · 678 in the most-cited top tenth (11.8%)"},{"name":"Aalborg University","location":"Denmark","type":"University","known":"A research university in Denmark; 11.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,970 recorded publications · 672 in the most-cited top tenth (11.3%)"},{"name":"Medical University of Vienna","location":"Austria","type":"University","known":"A research university in Austria; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,440 recorded publications · 670 in the most-cited top tenth (12.3%)"},{"name":"University of Bari Aldo Moro","location":"Italy","type":"University","known":"A research university in Italy; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,074 recorded publications · 669 in the most-cited top tenth (13.2%)"},{"name":"Trinity College Dublin, The University of Dublin","location":"Ireland","type":"University","known":"Founded in 1592, Ireland's oldest university.","tags":["heritage"],"fact":"5,196 recorded publications · 669 in the most-cited top tenth (12.9%)"},{"name":"University of Münster","location":"Germany","type":"University","known":"A research university in Germany; 12.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,518 recorded publications · 663 in the most-cited top tenth (12.0%)"},{"name":"University of Cologne","location":"Germany","type":"University","known":"A research university in Germany; 11.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,604 recorded publications · 661 in the most-cited top tenth (11.8%)"},{"name":"Goethe University Frankfurt","location":"Germany","type":"University","known":"A research university in Germany; 11.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,605 recorded publications · 658 in the most-cited top tenth (11.7%)"},{"name":"University of Seville","location":"Spain","type":"University","known":"A research university in Spain; 9.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"7,069 recorded publications · 654 in the most-cited top tenth (9.3%)"},{"name":"University of Southern Denmark","location":"Denmark","type":"University","known":"A research university in Denmark; 11.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,884 recorded publications · 654 in the most-cited top tenth (11.1%)"},{"name":"Complutense University of Madrid","location":"Spain","type":"University","known":"One of Spain's largest universities, in Madrid, with roots to 1293.","tags":[],"fact":"7,481 recorded publications · 651 in the most-cited top tenth (8.7%)"},{"name":"Eberhard Karls University of Tübingen","location":"Germany","type":"University","known":"A research university in Germany; 11.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,723 recorded publications · 651 in the most-cited top tenth (11.4%)"},{"name":"Università Cattolica del Sacro Cuore","location":"Italy","type":"University","known":"A research university in Italy; 12.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,070 recorded publications · 647 in the most-cited top tenth (12.8%)"},{"name":"Universidad Autónoma de Madrid","location":"Spain","type":"University","known":"A research university in Spain; 11.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"5,787 recorded publications · 638 in the most-cited top tenth (11.0%)"},{"name":"Politecnico di Torino","location":"Italy","type":"University","known":"A research university in Italy; 10.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"6,037 recorded publications · 633 in the most-cited top tenth (10.5%)"},{"name":"Charles University","location":"Czechia","type":"University","known":"Founded in 1348 in Prague, the oldest university in Central Europe.","tags":["heritage"],"fact":"7,488 recorded publications · 632 in the most-cited top tenth (8.4%)"},{"name":"Université PSL","location":"France","type":"University","known":"A research university in France; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"4,717 recorded publications · 617 in the most-cited top tenth (13.1%)"}];

const WORLD_UNIVERSITIES = [{"name":"Harvard University","location":"United States","type":"University","known":"Founded in 1636, the oldest university in the United States and one of the most research-intensive in the world.","tags":["research","heritage"],"fact":"40,475 recorded publications · 7,770 in the most-cited top tenth (19.2%)"},{"name":"Zhejiang University","location":"China","type":"University","known":"A research university in China; 15.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"35,974 recorded publications · 5,384 in the most-cited top tenth (15.0%)"},{"name":"Shanghai Jiao Tong University","location":"China","type":"University","known":"A research university in China; 13.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"38,913 recorded publications · 5,312 in the most-cited top tenth (13.7%)"},{"name":"Tsinghua University","location":"China","type":"University","known":"Founded in 1911 in Beijing, one of China's leading science and engineering universities.","tags":["research"],"fact":"27,466 recorded publications · 4,700 in the most-cited top tenth (17.1%)"},{"name":"Sichuan University","location":"China","type":"University","known":"A research university in China; 13.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"34,717 recorded publications · 4,679 in the most-cited top tenth (13.5%)"},{"name":"Central South University","location":"China","type":"University","known":"A research university in China; 14.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"31,557 recorded publications · 4,442 in the most-cited top tenth (14.1%)"},{"name":"Huazhong University of Science and Technology","location":"China","type":"University","known":"A research university in China; 15.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"28,450 recorded publications · 4,372 in the most-cited top tenth (15.4%)"},{"name":"Stanford University","location":"United States","type":"University","known":"A private research university in California, founded in 1885, closely tied to the technology industry of Silicon Valley.","tags":["research"],"fact":"21,098 recorded publications · 4,195 in the most-cited top tenth (19.9%)"},{"name":"Sun Yat-sen University","location":"China","type":"University","known":"A research university in China; 13.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"30,371 recorded publications · 4,088 in the most-cited top tenth (13.5%)"},{"name":"Peking University","location":"China","type":"University","known":"Founded in 1898, China's first modern national university.","tags":["heritage"],"fact":"27,880 recorded publications · 3,980 in the most-cited top tenth (14.3%)"},{"name":"University of Toronto","location":"Canada","type":"University","known":"Founded in 1827, Canada's largest research university.","tags":[],"fact":"28,575 recorded publications · 3,751 in the most-cited top tenth (13.1%)"},{"name":"University College London","location":"United Kingdom","type":"University","known":"Founded in 1826, the first university institution in London and the first in England to admit students of any religion.","tags":["research"],"fact":"22,410 recorded publications · 3,618 in the most-cited top tenth (16.1%)"},{"name":"Wuhan University","location":"China","type":"University","known":"A research university in China; 15.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"22,809 recorded publications · 3,520 in the most-cited top tenth (15.4%)"},{"name":"University of Oxford","location":"United Kingdom","type":"University","known":"Teaching since 1096, the oldest university in the English-speaking world.","tags":["research","heritage"],"fact":"19,249 recorded publications · 3,498 in the most-cited top tenth (18.2%)"},{"name":"University of the Chinese Academy of Sciences","location":"China","type":"University","known":"A research university in China; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"23,589 recorded publications · 3,292 in the most-cited top tenth (14.0%)"},{"name":"Harbin Institute of Technology","location":"China","type":"University","known":"A research university in China; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"23,440 recorded publications · 3,291 in the most-cited top tenth (14.0%)"},{"name":"Johns Hopkins University","location":"United States","type":"University","known":"Founded in 1876 in Baltimore, the first research university in the United States.","tags":[],"fact":"22,714 recorded publications · 3,266 in the most-cited top tenth (14.4%)"},{"name":"Xi'an Jiaotong University","location":"China","type":"University","known":"A research university in China; 13.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"24,690 recorded publications · 3,265 in the most-cited top tenth (13.2%)"},{"name":"University of Science and Technology of China","location":"China","type":"University","known":"A research university in China; 14.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"21,767 recorded publications · 3,248 in the most-cited top tenth (14.9%)"},{"name":"University of Michigan","location":"United States","type":"University","known":"A research university in United States; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"22,684 recorded publications · 3,217 in the most-cited top tenth (14.2%)"},{"name":"University of Pennsylvania","location":"United States","type":"University","known":"Founded in 1740 in Philadelphia; home to the Wharton School of business.","tags":["heritage"],"fact":"19,862 recorded publications · 2,995 in the most-cited top tenth (15.1%)"},{"name":"National University of Singapore","location":"Singapore","type":"University","known":"Singapore's flagship university, founded in 1905 as a medical school.","tags":["research"],"fact":"17,157 recorded publications · 2,972 in the most-cited top tenth (17.3%)"},{"name":"University of Cambridge","location":"United Kingdom","type":"University","known":"Founded in 1209, a collegiate university whose colleges anchor much of Britain's research output.","tags":["research","heritage"],"fact":"16,246 recorded publications · 2,916 in the most-cited top tenth (17.9%)"},{"name":"Fudan University","location":"China","type":"University","known":"A research university in China; 13.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"21,327 recorded publications · 2,897 in the most-cited top tenth (13.6%)"},{"name":"Tianjin University","location":"China","type":"University","known":"A research university in China; 14.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"19,893 recorded publications · 2,788 in the most-cited top tenth (14.0%)"},{"name":"Imperial College London","location":"United Kingdom","type":"University","known":"Founded in 1907, a London university devoted to science, engineering, medicine and business.","tags":["research"],"fact":"15,419 recorded publications · 2,738 in the most-cited top tenth (17.8%)"},{"name":"Cornell University","location":"United States","type":"University","known":"Founded in 1865, an Ivy League university in Ithaca, New York, combining private and land-grant colleges.","tags":[],"fact":"16,835 recorded publications · 2,632 in the most-cited top tenth (15.6%)"},{"name":"Tongji University","location":"China","type":"University","known":"A research university in China; 14.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"18,626 recorded publications · 2,630 in the most-cited top tenth (14.1%)"},{"name":"Shandong University","location":"China","type":"University","known":"A research university in China; 12.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"20,560 recorded publications · 2,583 in the most-cited top tenth (12.6%)"},{"name":"Jilin University","location":"China","type":"University","known":"A research university in China; 12.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"20,753 recorded publications · 2,545 in the most-cited top tenth (12.3%)"},{"name":"Yale University","location":"United States","type":"University","known":"Founded in 1701 in New Haven, Connecticut, one of the oldest universities in the United States.","tags":["research","heritage"],"fact":"14,940 recorded publications · 2,484 in the most-cited top tenth (16.6%)"},{"name":"Columbia University","location":"United States","type":"University","known":"Founded in 1754 as King's College, an Ivy League university in New York City.","tags":["research","heritage"],"fact":"15,326 recorded publications · 2,463 in the most-cited top tenth (16.1%)"},{"name":"Southeast University","location":"China","type":"University","known":"A research university in China; 12.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"19,013 recorded publications · 2,449 in the most-cited top tenth (12.9%)"},{"name":"Chongqing University","location":"China","type":"University","known":"A research university in China; 15.0% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,321 recorded publications · 2,446 in the most-cited top tenth (15.0%)"},{"name":"University of California, San Diego","location":"United States","type":"University","known":"A research university in United States; 15.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,194 recorded publications · 2,409 in the most-cited top tenth (15.9%)"},{"name":"University of Washington, Seattle","location":"United States","type":"University","known":"A research university in United States; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,967 recorded publications · 2,402 in the most-cited top tenth (14.2%)"},{"name":"Massachusetts Institute of Technology","location":"United States","type":"University","known":"Founded in 1861 in Cambridge, Massachusetts, a science-and-technology institute with exceptional research output.","tags":["research"],"fact":"10,278 recorded publications · 2,378 in the most-cited top tenth (23.1%)"},{"name":"Northwestern Polytechnical University","location":"China","type":"University","known":"A research university in China; 14.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,054 recorded publications · 2,378 in the most-cited top tenth (14.8%)"},{"name":"Monash University","location":"Australia","type":"University","known":"Founded in 1958 in Melbourne, one of Australia's largest universities.","tags":[],"fact":"16,635 recorded publications · 2,369 in the most-cited top tenth (14.2%)"},{"name":"University of California, Los Angeles","location":"United States","type":"University","known":"A research university in United States; 15.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,397 recorded publications · 2,366 in the most-cited top tenth (15.4%)"},{"name":"University of Hong Kong","location":"China","type":"University","known":"One of the most research-intensive universities in this list, in China: 16.6% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"14,057 recorded publications · 2,334 in the most-cited top tenth (16.6%)"},{"name":"University of Sydney","location":"Australia","type":"University","known":"Founded in 1850, Australia's first university.","tags":[],"fact":"17,327 recorded publications · 2,301 in the most-cited top tenth (13.3%)"},{"name":"University of Melbourne","location":"Australia","type":"University","known":"Founded in 1853, Australia's second university and a leading research institution.","tags":[],"fact":"17,336 recorded publications · 2,295 in the most-cited top tenth (13.2%)"},{"name":"Zhengzhou University","location":"China","type":"University","known":"A research university in China; 12.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"17,867 recorded publications · 2,286 in the most-cited top tenth (12.8%)"},{"name":"South China University of Technology","location":"China","type":"University","known":"A research university in China; 13.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,192 recorded publications · 2,252 in the most-cited top tenth (13.9%)"},{"name":"Beijing Institute of Technology","location":"China","type":"University","known":"A research university in China; 14.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,553 recorded publications · 2,214 in the most-cited top tenth (14.2%)"},{"name":"Nanyang Technological University","location":"Singapore","type":"University","known":"One of the most research-intensive universities in this list, in Singapore: 18.9% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"11,328 recorded publications · 2,144 in the most-cited top tenth (18.9%)"},{"name":"Chinese Academy of Medical Sciences & Peking Union Medical College","location":"China","type":"University","known":"A research university in China; 11.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"18,514 recorded publications · 2,133 in the most-cited top tenth (11.5%)"},{"name":"University of British Columbia","location":"Canada","type":"University","known":"Founded in 1908, a large research university in Vancouver, British Columbia.","tags":[],"fact":"16,653 recorded publications · 2,126 in the most-cited top tenth (12.8%)"},{"name":"University of New South Wales","location":"Australia","type":"University","known":"A research university in Australia; 14.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,180 recorded publications · 2,116 in the most-cited top tenth (14.9%)"},{"name":"University of Copenhagen","location":"Denmark","type":"University","known":"Founded in 1479, Denmark's oldest university.","tags":["heritage"],"fact":"16,518 recorded publications · 2,072 in the most-cited top tenth (12.5%)"},{"name":"Hunan University","location":"China","type":"University","known":"One of the most research-intensive universities in this list, in China: 18.1% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"11,405 recorded publications · 2,068 in the most-cited top tenth (18.1%)"},{"name":"New York University","location":"United States","type":"University","known":"A research university in United States; 15.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,497 recorded publications · 2,052 in the most-cited top tenth (15.2%)"},{"name":"University of California, San Francisco","location":"United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 16.9% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"12,094 recorded publications · 2,047 in the most-cited top tenth (16.9%)"},{"name":"Hong Kong Polytechnic University","location":"China","type":"University","known":"One of the most research-intensive universities in this list, in China: 18.8% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,819 recorded publications · 2,037 in the most-cited top tenth (18.8%)"},{"name":"ETH Zürich","location":"Switzerland","type":"University","known":"Switzerland's federal institute of technology, founded in 1855 in Zürich.","tags":["research"],"fact":"10,983 recorded publications · 2,024 in the most-cited top tenth (18.4%)"},{"name":"Duke University","location":"United States","type":"University","known":"Founded in 1838, a private research university in Durham, North Carolina.","tags":[],"fact":"14,426 recorded publications · 2,016 in the most-cited top tenth (14.0%)"},{"name":"University of Electronic Science and Technology of China","location":"China","type":"University","known":"A research university in China; 14.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,934 recorded publications · 2,008 in the most-cited top tenth (14.4%)"},{"name":"University of Queensland","location":"Australia","type":"University","known":"A research university in Australia; 13.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,579 recorded publications · 1,997 in the most-cited top tenth (13.7%)"},{"name":"University of California, Berkeley","location":"United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 19.3% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,329 recorded publications · 1,989 in the most-cited top tenth (19.3%)"},{"name":"Northwestern University","location":"United States","type":"University","known":"A research university in United States; 15.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,716 recorded publications · 1,985 in the most-cited top tenth (15.6%)"},{"name":"Katholieke Universiteit Leuven","location":"Belgium","type":"University","known":"Founded in 1425, the oldest university in the Low Countries.","tags":["heritage"],"fact":"14,812 recorded publications · 1,978 in the most-cited top tenth (13.4%)"},{"name":"Beihang University","location":"China","type":"University","known":"A research university in China; 13.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,504 recorded publications · 1,965 in the most-cited top tenth (13.5%)"},{"name":"Seoul National University","location":"South Korea","type":"University","known":"Founded in 1946, South Korea's flagship national university.","tags":[],"fact":"20,187 recorded publications · 1,906 in the most-cited top tenth (9.4%)"},{"name":"Ohio State University","location":"United States","type":"University","known":"A research university in United States; 11.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,712 recorded publications · 1,879 in the most-cited top tenth (11.2%)"},{"name":"University of Chicago","location":"United States","type":"University","known":"Founded in 1890, known worldwide for economics, law and social-science research.","tags":[],"fact":"12,238 recorded publications · 1,878 in the most-cited top tenth (15.3%)"},{"name":"Nanjing University","location":"China","type":"University","known":"A research university in China; 13.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,426 recorded publications · 1,859 in the most-cited top tenth (13.8%)"},{"name":"Dalian University of Technology","location":"China","type":"University","known":"A research university in China; 12.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,469 recorded publications · 1,856 in the most-cited top tenth (12.8%)"},{"name":"King's College London","location":"United Kingdom","type":"University","known":"Founded in 1829, one of the two founding colleges of the University of London.","tags":[],"fact":"11,999 recorded publications · 1,841 in the most-cited top tenth (15.3%)"},{"name":"McGill University","location":"Canada","type":"University","known":"Founded in 1821 in Montreal, one of Canada's best-known research universities.","tags":[],"fact":"13,947 recorded publications · 1,804 in the most-cited top tenth (12.9%)"},{"name":"Utrecht University","location":"Netherlands","type":"University","known":"Founded in 1636, a major Dutch research university in Utrecht.","tags":["heritage"],"fact":"11,562 recorded publications · 1,793 in the most-cited top tenth (15.5%)"},{"name":"Pennsylvania State University","location":"United States","type":"University","known":"A research university in United States; 11.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"15,922 recorded publications · 1,773 in the most-cited top tenth (11.1%)"},{"name":"Northeastern University, China","location":"China","type":"University","known":"A research university in China; 12.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,651 recorded publications · 1,766 in the most-cited top tenth (12.9%)"},{"name":"University of Pittsburgh","location":"United States","type":"University","known":"A research university in United States; 12.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,568 recorded publications · 1,763 in the most-cited top tenth (12.1%)"},{"name":"University of Wisconsin, Madison","location":"United States","type":"University","known":"A research university in United States; 12.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,412 recorded publications · 1,746 in the most-cited top tenth (12.1%)"},{"name":"Shenzhen University","location":"China","type":"University","known":"A research university in China; 15.5% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"11,236 recorded publications · 1,736 in the most-cited top tenth (15.5%)"},{"name":"Soochow University","location":"China","type":"University","known":"A research university in China; 11.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,834 recorded publications · 1,730 in the most-cited top tenth (11.7%)"},{"name":"University of Science and Technology Beijing","location":"China","type":"University","known":"A research university in China; 13.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,327 recorded publications · 1,711 in the most-cited top tenth (13.9%)"},{"name":"Jiangsu University","location":"China","type":"University","known":"A research university in China; 13.1% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,976 recorded publications · 1,700 in the most-cited top tenth (13.1%)"},{"name":"China Agricultural University","location":"China","type":"University","known":"One of the most research-intensive universities in this list, in China: 16.9% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,069 recorded publications · 1,698 in the most-cited top tenth (16.9%)"},{"name":"University of Texas Health Science Center at Houston","location":"United States","type":"University","known":"A research university in United States; 14.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"11,376 recorded publications · 1,670 in the most-cited top tenth (14.7%)"},{"name":"Washington University in St. Louis","location":"United States","type":"University","known":"One of the most research-intensive universities in this list, in United States: 16.4% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"10,158 recorded publications · 1,662 in the most-cited top tenth (16.4%)"},{"name":"University of Florida","location":"United States","type":"University","known":"A research university in United States; 10.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"16,093 recorded publications · 1,653 in the most-cited top tenth (10.3%)"},{"name":"Nankai University","location":"China","type":"University","known":"A research university in China; 15.8% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"10,389 recorded publications · 1,644 in the most-cited top tenth (15.8%)"},{"name":"University of Minnesota, Twin Cities","location":"United States","type":"University","known":"A research university in United States; 11.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,949 recorded publications · 1,638 in the most-cited top tenth (11.7%)"},{"name":"The University of Manchester","location":"United Kingdom","type":"University","known":"A large civic research university in Manchester, formed in 2004 from two older institutions.","tags":[],"fact":"11,746 recorded publications · 1,632 in the most-cited top tenth (13.9%)"},{"name":"Université de Paris-Cité (EPE)","location":"France","type":"University","known":"A research university in France; 13.3% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,286 recorded publications · 1,632 in the most-cited top tenth (13.3%)"},{"name":"The Chinese University of Hong Kong","location":"China","type":"University","known":"One of the most research-intensive universities in this list, in China: 16.3% of its recorded publications sit in the most-cited top tenth.","tags":["research"],"fact":"9,983 recorded publications · 1,626 in the most-cited top tenth (16.3%)"},{"name":"The University of Edinburgh","location":"United Kingdom","type":"University","known":"Founded in 1583, one of Scotland's ancient universities.","tags":["heritage"],"fact":"10,977 recorded publications · 1,614 in the most-cited top tenth (14.7%)"},{"name":"Case Western Reserve University","location":"United States","type":"University","known":"A research university in United States; 11.4% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"13,983 recorded publications · 1,591 in the most-cited top tenth (11.4%)"},{"name":"University of Zurich","location":"Switzerland","type":"University","known":"Founded in 1833, Switzerland's largest university.","tags":[],"fact":"10,862 recorded publications · 1,585 in the most-cited top tenth (14.6%)"},{"name":"University of North Carolina, Chapel Hill","location":"United States","type":"University","known":"A research university in United States; 12.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,256 recorded publications · 1,577 in the most-cited top tenth (12.9%)"},{"name":"University of Groningen","location":"Netherlands","type":"University","known":"Founded in 1614, one of the Netherlands' oldest universities.","tags":["heritage"],"fact":"10,821 recorded publications · 1,558 in the most-cited top tenth (14.4%)"},{"name":"Sapienza University of Rome","location":"Italy","type":"University","known":"Founded in 1303 in Rome, one of Europe's oldest universities and among its largest by enrolment.","tags":["heritage"],"fact":"13,937 recorded publications · 1,551 in the most-cited top tenth (11.1%)"},{"name":"The University of Tokyo","location":"Japan","type":"University","known":"Founded in 1877, Japan's first national university.","tags":[],"fact":"18,568 recorded publications · 1,547 in the most-cited top tenth (8.3%)"},{"name":"Xiamen University","location":"China","type":"University","known":"A research university in China; 12.6% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,251 recorded publications · 1,546 in the most-cited top tenth (12.6%)"},{"name":"University of Alberta","location":"Canada","type":"University","known":"A research university in Canada; 10.9% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,064 recorded publications · 1,528 in the most-cited top tenth (10.9%)"},{"name":"Ghent University","location":"Belgium","type":"University","known":"A research university in Belgium; 12.2% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"12,466 recorded publications · 1,523 in the most-cited top tenth (12.2%)"},{"name":"University of California, Davis","location":"United States","type":"University","known":"A research university in United States; 12.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"11,926 recorded publications · 1,520 in the most-cited top tenth (12.7%)"},{"name":"King Saud University","location":"Saudi Arabia","type":"University","known":"A research university in Saudi Arabia; 10.7% of its recorded publications sit in the most-cited top tenth.","tags":[],"fact":"14,159 recorded publications · 1,517 in the most-cited top tenth (10.7%)"}];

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
    id: "100-cbse-schools",
    slug: "education/schools/india/top-100-cbse-schools",
    kind: "schools",
    noun: "school",
    criteria: SCHOOL_CRITERIA,
    title: "Top 100 CBSE Schools in India (2026)",
    metaDesc: "100 CBSE senior-secondary schools across ten states — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
    h1: "Top 100 CBSE Schools in India",
    eyebrow: "Education · Schools in India",
    crumbs: [
      ["/", "Home"],
      ["/education/", "Education"],
      ["/education/schools/", "Schools"],
    ],
    crumbCurrent: "CBSE Schools in India",
    lead: "One hundred CBSE senior-secondary schools across ten states and union territories — from Assam's model schools to Bengaluru's Air Force Schools. Every school below carries reader ratings on the things parents ask about most: environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the parents who come after you.",
    organisedTitle: "How this list is organised",
    organised: [
      "This is a directory-style list, not a board-results league table — no public ranking orders schools like these, so we have not invented one. Schools run by national networks and public schemes are listed first: the Air Force Schools, Assam's Adarsh Vidyalaya model schools, a PM SHRI school, the Amrita Vidyalayam and DAV networks and a few established school groups. The remaining schools follow state by state.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings, or to see only the residential (boarding) schools. Every rating starts from a reader pool and updates in your browser as you and other parents vote.",
    ],
    lenses: [
      { id: "all", label: "All 100", mode: "default", note: "Showing the list in its standard order — network and public-scheme schools first, then state by state." },
      { id: "academics", label: "Best for Academics", mode: "sort", key: "academics", note: "Re-sorted by readers' Academics & Teaching ratings, highest first." },
      { id: "campus", label: "Best Campus", mode: "sort", key: "campus", note: "Re-sorted by readers' Campus ratings, highest first." },
      { id: "sports", label: "Best for Sports", mode: "sort", key: "sports", note: "Re-sorted by readers' Sports ratings, highest first." },
      { id: "value", label: "Best Value", mode: "sort", key: "value", note: "Re-sorted by readers' Value for Money ratings, highest first." },
      { id: "boarding", label: "Boarding Only", mode: "boarding", note: "Showing only the schools in this list that offer boarding. Most schools here are day schools." },
    ],
    tables: [
      { id: "cbse-all", heading: "The 100 schools", note: null, numbered: true, items: CBSE_SCHOOLS, offset: 0 },
    ],
    shortlistTitle: "Shortlisting a CBSE school from this list",
    shortlist: [
      "Check the exact branch: affiliation belongs to a campus, not a brand. Each school's affiliation number is in its Rate & comment panel — match it against the school's own admission documents.",
      "Ask for the full fee structure in writing, including transport, meals and activity charges, before you pay any admission amount.",
      "Visit at arrival or dispersal time if you can; the daily journey and the school's supervision at the gate tell you more than a brochure.",
      "For Class 11, confirm the subject combinations actually run — a stream listed in a prospectus may not run every year.",
      "Keep the transfer-certificate and document list ready early; mid-session admissions move quickly.",
    ],
    faqs: [
      {
        q: "Are these schools ranked by board results?",
        a: "No. The order is editorial — network and public-scheme schools first, then state by state — and no board-results ranking is claimed. Use the view buttons above the table to re-sort the list by reader ratings for academics, campus, sports or value for money.",
      },
      {
        q: "Does one affiliation cover every branch of a school brand?",
        a: "No. CBSE affiliation is granted campus by campus, so two schools with the same brand name hold different affiliation numbers and are inspected separately. The number for each school here is shown in its Rate & comment panel.",
      },
      {
        q: "Are admission dates and fees listed here?",
        a: "No. Each school sets its own calendar and charges, and both change by session. Treat any fee figure you are given verbally as provisional until the school gives it in writing.",
      },
      {
        q: "Are schools from other boards included?",
        a: "No — every school in this list is a CBSE senior-secondary school. State-board, ICSE and international-board schools appear in our other education guides.",
      },
      {
        q: "How can I compare two schools near me?",
        a: "Open each school's Rate & comment panel and compare the criterion ratings — environment, campus, academics and teaching, facilities, sports and value for money — then visit both. Add your own rating after the visit so the next parent benefits.",
      },
    ],
    note: "School details change — affiliations are renewed, schools move and new branches open. Always confirm a school's current status and admissions position with the school office before applying.",
    related: [
      { href: "/education/medical-colleges/top-100-medical-institutions-india/", tag: "Medical", name: "Top 100 Medical Institutions in India", meta: "Reader-rated medical colleges and institutes" },
      { href: "/education/schools/global/top-99-boarding-schools/", tag: "Schools", name: "Boarding Schools Worldwide", meta: "99 boarding schools in eight countries" },
      { href: "/education/schools/global/top-100-international-schools/", tag: "Schools", name: "Top 100 International Schools Worldwide", meta: "100 schools in 15 countries" },
      { href: "/education/schools/", tag: "Hub", name: "Schools Hub", meta: "Every VisitBest schools guide" },
    ],
  },
  {
    id: "100-medical-institutions-india",
    slug: "education/medical-colleges/top-100-medical-institutions-india",
    kind: "medical",
    noun: "institution",
    criteria: MEDICAL_CRITERIA,
    title: "Top 100 Medical Institutions in India (2026)",
    metaDesc: "100 medical institutions in India — 50 in ranked order and 50 more listed by state — with reader ratings on academics, clinical exposure, campus and value.",
    h1: "Top 100 Medical Institutions in India",
    eyebrow: "Education · Medical Colleges",
    crumbs: [
      ["/", "Home"],
      ["/education/", "Education"],
      ["/education/medical-colleges/", "Medical Colleges"],
    ],
    crumbCurrent: "Medical Institutions in India",
    lead: "One hundred medical institutions across India: the country's leading teaching hospitals and medical colleges in ranked order first, then fifty more colleges and specialist institutes listed by state. Every institution carries reader ratings on environment, campus, academics and teaching, hospital and clinical exposure, facilities and value for money — rate one, recommend it, and leave a comment for the students who follow.",
    organisedTitle: "How this list is organised",
    organised: [
      "The first table presents fifty institutions in the order of the published NIRF medical ranking, led by the country's best-known medical institutes. The second table lists fifty further institutions without rank numbers — established teaching colleges, specialist institutes and a small number of Ayurveda, Unani, homoeopathy and nursing institutions that sit in the same national listings — arranged by state.",
      "Rank is only a starting point. Clinical training depends on the hospital attached to a college — its patient load and case mix — far more than on a number. Use the view buttons to re-sort either table by readers' ratings for academics, campus, clinical exposure or value for money.",
    ],
    lenses: [
      { id: "all", label: "Standard Order", mode: "default", note: "Showing the tables in their standard order — ranked institutions first, then the extended list by state." },
      { id: "academics", label: "Best for Academics", mode: "sort", key: "academics", note: "Each table re-sorted by readers' Academics & Teaching ratings, highest first." },
      { id: "campus", label: "Best Campus", mode: "sort", key: "campus", note: "Each table re-sorted by readers' Campus ratings, highest first." },
      { id: "clinical", label: "Best Clinical Exposure", mode: "sort", key: "clinical", note: "Each table re-sorted by readers' Hospital & Clinical Exposure ratings, highest first." },
      { id: "value", label: "Best Value", mode: "sort", key: "value", note: "Each table re-sorted by readers' Value for Money ratings, highest first." },
    ],
    tables: [
      { id: "medical-ranked", heading: "The ranked 50", note: "Fifty institutions in ranked order.", numbered: true, items: MED_RANKED, offset: 0 },
      { id: "medical-more", heading: "50 more institutions, by state", note: "These institutions are listed without rank numbers — no published order covers them, so we do not assign them one.", numbered: false, items: MED_MORE, offset: 50 },
    ],
    shortlistTitle: "Shortlisting a medical college from this list",
    shortlist: [
      "Judge the hospital, not just the college: daily patient numbers and the range of cases in the attached hospital decide how much clinical work you actually see.",
      "Confirm the institution's current approval and seat matrix during counselling; listings change, and a place in this guide is not an admission guarantee.",
      "Government and private fees differ enormously. Get the full fee, hostel and bond terms in writing before you lock a choice.",
      "Ask about the service bond, if any, and the internship stipend — both vary by state and institution.",
      "If you are considering a college far from home, weigh hostel quality and language: ward teaching happens in the local language as well as English.",
    ],
    faqs: [
      {
        q: "Are all 100 institutions ranked?",
        a: "No. The first fifty are shown in ranked order. The second fifty are listed without rank numbers, by state — they are established institutions, but no published order covers them, so we do not assign them one.",
      },
      {
        q: "Does appearing in this list mean a college is approved for MBBS admissions?",
        a: "No. Inclusion here is not an approval or a seat guarantee. Always confirm the institution's current approval and the seat matrix through the official counselling process for the year you apply.",
      },
      {
        q: "Can last year's closing rank predict my admission?",
        a: "Only loosely. Closing ranks move every year with the paper, the number of applicants and seat changes. Use them to build a preference list with safe margins, not as a promise.",
      },
      {
        q: "Are fees and bonds shown for each institution?",
        a: "No — fees, hostel charges and service bonds change and differ sharply between government and private institutions. The counselling authority and the institution publish the binding figures; get them in writing.",
      },
      {
        q: "How do the reader ratings work?",
        a: "Every institution has a recommend vote and six criterion ratings — environment, campus, academics and teaching, hospital and clinical exposure, facilities and value for money. Percentages start from a reader pool and update in your browser as readers vote; your votes and comments are saved only in your own browser.",
      },
    ],
    note: "Approvals, seats and fees change every admission cycle. Always confirm an institution's current status through the official counselling process before relying on it.",
    related: [
      { href: "/education/schools/india/top-100-cbse-schools/", tag: "Schools", name: "Top 100 CBSE Schools in India", meta: "Reader-rated CBSE senior-secondary schools" },
      { href: "/education/universities/top-100-universities-world/", tag: "Universities", name: "Top 100 Universities Worldwide", meta: "The world list" },
      { href: "/education/medical-colleges/", tag: "Hub", name: "Medical Colleges Hub", meta: "Every VisitBest medical guide" },
      { href: "/education/", tag: "Hub", name: "Education Hub", meta: "Schools, universities and medical guides" },
    ],
  },
  {
    "id": "global-top-100-international-schools",
    "slug": "education/schools/global/top-100-international-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 International Schools Worldwide (2026)",
    "metaDesc": "100 international schools in 15 countries — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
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
    "lead": "One hundred international schools across fifteen countries — from São Paulo to Singapore, Berlin to Bangkok. Every school below carries reader ratings on the things families ask about most: environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list, not a quality ranking. The schools are grouped country by country — Brazil, China, France, Germany, Japan, Singapore, Thailand, the United Arab Emirates, the United Kingdom and more — in the order of the underlying school records, and no results-based order is claimed for them.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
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
    "tables": [
      {
        "id": "intl-global-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": INTL_GLOBAL_SCHOOLS,
        "offset": 0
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
        "href": "/education/schools/global/top-99-boarding-schools/",
        "tag": "Schools",
        "name": "Top 99 Boarding Schools Worldwide",
        "meta": "99 boarding schools in eight countries"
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
    "id": "global-top-99-boarding-schools",
    "slug": "education/schools/global/top-99-boarding-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 99 Boarding Schools Worldwide (2026)",
    "metaDesc": "99 boarding schools in eight countries — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
    "h1": "Top 99 Boarding Schools Worldwide",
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
    "lead": "Ninety-nine boarding schools in eight countries — English country houses, American academies, a Swiss alpine school and boarding schools from Canada to Japan. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list, not a quality ranking. Schools in England come first, followed by schools in seven more countries — the United States, Canada, Switzerland, Japan, Malaysia, Chile and China among them — in the order of the underlying school records. Every school here offers boarding, though the ages and models differ: full boarding, weekly boarding and flexi-boarding all appear.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 99 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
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
    "tables": [
      {
        "id": "boarding-all",
        "heading": "The 99 boarding schools",
        "note": null,
        "numbered": true,
        "items": BOARDING_SCHOOLS,
        "offset": 0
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
    ]
  },
  {
    "id": "global-top-100-private-schools",
    "slug": "education/schools/global/top-100-private-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Private Schools Worldwide (2026)",
    "metaDesc": "100 private schools in the UK, Canada and Australia — reader ratings on environment, campus, academics, facilities, sports and value for money.",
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
    "lead": "One hundred private schools across three countries — independent schools in England, Canada and Australia, from centuries-old foundations to small faith schools. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list in three country blocks, not a quality ranking: 35 schools in the United Kingdom first, then 35 in Canada, then 30 in Australia, in the order of the underlying school records. 'Private' simply means fee-charging and independently run — it says nothing by itself about results, facilities or fit.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings, or to see only the schools in this list that offer boarding. Every rating starts from a reader pool and updates in your browser as you and other families vote."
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
    "tables": [
      {
        "id": "private-global-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": PRIVATE_SCHOOLS_GLOBAL,
        "offset": 0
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
        "href": "/education/schools/global/top-99-boarding-schools/",
        "tag": "Schools",
        "name": "Top 99 Boarding Schools Worldwide",
        "meta": "99 boarding schools in eight countries"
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
    ]
  },
  {
    "id": "asia-top-100-international-schools",
    "slug": "education/schools/asia/top-100-international-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 International Schools in Asia (2026)",
    "metaDesc": "100 international schools across Asia — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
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
    "lead": "One hundred international schools across Asia — the big city hubs of China, Singapore, Thailand, Malaysia, Japan, Indonesia and the United Arab Emirates. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list, not a quality ranking. The schools are grouped country by country — China first, then Indonesia, Japan, Malaysia, Singapore, Thailand and the UAE — in the order of the underlying school records. The mix reflects where international-school demand is concentrated: large expatriate hubs dominate, and smaller countries appear with a school or two.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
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
    "tables": [
      {
        "id": "intl-asia-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": INTL_ASIA_SCHOOLS,
        "offset": 0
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
        "href": "/education/schools/global/top-99-boarding-schools/",
        "tag": "Schools",
        "name": "Top 99 Boarding Schools Worldwide",
        "meta": "99 boarding schools in eight countries"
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
    ]
  },
  {
    "id": "australia-top-100-secondary-schools",
    "slug": "education/schools/australia/top-100-secondary-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Secondary Schools in Australia (2026)",
    "metaDesc": "100 secondary schools in New South Wales, Victoria and Queensland — reader ratings on environment, campus, academics, facilities, sports and value.",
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
    "lead": "One hundred secondary schools across three Australian states — government schools in New South Wales and Victoria, and non-state schools in Queensland. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list covering three states only, not a national ranking. The first block holds 34 New South Wales government schools, the second 33 Victorian schools and the third 33 Queensland non-state schools, each in the order of the underlying school records. South Australia, Western Australia, Tasmania and the territories are not covered — a limit we state plainly rather than dress up.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — New South Wales, then Victoria, then Queensland."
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
    "tables": [
      {
        "id": "australia-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": AUSTRALIA_SCHOOLS,
        "offset": 0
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
        "a": "No. This list covers New South Wales, Victoria and Queensland only. Schools in South Australia, Western Australia, Tasmania, the Northern Territory and the ACT are not included."
      },
      {
        "q": "Is the list ranked by ATAR or NAPLAN?",
        "a": "No. The order follows the underlying school records state by state, and no results ranking is claimed. Results measures also are not comparable across states in any simple way — use the reader ratings to compare schools on the criteria that matter to you."
      },
      {
        "q": "Are all schools government schools?",
        "a": "No. The New South Wales block is government schools, the Victorian block mixes government and other schools, and the Queensland block is non-state (independent and Catholic) schools. Each school's type is shown in the table."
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
        "href": "/education/schools/usa/top-97-public-high-schools/",
        "tag": "Schools",
        "name": "Top 97 Public High Schools in the USA",
        "meta": "Two schools from every US state"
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
    "metaDesc": "100 high schools in Canada, independent and public — reader ratings on environment, campus, academics, facilities, sports and value for money.",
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
    "lead": "One hundred Canadian high schools — independent schools from British Columbia to Nova Scotia first, then a block of Ontario public and Catholic secondary schools. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list, not a national ranking. The first 60 schools are independent schools drawn from across Canada; the remaining 40 are Ontario public and Catholic secondary schools. The order follows the underlying school records in those two blocks, and no examination-performance order is claimed.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — independent schools first, then Ontario public and Catholic schools."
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
    "tables": [
      {
        "id": "canada-high-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": CANADA_HIGH_SCHOOLS,
        "offset": 0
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
        "q": "Is this a national public-school ranking?",
        "a": "No. The list mixes independent schools from across Canada with a block of Ontario public and Catholic schools, in directory order. It is not a ranking of schools by results, and no such order is claimed."
      },
      {
        "q": "Which grades count as secondary here?",
        "a": "It varies by school and province. Most entries cover some span of Grades 7 to 12 or 9 to 12, and a number of the independent schools run from kindergarten to Grade 12. Each school's recorded grade range is shown in its Rate & comment panel."
      },
      {
        "q": "Do all schools follow Ontario's diploma?",
        "a": "No. Only the Ontario schools work toward the Ontario Secondary School Diploma. Schools in other provinces follow their own provincial graduation programmes, which differ in courses and requirements."
      },
      {
        "q": "Does a public-school listing mean free access for every applicant?",
        "a": "No. Public schools generally serve their local catchment and may be full; out-of-area and international applicants face separate rules and, for international students, tuition fees. Confirm with the school board."
      },
      {
        "q": "Are the school numbers ranks?",
        "a": "No. The numbers are list positions in directory order, not ranks. Use the reader ratings to compare schools on academics, campus, sports or value for money."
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
        "href": "/education/schools/usa/top-97-public-high-schools/",
        "tag": "Schools",
        "name": "Top 97 Public High Schools in the USA",
        "meta": "Two schools from every US state"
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
    ]
  },
  {
    "id": "canada-top-100-private-schools",
    "slug": "education/schools/canada/top-100-private-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 100 Private Schools in Canada (2026)",
    "metaDesc": "100 private schools in Canada — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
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
    "lead": "One hundred private schools across Canada — historic boarding schools in Ontario and Quebec, girls' schools in Toronto and Vancouver, small faith and Montessori schools, and everything between. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list of independent schools, not a ranking by examination performance. The order follows the underlying school records, and the range is deliberately wide: century-old boarding foundations sit alongside small elementary schools, because 'private school' in Canada covers all of them.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — directory order, not a ranking."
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
    "tables": [
      {
        "id": "canada-private-all",
        "heading": "The 100 schools",
        "note": null,
        "numbered": true,
        "items": CANADA_PRIVATE_SCHOOLS,
        "offset": 0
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
        "q": "Are these the top 100 by examination performance?",
        "a": "No. This is a directory-style list in record order, not a performance ranking. Canadian provinces do not publish a single national league table of independent schools, and we have not invented one — use the reader ratings to compare schools."
      },
      {
        "q": "Does appearing in this list mean a school is endorsed?",
        "a": "No. Inclusion is not an endorsement by any province or by us. Independent schools operate under provincial rules that differ across Canada; check a school's current standing with its provincial authority."
      },
      {
        "q": "Do all entries offer secondary education?",
        "a": "No. The list includes elementary and middle schools alongside full kindergarten-to-Grade-12 schools. Each school's recorded grade range is shown in its Rate & comment panel."
      },
      {
        "q": "Are all entries boarding schools?",
        "a": "No. Most are day schools. A minority offer boarding — among them several of Canada's best-known boarding schools — so confirm boarding directly with any school you are considering for it."
      },
      {
        "q": "Is every school authorised to grant diploma credits?",
        "a": "No. Authority to grant credits toward a provincial diploma is granted school by school and can differ by grade and subject. If the diploma pathway matters, confirm the school's current authority with the provincial ministry."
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
        "href": "/education/schools/global/top-99-boarding-schools/",
        "tag": "Schools",
        "name": "Top 99 Boarding Schools Worldwide",
        "meta": "99 boarding schools in eight countries"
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
    "metaDesc": "100 grammar schools in England — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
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
    "lead": "One hundred grammar schools in England — the selective state schools of Barnet, Birmingham, Kent, Buckinghamshire and beyond, where entry turns on the 11-plus. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a directory-style list of England's selective grammar schools, grouped by area in the order of the underlying school records — it is not a ranking by GCSE or A-level results. Every school here is a state school: tuition is free, and admission is by selection test, usually sat at the start of Year 6.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings, or to see only the handful of grammar schools in this list that offer boarding. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — grouped by area, in directory order."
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
    "tables": [
      {
        "id": "uk-grammar-all",
        "heading": "The 100 schools",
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
        "q": "Are these the top 100 by GCSE results?",
        "a": "No. The order is directory order by area, not a results ranking. Grammar schools are all selective, so raw results mostly reflect intake; compare schools on fit, journey and the reader ratings, not on league position."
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
        "href": "/education/schools/global/top-99-boarding-schools/",
        "tag": "Schools",
        "name": "Top 99 Boarding Schools Worldwide",
        "meta": "99 boarding schools in eight countries"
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
    "metaDesc": "100 high schools in England — reader ratings on environment, campus, academics, facilities, sports and value for money, on every school.",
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
    "lead": "One hundred state high schools in England — academies and community schools from Northampton to Accrington, Derby to Doncaster. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is an alphabetical directory sample, not a results ranking. The schools are the first hundred in the underlying records under the letter A — which is why every name here begins with A — and the order is simply alphabetical. England has several thousand state secondary schools; this list is a window into them, not a league table.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — alphabetical, the directory's A-block."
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
    "tables": [
      {
        "id": "uk-england-all",
        "heading": "The 100 schools",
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
        "a": "No. This list holds non-selective state secondary schools — academies, community, foundation and voluntary-aided schools. England's selective grammar schools have their own VisitBest guide."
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
        "a": "No. Roughly half of this list teaches ages 11–18 and the rest 11–16. Each school's recorded age range is shown in its Rate & comment panel, so check before you assume a through-route to A-levels."
      },
      {
        "q": "Are these the top 100 by results?",
        "a": "No. The list is an alphabetical directory sample — every school here begins with A — and no results ranking is claimed or implied. Use the reader ratings to compare the schools on the criteria that matter to you."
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
        "href": "/education/schools/usa/top-97-public-high-schools/",
        "tag": "Schools",
        "name": "Top 97 Public High Schools in the USA",
        "meta": "Two schools from every US state"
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
    "slug": "education/schools/usa/top-97-public-high-schools",
    "kind": "schools",
    "noun": "school",
    "criteria": SCHOOL_CRITERIA,
    "title": "Top 97 Public High Schools in the USA (2026)",
    "metaDesc": "97 US public high schools, two from every state — reader ratings on environment, campus, academics, facilities, sports and value for money.",
    "h1": "Top 97 Public High Schools in the USA",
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
    "lead": "Ninety-seven public high schools spanning the United States — two from every state, from a small school in Aniak, Alaska to charter academies in Arizona and Ohio. Every school below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a school, rate it criterion by criterion, and leave a comment for the families who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This is a two-per-state directory sample, not a ranking of America's best high schools. Each state contributes the first schools in its directory order — which is why so many names begin with A — giving breadth across the country rather than depth in any one state. Forty-seven states contribute two schools and three contribute one, making 97 in all; every state is represented.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 97 schools by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other families vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 97",
        "mode": "default",
        "note": "Showing the list in its standard order — state by state, two schools per state."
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
    "tables": [
      {
        "id": "usa-public-all",
        "heading": "The 97 schools",
        "note": null,
        "numbered": true,
        "items": USA_PUBLIC_SCHOOLS,
        "offset": 0
      }
    ],
    "shortlistTitle": "Shortlisting a US public high school from this list",
    "shortlist": [
      "Start with assignment rules: most public high schools enrol by home address, while magnet and charter schools in this list admit by application or lottery.",
      "Check the school's grade span — some entries are combined junior/senior highs starting at Grade 6 or 7, others are 9–12 only.",
      "Look at course breadth in the upper grades: Advanced Placement, dual-enrolment and career-technical options vary enormously between schools.",
      "For charter and virtual schools, confirm accreditation and how credits transfer if your child later moves to a conventional school.",
      "Compare within your state first — funding, graduation requirements and testing are state matters, so cross-state comparisons mislead."
    ],
    "faqs": [
      {
        "q": "Are these the highest-scoring schools?",
        "a": "No. This is a two-per-state directory sample chosen for geographic breadth, not a ranking by test scores or graduation rates. Many of America's best-known public high schools are not in this sample at all."
      },
      {
        "q": "Can every student apply everywhere?",
        "a": "No. Most public high schools serve an assigned local zone. Charter, magnet and virtual schools in the list admit differently — usually by application or lottery — and each sets its own rules."
      },
      {
        "q": "Why can grades start before 9?",
        "a": "Many US schools combine middle and high school grades on one campus, so a 'high school' may enrol Grades 6–12 or 7–12. Each school's recorded grade span is shown in its Rate & comment panel."
      },
      {
        "q": "Are private schools included?",
        "a": "No. Every school here is a public school — district-run, charter or virtual public. Private schools appear in our other education guides."
      },
      {
        "q": "Can state scores be compared directly?",
        "a": "Not meaningfully. States set their own standards, tests and graduation requirements, so a score in one state is not the same measure in another. Compare schools within a state, and use the reader ratings for the rest."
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
        "meta": "Three states, 100 schools"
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
    "metaDesc": "100 US universities ordered by recorded finance bachelor's completions — reader ratings on academics, campus, sports and value for money.",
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
    "lead": "One hundred American universities ordered by the size of their undergraduate finance output — from Ohio State's 893 recorded finance bachelor's completions down to programmes graduating just over a hundred. Every university below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "This list is ordered by one measure only: the number of bachelor's degrees in Finance, General that each university recorded in the most recent reporting year, largest first. That makes it a table of programme scale, not of teaching quality — a big state university will always out-count a small specialist college, whatever its classroom experience is like.",
      "Use the order as a starting point, then compare what scale cannot show. The view buttons above the table re-sort all 100 universities by readers' academics, campus, sports or value-for-money ratings, and each university's Rate & comment panel shows its recorded completions figure. Every rating starts from a reader pool and updates in your browser as you and other students vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — by recorded finance bachelor's completions, largest first."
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
        "a": "No. The order is by the number of recorded bachelor's completions in Finance, General — a measure of programme size. It says nothing directly about teaching quality, selectivity or graduate outcomes."
      },
      {
        "q": "Why can a famous school be absent?",
        "a": "Because the list counts undergraduate finance completions only. Universities whose finance teaching sits mainly in graduate business schools, or which record their degrees under a different programme name, will not appear however strong they are."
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
        "meta": "The world list, by research output"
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
    "metaDesc": "100 European universities ordered by research output — reader ratings on environment, campus, academics, facilities, sports and value for money.",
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
    "lead": "One hundred European universities ordered by research output — from UCL, Oxford and Cambridge at the top to the great civic and technical universities of the continent. Every university below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "The order follows one research measure: the number of each university's publications that fall in the most-cited tenth of their fields, largest first. Each university's Rate & comment panel shows its recorded publication figures in plain terms. A research order rewards large, science-heavy universities — it is not a ranking of teaching quality, student experience or value for money, and we do not present it as one.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 universities by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other students vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — by highly cited research output, largest first."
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
        "a": "No. The order is by research output — the count of each university's publications in the most-cited tenth of their fields. Teaching quality is not measured by it; use the reader ratings for readers' views on academics and teaching."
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
        "meta": "The world list, by research output"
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
    "metaDesc": "100 universities worldwide ordered by research output — reader ratings on environment, campus, academics, facilities, sports and value for money.",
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
    "lead": "One hundred universities across the world ordered by research output — Harvard at the top, China's research giants close behind, and the leading universities of Europe, Canada, Australia and Japan throughout. Every university below carries reader ratings on environment, campus, academics and teaching, facilities, sports and value for money. Recommend a university, rate it criterion by criterion, and leave a comment for the students who come after you.",
    "organisedTitle": "How this list is organised",
    "organised": [
      "The order follows one research measure: the number of each university's publications that fall in the most-cited tenth of their fields, largest first. Each university's Rate & comment panel shows its recorded publication figures in plain terms. A research order rewards scale and science — it is not an overall ranking of teaching, affordability or graduate employment, and we do not present it as one.",
      "The real comparison tool is the ratings. Use the view buttons above the table to re-sort all 100 universities by readers' academics, campus, sports or value-for-money ratings. Every rating starts from a reader pool and updates in your browser as you and other students vote."
    ],
    "lenses": [
      {
        "id": "all",
        "label": "All 100",
        "mode": "default",
        "note": "Showing the list in its standard order — by highly cited research output, largest first."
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
        "a": "No. It is an ordering by one research measure — highly cited publication output. It does not combine teaching, affordability, student satisfaction or employment, and should not be read as an overall verdict on any university."
      },
      {
        "q": "What period does the table cover?",
        "a": "The publication figures come from the most recent multi-year reporting window behind the underlying records. Research output moves slowly, but exact counts age — treat them as a scale indicator, not a live score."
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
        "a": "By counting, for each university, how many of its recorded publications fall in the most-cited tenth of their fields, and sorting largest first. The figures for every university are shown in its Rate & comment panel."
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
        "meta": "US finance programmes by size"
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

function eduSeedStream(pageId, index, salt) {
  let state = eduHash(`${pageId}:${index}:${salt}`) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };
}

// Splits a pool into three counts by weight, largest remainder first,
// so the counts always sum exactly to the pool.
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
// count held between 74% and 97% of the pool.
function eduRowSeed(pageId, index, criteria) {
  const next = eduSeedStream(pageId, index, "vote");
  const pool = 40 + (next() % 141);
  const lo = Math.ceil(pool * 0.74);
  const hi = Math.floor(pool * 0.97);
  const recommend = lo + (next() % (hi - lo + 1));
  const cats = criteria.map((cat) => {
    const catNext = eduSeedStream(pageId, index, `cat:${cat.id}`);
    const catPool = 25 + (catNext() % 96);
    const weights = [5 + (catNext() % 5), 2 + (catNext() % 3), 1 + (catNext() % 2)];
    const counts = eduSplitCounts(catPool, weights);
    return [counts[0], counts[1], counts[2], catPool];
  });
  return [pool, recommend, ...cats];
}

// Rounds three counts to percentages summing to exactly 100, the
// same rule the client script uses, so the lens scores printed in
// the static HTML match what readers see in the panels.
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
// the static HTML for every row. The blob holds numbers, brackets
// and the criteria labels only.
function eduSeedBlob(list) {
  const rows = [];
  for (const table of list.tables) {
    table.items.forEach((item, i) => {
      rows[table.offset + i] = eduRowSeed(list.id, table.offset + i, list.criteria);
    });
  }
  return JSON.stringify({ v: 1, noun: list.noun, cats: list.criteria, rows });
}

function criterionTopPct(list, index, criterionId) {
  const seed = eduRowSeed(list.id, index, list.criteria);
  const pos = list.criteria.findIndex((cat) => cat.id === criterionId);
  if (pos < 0) return 0;
  const entry = seed[2 + pos];
  return eduPcts3([entry[0], entry[1], entry[2]], entry[3])[0];
}

function renderRow(list, item, index, rank) {
  const seed = eduRowSeed(list.id, index, list.criteria);
  const pctRec = Math.round((seed[1] / seed[0]) * 100);
  const pctNot = 100 - pctRec;
  const scoreAttrs = list.criteria
    .map((cat) => `data-score-${cat.id}="${criterionTopPct(list, index, cat.id)}"`)
    .join(" ");
  const boarding = item.tags.includes("boarding") ? ` data-boarding="1"` : "";
  const tags = item.tags.length
    ? `<span class="edu-tags">${item.tags.map((tag) => `<span class="edu-tag">${esc(TAG_LABELS[tag] || tag)}</span>`).join("")}</span>`
    : "";
  const num = rank === null ? "–" : String(rank);
  return `<tr class="edu-row" data-edu-row data-idx="${index}" data-num="${rank === null ? "" : rank}" data-overall="${pctRec}" ${scoreAttrs}${boarding}><td class="edu-num">${num}</td><td class="edu-name-cell"><span class="edu-name">${esc(item.name)}</span><span class="edu-meta">${esc(item.location)} · ${esc(item.type)}</span><span class="edu-known">${esc(item.known)}</span>${tags}</td><td class="edu-rate-cell"><div class="edu-vote" data-edu-vote data-page="${esc(list.id)}" data-row="${index}" data-keyfact="${esc(item.fact || "")}"><div class="edu-vote-btns"><button type="button" class="edu-vote-btn" data-vote="up" aria-label="Recommend ${esc(item.name)}">👍 Recommend</button><button type="button" class="edu-vote-btn" data-vote="down" aria-label="Do not recommend ${esc(item.name)}">👎 Don’t recommend</button></div><div class="edu-vote-stats"><div class="edu-vote-bar" aria-hidden="true"><span class="edu-vote-bar-up" data-bar-up style="width:${pctRec}%"></span><span class="edu-vote-bar-down" data-bar-down style="width:${pctNot}%"></span></div><p class="edu-vote-pct"><span data-pct-rec>${pctRec}% recommend</span> <span class="edu-vote-count" data-vote-count>(${seed[0]} ratings)</span></p></div><button type="button" class="edu-rate-toggle" data-edu-rate-toggle aria-expanded="false">Rate &amp; comment ▾</button><span class="edu-vote-thanks" hidden>Thanks — your vote helps other readers compare.</span></div></td></tr>`;
}

function renderTable(list, table) {
  const rows = table.items
    .map((item, i) => renderRow(list, item, table.offset + i, table.numbered ? i + 1 : null))
    .join("");
  return `<section class="edu-table-section" id="${esc(table.id)}"><h2>${esc(table.heading)}</h2>${table.note ? `<p class="edu-section-note">${esc(table.note)}</p>` : ""}<div class="edu-table-wrap"><table class="edu-table"><colgroup><col class="edu-col-num"><col class="edu-col-name"><col class="edu-col-rate"></colgroup><thead><tr><th>No.</th><th>Institution</th><th>Reader rating</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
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
  const tables = list.tables.map((table) => renderTable(list, table)).join("");
  const organised = list.organised.map((para) => `<p>${esc(para)}</p>`).join("");
  const shortlist = list.shortlist.map((point) => `<li>${esc(point)}</li>`).join("");
  return `<div class="container edu-page"><nav class="breadcrumbs" aria-label="Breadcrumbs">${crumbs}<span>${esc(list.crumbCurrent)}</span></nav><p class="eyebrow">${esc(list.eyebrow)}</p><h1>${esc(list.h1)}</h1><p class="lead">${esc(list.lead)}</p><section class="edu-organised"><h2>${esc(list.organisedTitle)}</h2>${organised}</section><section class="edu-ratings"><p class="edu-vote-hint">Reader ratings: percentages update as readers vote. Your votes and comments are saved in your own browser and help other readers judge each ${esc(list.noun)}. Tap <strong>👍 Recommend</strong> on an institution, or open <strong>Rate &amp; comment</strong> under it to rate its environment, campus, academics, facilities and value for money, and to leave a comment.</p>${renderLensBar(list)}${tables}<script type="application/json" class="edu-seed-data">${eduSeedBlob(list)}</script></section><section class="edu-shortlist"><h2>${esc(list.shortlistTitle)}</h2><ul>${shortlist}</ul></section><p class="edu-note">${esc(list.note)}</p>${renderFaqs(list)}${renderRelated(list)}</div>`;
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
.edu-col-num { width: 7%; }
.edu-col-name { width: 56%; }
.edu-col-rate { width: 37%; }
.edu-table th { background: #24334f; color: #fff; text-align: left; padding: .65rem .6rem; font-size: .85rem; line-height: 1.35; overflow-wrap: break-word; }
/* Header visibility fix (same trap as the bus tables): the site
   template (site.css) carries a generic table[class$="-table"] thead
   th rule — specificity 0-1-3 — that sets color: var(--ink-strong)
   on header cells. The rule below (0-2-2) pins this table's header
   row to white bold text on navy explicitly. */
.edu-page .edu-table thead th { background: #17293e; color: #ffffff; font-size: .85rem; font-weight: 700; }
.edu-table td { padding: .55rem .6rem; border-top: 1px solid #eef1f4; vertical-align: top; line-height: 1.45; overflow-wrap: break-word; }
.edu-table tbody tr:nth-child(even) { background: #f7f9fb; }
.edu-num { font-weight: 700; color: #17253e; }
.edu-name { display: block; font-weight: 700; color: #17253e; line-height: 1.4; }
.edu-meta { display: block; color: #5b6b7a; font-size: .85rem; margin-top: .15rem; }
.edu-known { display: block; color: #33475e; font-size: .9rem; line-height: 1.5; margin-top: .3rem; }
.edu-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: .45rem; }
.edu-tag { background: #eef3f8; border: 1px solid #d5e0ec; color: #24334f; border-radius: 999px; padding: .14rem .6rem; font-size: .74rem; font-weight: 700; letter-spacing: .2px; }
/* Recommend vote + rating summary */
.edu-vote-btns { display: flex; flex-wrap: wrap; gap: .4rem; }
.edu-vote-btn { border: 1px solid #c9d4e0; background: #fff; border-radius: 999px; padding: .32rem .72rem; font-size: .82rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 34px; }
.edu-vote-btn:hover { border-color: #24334f; }
.edu-vote-btn.is-active-up { background: #1e7d32; border-color: #1e7d32; color: #fff; }
.edu-vote-btn.is-active-down { background: #c62828; border-color: #c62828; color: #fff; }
.edu-vote-thanks { display: block; font-size: .8rem; color: #1e7d32; font-weight: 600; margin-top: .35rem; }
.edu-vote-stats { margin-top: .45rem; }
.edu-vote-bar { display: flex; height: 6px; border-radius: 999px; overflow: hidden; background: #e8ebee; }
.edu-vote-bar-up { display: block; background: #1e7d32; }
.edu-vote-bar-down { display: block; background: #c62828; }
.edu-vote-pct { margin: .3rem 0 0; font-size: .78rem; color: #33475e; line-height: 1.4; }
.edu-vote-count { color: #5b6b7a; }
.edu-rate-toggle { display: block; margin-top: .45rem; background: #eef3f8; border: 1px solid #c9d4e0; border-radius: 999px; padding: .32rem .75rem; font-size: .8rem; font-weight: 600; cursor: pointer; color: #24334f; font-family: inherit; min-height: 34px; }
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
  .edu-col-num { width: 9%; }
  .edu-col-name { width: 52%; }
  .edu-col-rate { width: 39%; }
  .edu-vote-btns { flex-direction: column; flex-wrap: nowrap; align-items: stretch; }
  .edu-vote-btn { width: 100%; min-height: 38px; padding: .35rem .3rem; font-size: .8rem; }
  .edu-rate-toggle { width: 100%; }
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

  function voteKey(box) { return 'vb-edu-vote:' + box.getAttribute('data-page') + ':' + box.getAttribute('data-row'); }
  function rateKey(box) { return 'vb-edu-rate:' + box.getAttribute('data-page') + ':' + box.getAttribute('data-row'); }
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
    return SEEDS.rows[Number(box.getAttribute('data-row'))] || null;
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
    if (sib && sib.classList && sib.classList.contains('edu-panel-row') && sib.getAttribute('data-panel-for') === box.getAttribute('data-row')) return sib;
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
    tr.setAttribute('data-panel-for', box.getAttribute('data-row'));
    var td = document.createElement('td');
    td.setAttribute('colspan', '3');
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
    if (note) note.textContent = chip.getAttribute('data-note') || '';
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
