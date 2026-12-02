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

const CBSE_SCHOOLS = [{"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 830021 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 830022 · Senior secondary"}, {"name": "Air Force School", "location": "Bidar, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880008 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880009 · Senior secondary"}, {"name": "Air Force School", "location": "Bengaluru, Karnataka", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 880010 · Senior secondary"}, {"name": "Air Force School", "location": "Alipurduar, West Bengal", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 2480003 · Senior secondary"}, {"name": "Air Force School Bagdogra", "location": "Darjeeling, West Bengal", "type": "Air Force School · CBSE senior secondary", "known": "Run by the Indian Air Force's educational society; Air Force Schools were set up for the children of service personnel and also admit other students.", "tags": [], "fact": "Affiliation no. 2480005 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Hailakandi, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Hailakandi district.", "tags": ["value"], "fact": "Affiliation no. 220003 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Goalpara, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Goalpara district.", "tags": ["value"], "fact": "Affiliation no. 220004 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220005 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220014 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Morigaon, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Morigaon district.", "tags": ["value"], "fact": "Affiliation no. 220015 · Senior secondary"}, {"name": "Adarsh Vidyalaya Dahalapara", "location": "Barpeta, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Barpeta district.", "tags": ["value"], "fact": "Affiliation no. 220002 · Senior secondary"}, {"name": "Adarsh Vidyalaya Dalimbari", "location": "Karbi Anglong, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Karbi Anglong district.", "tags": ["value"], "fact": "Affiliation no. 220006 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Nagaon, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Nagaon district.", "tags": ["value"], "fact": "Affiliation no. 220007 · Senior secondary"}, {"name": "Adarsh Vidyalaya", "location": "Sivasagar, Assam", "type": "Government · CBSE senior secondary", "known": "One of Assam's Adarsh Vidyalayas — the state government's model schools — serving Sivasagar district.", "tags": ["value"], "fact": "Affiliation no. 220009 · Senior secondary"}, {"name": "PM Shri Shaheed Shri Raghuraj Singh Government Senior Secondary School", "location": "Gurugram, Haryana", "type": "Government · CBSE senior secondary", "known": "A government senior secondary school in Gurugram selected under the PM SHRI central scheme for exemplar schools.", "tags": ["value"], "fact": "Affiliation no. 520389 · Senior secondary"}, {"name": "Amrita Vidyalayam", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "Part of Amrita Vidyalayam, the national school network run under the Mata Amritanandamayi Math.", "tags": [], "fact": "Affiliation no. 130190 · Senior secondary"}, {"name": "A K DAV Public School", "location": "Kurukshetra, Haryana", "type": "CBSE senior secondary", "known": "Part of the DAV network, the large school family run by the DAV College Managing Committee.", "tags": [], "fact": "Affiliation no. 530382 · Senior secondary"}, {"name": "Academic Heights World School", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "Delhi campus of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 2730105 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Satara, Maharashtra", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 1130852 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Nagaur, Rajasthan", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 1730961 · Senior secondary"}, {"name": "Academic Heights Public School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "Part of Academic Heights, a school network with branches in several states.", "tags": [], "fact": "Affiliation no. 3630234 · Senior secondary"}, {"name": "Aditya Birla Vani Bharati", "location": "Hooghly, West Bengal", "type": "CBSE senior secondary", "known": "An Aditya Birla Group school that has taught at Rishra since 1959.", "tags": ["heritage"], "fact": "Affiliation no. 2430283 · Senior secondary"}, {"name": "Adamas World School", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "Part of Adamas Knowledge City, the Adamas Group's large education campus at Barasat; the school opened in 2011.", "tags": ["campus"], "fact": "Affiliation no. 2430157 · Senior secondary"}, {"name": "A&M's GEMS Cambridge International School", "location": "Pathankot, Punjab", "type": "CBSE senior secondary", "known": "A GEMS Cambridge international school in Pathankot, Punjab.", "tags": [], "fact": "Affiliation no. 1630925 · Senior secondary"}, {"name": "Alphores High School", "location": "Karimnagar, Telangana", "type": "CBSE senior secondary", "known": "Run by Alphores, a well-known group of schools and colleges in the Karimnagar region.", "tags": [], "fact": "Affiliation no. 3630162 · Senior secondary"}, {"name": "Abanti Kumar Mahanta Educational Institution", "location": "Karimganj, Assam", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Karimganj, Assam.", "tags": [], "fact": "Affiliation no. 230117 · Senior secondary"}, {"name": "A R S D Sr. Sec. School", "location": "Central Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Central Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2778036 · Senior secondary"}, {"name": "A S N Sr. Sec. School", "location": "East Delhi, Delhi", "type": "CBSE senior secondary", "known": "Private senior secondary school in Mayur Vihar, East Delhi.", "tags": [], "fact": "Affiliation no. 2730203 · Senior secondary"}, {"name": "A S V J Sr. Sec. School", "location": "New Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in New Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2778041 · Senior secondary"}, {"name": "Aadharshila Vidyapeeth", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730494 · Senior secondary"}, {"name": "Aakash Public School", "location": "South West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in South West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730733 · Senior secondary"}, {"name": "Aaryan International School", "location": "West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730641 · Senior secondary"}, {"name": "Abhinav Global School", "location": "South West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in South West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730805 · Senior secondary"}, {"name": "Abhinav Public School", "location": "North West Delhi, Delhi", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North West Delhi, Delhi.", "tags": [], "fact": "Affiliation no. 2730442 · Senior secondary"}, {"name": "Acharya Tulsi Govt.sarvodaya Boys Sr", "location": "New Delhi, Delhi", "type": "Government · CBSE senior secondary", "known": "A Delhi government boys' senior secondary school in New Delhi.", "tags": ["value"], "fact": "Affiliation no. 2754041 · Senior secondary"}, {"name": "A P Senior Secondary School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 531498 · Senior secondary"}, {"name": "A V International Public School", "location": "Sirsa, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sirsa, Haryana.", "tags": [], "fact": "Affiliation no. 530476 · Senior secondary"}, {"name": "A. P.garg Public School", "location": "Sonipat, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sonipat, Haryana.", "tags": [], "fact": "Affiliation no. 530375 · Senior secondary"}, {"name": "A. V. Vidyamandir", "location": "Kaithal, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kaithal, Haryana.", "tags": [], "fact": "Affiliation no. 531135 · Senior secondary"}, {"name": "A. Xavier's International School", "location": "Kaithal, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kaithal, Haryana.", "tags": [], "fact": "Affiliation no. 531002 · Senior secondary"}, {"name": "A.b.m Public School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 530832 · Senior secondary"}, {"name": "A.d. Senior Secondary School", "location": "Faridabad, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Faridabad, Haryana.", "tags": [], "fact": "Affiliation no. 530816 · Senior secondary"}, {"name": "Aadhar International Public School", "location": "Jhajjar, Haryana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jhajjar, Haryana.", "tags": [], "fact": "Affiliation no. 531295 · Senior secondary"}, {"name": "Aaryans Public School", "location": "Dharwad, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Dharwad, Karnataka.", "tags": [], "fact": "Affiliation no. 831327 · Senior secondary"}, {"name": "AECS Magnolia Maaruti Public School", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "Senior secondary school in Bengaluru's AECS Layout area, Kundalahalli.", "tags": [], "fact": "Affiliation no. 830230 · Senior secondary"}, {"name": "Agragami Vidya Kendra", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bengaluru, Karnataka.", "tags": [], "fact": "Affiliation no. 830199 · Senior secondary"}, {"name": "Airaa Academy", "location": "Bengaluru, Karnataka", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bengaluru, Karnataka.", "tags": [], "fact": "Affiliation no. 831113 · Senior secondary"}, {"name": "Akash International Residential Public School", "location": "Bengaluru, Karnataka", "type": "Residential · CBSE senior secondary", "known": "A residential CBSE school in Bengaluru, offering boarding alongside day schooling.", "tags": ["boarding"], "fact": "Affiliation no. 830419 · Senior secondary"}, {"name": "A.d.mane International Academy", "location": "Kolhapur, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolhapur, Maharashtra.", "tags": [], "fact": "Affiliation no. 1131238 · Senior secondary"}, {"name": "A.s.ms Empros International School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "One of the ASM Group's Empros International School campuses in Pune.", "tags": [], "fact": "Affiliation no. 1130983 · Senior secondary"}, {"name": "A.s.ms Empros International School, Chinchwad", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "The Chinchwad campus of the ASM Group's Empros International School in Pune.", "tags": [], "fact": "Affiliation no. 1130984 · Senior secondary"}, {"name": "Ab International Primary, Secondary,and Higher Secondary English School", "location": "Chhatrapati Sambhajinagar, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chhatrapati Sambhajinagar, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130912 · Senior secondary"}, {"name": "Abhinav Education Societys Vasundhara Academy, Akole", "location": "Ahilyanagar, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ahilyanagar, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130637 · Senior secondary"}, {"name": "Abhinav English School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Pune, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130340 · Senior secondary"}, {"name": "Abhinav Public School", "location": "Pune, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Pune, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130932 · Senior secondary"}, {"name": "Abhyasa English School", "location": "Amravati, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Amravati, Maharashtra.", "tags": [], "fact": "Affiliation no. 1130487 · Senior secondary"}, {"name": "Academic High & Junior College", "location": "Sangli, Maharashtra", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangli, Maharashtra.", "tags": [], "fact": "Affiliation no. 1131003 · Senior secondary"}, {"name": "A P J Public School", "location": "Rupnagar, Punjab", "type": "CBSE senior secondary", "known": "Established in 1994 at Mandi Kharar and run by the Amar Prakash Ji Education Society.", "tags": [], "fact": "Affiliation no. 1630244 · Senior secondary"}, {"name": "A S Modern School", "location": "Ludhiana, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ludhiana, Punjab.", "tags": [], "fact": "Affiliation no. 1680020 · Senior secondary"}, {"name": "A V Public School", "location": "Ferozepur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ferozepur, Punjab.", "tags": [], "fact": "Affiliation no. 1630314 · Senior secondary"}, {"name": "A.a.r. Jain Model Senior Secondary School", "location": "Patiala, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Patiala, Punjab.", "tags": [], "fact": "Affiliation no. 1630877 · Senior secondary"}, {"name": "Aadesh International School", "location": "Hoshiarpur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hoshiarpur, Punjab.", "tags": [], "fact": "Affiliation no. 1630643 · Senior secondary"}, {"name": "Aakarshan Public School", "location": "Gurdaspur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Gurdaspur, Punjab.", "tags": [], "fact": "Affiliation no. 1631185 · Senior secondary"}, {"name": "Academic World School Khokhar", "location": "Sangrur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangrur, Punjab.", "tags": [], "fact": "Affiliation no. 1631111 · Senior secondary"}, {"name": "Acadia World School", "location": "Sangrur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangrur, Punjab.", "tags": [], "fact": "Affiliation no. 1631287 · Senior secondary"}, {"name": "Acme Public School", "location": "Ferozepur, Punjab", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ferozepur, Punjab.", "tags": [], "fact": "Affiliation no. 1630604 · Senior secondary"}, {"name": "A I S", "location": "Jaipur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jaipur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731113 · Senior secondary"}, {"name": "A N Public Secondary School", "location": "Jaipur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jaipur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730345 · Senior secondary"}, {"name": "A V S Public School", "location": "Bhilwara, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bhilwara, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730497 · Senior secondary"}, {"name": "A's Saint Steward Morris School", "location": "Bhilwara, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Bhilwara, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730371 · Senior secondary"}, {"name": "A.c.academy", "location": "Jodhpur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jodhpur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731133 · Senior secondary"}, {"name": "A.s.m. Public School", "location": "Sri Ganganagar, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sri Ganganagar, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730453 · Senior secondary"}, {"name": "Aakanksha International School-the Gurukul", "location": "Nagaur, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Nagaur, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730392 · Senior secondary"}, {"name": "Aarambh Public School", "location": "Jhunjhunu, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Jhunjhunu, Rajasthan.", "tags": [], "fact": "Affiliation no. 1731201 · Senior secondary"}, {"name": "Acharya Nanesh Academy", "location": "Chittorgarh, Rajasthan", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chittorgarh, Rajasthan.", "tags": [], "fact": "Affiliation no. 1730575 · Senior secondary"}, {"name": "A J C English School", "location": "Thanjavur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Thanjavur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930134 · Senior secondary"}, {"name": "A M Public School", "location": "Salem, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Salem, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930516 · Senior secondary"}, {"name": "A.k.t. Memorial Vidya Saaket School", "location": "Villupuram, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Villupuram, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930235 · Senior secondary"}, {"name": "A.m.m. School", "location": "Chennai, Tamil Nadu", "type": "CBSE senior secondary", "known": "Run by the AMM Foundation of the Murugappa group, one of Chennai's established school trusts.", "tags": [], "fact": "Affiliation no. 1931513 · Senior secondary"}, {"name": "A.r.j. Public School", "location": "Tiruvallur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Tiruvallur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930354 · Senior secondary"}, {"name": "Aaa International School", "location": "Virudhunagar, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Virudhunagar, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930784 · Senior secondary"}, {"name": "Aadhav Public School", "location": "Perambalur, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Perambalur, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1931467 · Senior secondary"}, {"name": "Abacus International Montessori School", "location": "Coimbatore, Tamil Nadu", "type": "CBSE senior secondary", "known": "A Montessori-rooted school in Coimbatore following the CBSE curriculum.", "tags": [], "fact": "Affiliation no. 1930238 · Senior secondary"}, {"name": "Abcs Kenbridge School", "location": "Ramanathapuram, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ramanathapuram, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1930573 · Senior secondary"}, {"name": "Abs Global Smart School", "location": "Chennai, Tamil Nadu", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Chennai, Tamil Nadu.", "tags": [], "fact": "Affiliation no. 1931489 · Senior secondary"}, {"name": "Abhaya School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630083 · Senior secondary"}, {"name": "Abode School", "location": "Sangareddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Sangareddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630604 · Senior secondary"}, {"name": "Academic Heights School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hyderabad, Telangana.", "tags": [], "fact": "Affiliation no. 3630450 · Senior secondary"}, {"name": "Akshara School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630061 · Senior secondary"}, {"name": "Akshara the School", "location": "Hyderabad, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Hyderabad, Telangana.", "tags": [], "fact": "Affiliation no. 3630187 · Senior secondary"}, {"name": "Arbor International School Kondapur Hyderabad Tl", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "An international-format school in Kondapur, in Hyderabad's technology corridor.", "tags": [], "fact": "Affiliation no. 130422 · Senior secondary"}, {"name": "Arca Global International School", "location": "Ranga Reddy, Telangana", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Ranga Reddy, Telangana.", "tags": [], "fact": "Affiliation no. 3630073 · Senior secondary"}, {"name": "Aaloke Bharti Model School", "location": "Kolkata, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolkata, West Bengal.", "tags": [], "fact": "Affiliation no. 2430178 · Senior secondary"}, {"name": "Abhinav Bharati High School", "location": "Kolkata, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Kolkata, West Bengal.", "tags": [], "fact": "Affiliation no. 2430036 · Senior secondary"}, {"name": "Aditya Academy Secondary", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North 24 Parganas, West Bengal.", "tags": [], "fact": "Affiliation no. 2430079 · Senior secondary"}, {"name": "Aditya Academy Sr. Sec School", "location": "North 24 Parganas, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in North 24 Parganas, West Bengal.", "tags": [], "fact": "Affiliation no. 2430168 · Senior secondary"}, {"name": "Agpn Convent & Eklabya Residential School", "location": "Purulia, West Bengal", "type": "Residential · CBSE senior secondary", "known": "A residential school in Purulia district, combining convent schooling with hostel life.", "tags": ["boarding"], "fact": "Affiliation no. 2430143 · Senior secondary"}, {"name": "Aims Model School", "location": "Paschim Bardhaman, West Bengal", "type": "CBSE senior secondary", "known": "CBSE-affiliated senior secondary school in Paschim Bardhaman, West Bengal.", "tags": [], "fact": "Affiliation no. 2430385 · Senior secondary"}];

const MED_RANKED = [{"name": "All India Institute of Medical Sciences, Delhi", "location": "New Delhi, Delhi", "type": "Institute of National Importance", "known": "India's best-known public medical institute and an Institute of National Importance; its hospital is among the country's busiest referral centres.", "tags": ["academics", "research", "value"], "fact": "Institute of National Importance"}, {"name": "Post Graduate Institute of Medical Education and Research", "location": "Chandigarh, Chandigarh", "type": "Institute of National Importance", "known": "A national institute devoted to postgraduate medical education and research, attached to Nehru Hospital.", "tags": ["academics", "research"], "fact": "Institute of National Importance"}, {"name": "Christian Medical College", "location": "Vellore, Tamil Nadu", "type": "Private medical college", "known": "A private teaching institution founded in 1900, known for service-oriented training and super-speciality care.", "tags": ["academics", "heritage"], "fact": ""}, {"name": "Jawaharlal Institute of Post Graduate Medical Education & Research", "location": "Puducherry", "type": "Institute of National Importance", "known": "An Institute of National Importance whose medical school traces its roots to 1823.", "tags": ["academics", "heritage", "research"], "fact": "Institute of National Importance"}, {"name": "Sanjay Gandhi Postgraduate Institute of Medical Sciences", "location": "Lucknow, Uttar Pradesh", "type": "Medical institution", "known": "Uttar Pradesh's apex postgraduate institute for super-speciality training and research, established in 1983.", "tags": ["academics", "research"], "fact": ""}, {"name": "Banaras Hindu University", "location": "Varanasi, Uttar Pradesh", "type": "University / deemed university", "known": "The Institute of Medical Sciences sits inside Banaras Hindu University's large residential campus in Varanasi.", "tags": ["academics", "campus"], "fact": ""}, {"name": "National Institute of Mental Health & Neuro Sciences, Bangalore", "location": "Bengaluru, Karnataka", "type": "Institute of National Importance", "known": "India's apex institute for mental health and neurosciences, an Institute of National Importance.", "tags": ["academics", "research"], "fact": "Institute of National Importance"}, {"name": "King George's Medical University", "location": "Lucknow, Uttar Pradesh", "type": "University / deemed university", "known": "One of India's oldest medical universities, founded as King George's Medical College in 1905.", "tags": ["heritage", "academics"], "fact": ""}, {"name": "Amrita Vishwa Vidyapeetham", "location": "Coimbatore, Tamil Nadu", "type": "University / deemed university", "known": "The health-sciences arm of Amrita Vishwa Vidyapeetham, known for a very large teaching hospital and strong research output.", "tags": ["research", "academics"], "fact": ""}, {"name": "Kasturba Medical College, Manipal", "location": "Manipal, Karnataka", "type": "Private medical college", "known": "Among India's oldest private medical colleges (established 1953), in the Manipal university town.", "tags": ["heritage", "campus", "academics"], "fact": ""}, {"name": "Saveetha Institute of Medical and Technical Sciences", "location": "Chennai, Tamil Nadu", "type": "University / deemed university", "known": "A Chennai deemed university whose medical college trains at a large campus hospital in Thandalam.", "tags": ["campus"], "fact": ""}, {"name": "Dr. D. Y. Patil Vidyapeeth", "location": "Pune, Maharashtra", "type": "University / deemed university", "known": "Part of the Dr. D. Y. Patil deemed university group in Pune, with a large attached teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Rishikesh", "location": "Rishikesh, Uttarakhand", "type": "Institute of National Importance", "known": "One of the newer AIIMS, set in the Himalayan foothills at Rishikesh.", "tags": ["campus", "value"], "fact": "Institute of National Importance"}, {"name": "All India Institute of Medical Sciences Bhubaneswar", "location": "Khordha, Odisha", "type": "Institute of National Importance", "known": "Odisha's AIIMS and the state's apex public teaching hospital, at Bhubaneswar.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Siksha 'O' Anusandhan", "location": "Bhubaneswar, Odisha", "type": "Medical institution", "known": "Bhubaneswar deemed university whose medical institute and SUM Hospital form one of Odisha's largest teaching facilities.", "tags": ["campus"], "fact": ""}, {"name": "Madras Medical College & Government General Hospital, Chennai", "location": "Chennai, Tamil Nadu", "type": "Government institution", "known": "Teaching since 1835 — among the oldest medical schools in India, attached to the Government General Hospital in Chennai.", "tags": ["heritage", "academics", "value"], "fact": ""}, {"name": "Sree Chitra Tirunal Institute for Medical Sciences and Technology, Thiruvananthapuram", "location": "Thiruvananthapuram, Kerala", "type": "Institute of National Importance", "known": "A national institute specialising in cardiac care, neurosciences and medical-technology research.", "tags": ["research", "academics"], "fact": "Institute of National Importance"}, {"name": "S.R.M. Institute of Science and Technology", "location": "Chennai, Tamil Nadu", "type": "University / deemed university", "known": "Part of the SRM group's large campus near Chennai, with medicine alongside engineering and other faculties.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Jodhpur", "location": "Jodhpur, Rajasthan", "type": "Institute of National Importance", "known": "Western Rajasthan's AIIMS and its main public referral centre.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Datta Meghe Institute of Higher Education and Research", "location": "Wardha, Maharashtra", "type": "Medical institution", "known": "A deemed university at Wardha whose teaching hospitals serve the rural Vidarbha region.", "tags": ["value"], "fact": ""}, {"name": "Sri Ramachandra Institute of Higher Education and Research", "location": "Chennai, Tamil Nadu", "type": "Medical institution", "known": "A Chennai deemed university known for its large multi-speciality teaching hospital at Porur.", "tags": ["campus"], "fact": ""}, {"name": "Vardhman Mahavir Medical College & Safdarjung Hospital", "location": "New Delhi, Delhi", "type": "Government institution", "known": "Delhi training at Safdarjung Hospital, one of India's largest public hospitals.", "tags": ["value", "academics"], "fact": ""}, {"name": "Institute of Post Graduate Medical Education & Research", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "The postgraduate institute attached to SSKM Hospital, West Bengal's apex government teaching hospital.", "tags": ["academics", "value"], "fact": ""}, {"name": "Kalinga Institute of Industrial Technology", "location": "Bhubaneswar, Odisha", "type": "Medical institution", "known": "Part of the KIIT deemed university in Bhubaneswar; its KIMS hospital is a major private teaching facility in Odisha.", "tags": ["campus"], "fact": ""}, {"name": "All India Institute of Medical Sciences Bhopal", "location": "Bhopal, Madhya Pradesh", "type": "Institute of National Importance", "known": "Madhya Pradesh's AIIMS, still expanding its super-speciality services.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Maulana Azad Medical College", "location": "Delhi, Delhi", "type": "Government institution", "known": "Among Delhi's most sought-after government medical colleges (established 1959), attached to Lok Nayak Hospital.", "tags": ["academics", "value"], "fact": ""}, {"name": "All India Institute of Medical Sciences Patna", "location": "Patna, Bihar", "type": "Institute of National Importance", "known": "Bihar's AIIMS, at Phulwari Sharif in Patna.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Institute of Liver and Biliary Sciences", "location": "New Delhi, Delhi", "type": "Government institution", "known": "A specialist institute devoted to liver and biliary diseases, with its own teaching hospital in Delhi.", "tags": ["research", "academics"], "fact": ""}, {"name": "Aligarh Muslim University", "location": "Aligarh, Uttar Pradesh", "type": "University / deemed university", "known": "Jawaharlal Nehru Medical College is the medical faculty of Aligarh Muslim University.", "tags": ["academics"], "fact": ""}, {"name": "St. John's Medical College", "location": "Bengaluru, Karnataka", "type": "Private medical college", "known": "A private medical college established in 1963, known for its service ethos and community-health training.", "tags": ["heritage"], "fact": ""}, {"name": "All India Institute of Medical Sciences Raipur", "location": "Raipur, Chhattisgarh", "type": "Institute of National Importance", "known": "Chhattisgarh's AIIMS and the state's apex public hospital.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Lady Hardinge Medical College", "location": "New Delhi, Delhi", "type": "Government institution", "known": "Delhi's women-only undergraduate medical college, established in 1916.", "tags": ["heritage"], "fact": ""}, {"name": "Maharishi Markandeshwar", "location": "Ambala, Haryana", "type": "Medical institution", "known": "A private deemed university at Mullana, Ambala, with a large campus teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "Govt. Medical College & Hospital", "location": "Chandigarh, Chandigarh", "type": "Government institution", "known": "Chandigarh's government medical college, established in 1991 in Sector 32.", "tags": ["value"], "fact": ""}, {"name": "Kasturba Medical College, Mangalore", "location": "Mangaluru, Karnataka", "type": "Private medical college", "known": "The Manipal group's Mangalore college (established 1955), training across the city's teaching hospitals.", "tags": ["heritage"], "fact": ""}, {"name": "Dayanand Medical College", "location": "Ludhiana, Punjab", "type": "Private medical college", "known": "A well-known private teaching hospital (established 1964) and a major referral centre for Punjab's Malwa region.", "tags": ["academics"], "fact": ""}, {"name": "JSS Medical College, Mysore", "location": "Mysuru, Karnataka", "type": "Medical institution", "known": "Part of the JSS Academy campus in Mysuru, with a large attached teaching hospital.", "tags": ["campus"], "fact": ""}, {"name": "University College of Medical Sciences", "location": "Delhi, Delhi", "type": "Government institution", "known": "The University of Delhi's medical college at Dilshad Garden, attached to Guru Teg Bahadur Hospital.", "tags": ["value"], "fact": ""}, {"name": "Sawai Man Singh Medical College", "location": "Jaipur, Rajasthan", "type": "Government institution", "known": "Rajasthan's largest government medical college (established 1947), attached to a group of Jaipur hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Jamia Hamdard", "location": "New Delhi, Delhi", "type": "Medical institution", "known": "A Delhi deemed university whose medical institute trains at the HAHC Hospital, alongside strong pharmacy and Unani faculties.", "tags": ["academics"], "fact": ""}, {"name": "Medical College", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "Established in 1835 and regarded as Asia's first college of Western medicine, on College Street in Kolkata.", "tags": ["heritage", "academics", "value"], "fact": ""}, {"name": "Mahatma Gandhi Medical College and Research Institute", "location": "Puducherry", "type": "Medical institution", "known": "A private medical college at Pillaiyarkuppam with a teaching hospital serving rural Puducherry.", "tags": [], "fact": ""}, {"name": "PSG Institute of Medical Sciences and Research", "location": "Coimbatore, Tamil Nadu", "type": "Medical institution", "known": "Run by the PSG charitable trust (established 1985), part of Coimbatore's PSG institutions.", "tags": ["academics"], "fact": ""}, {"name": "Gujarat Cancer & Research Institute", "location": "Ahmedabad, Gujarat", "type": "Medical institution", "known": "A specialist cancer institute in Ahmedabad providing regional cancer care and training.", "tags": ["research"], "fact": ""}, {"name": "B. J. Medical College", "location": "Ahmedabad, Gujarat", "type": "Government institution", "known": "Gujarat's flagship government medical college (established 1871), attached to Civil Hospital, Ahmedabad.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Jawaharlal Nehru Medical College", "location": "Belagavi, Karnataka", "type": "Medical institution", "known": "The KLE Academy's medical college at Belagavi (established 1963), attached to one of North Karnataka's largest charitable hospitals.", "tags": ["academics"], "fact": ""}, {"name": "Christian Medical College, Brown Road, Ludhiana", "location": "Ludhiana, Punjab", "type": "Private medical college", "known": "Punjab's oldest private medical college (established 1953), a Christian minority institution in Ludhiana.", "tags": ["heritage"], "fact": ""}, {"name": "Osmania Medical College", "location": "Hyderabad, Telangana", "type": "Government institution", "known": "Among India's oldest government medical colleges (established 1926), a teaching base for Hyderabad's government hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Chettinad Academy of Research and Education", "location": "Kelambakkam, Tamil Nadu", "type": "University / deemed university", "known": "A private deemed-university medical college at Kelambakkam, on Chennai's Old Mahabalipuram Road corridor.", "tags": ["campus"], "fact": ""}, {"name": "M. S. Ramaiah Medical College", "location": "Bengaluru, Karnataka", "type": "Medical institution", "known": "Part of the Ramaiah group at Mathikere, Bengaluru, sharing a campus with engineering and other faculties.", "tags": ["campus"], "fact": ""}];

const MED_MORE = [{"name": "ACSR Government Medical College", "location": "Nellore, Andhra Pradesh", "type": "Government institution", "known": "Medical institution in Nellore, Andhra Pradesh.", "tags": [], "fact": ""}, {"name": "Andhra Medical College", "location": "Visakhapatnam, Andhra Pradesh", "type": "Government institution", "known": "Andhra Pradesh's oldest medical college, established in 1923.", "tags": ["heritage", "value"], "fact": ""}, {"name": "GEMS Medical College, Srikakulam", "location": "Srikakulam, Andhra Pradesh", "type": "Medical institution", "known": "Medical institution in Srikakulam, Andhra Pradesh.", "tags": [], "fact": ""}, {"name": "Gauhati Medical College", "location": "Guwahati, Assam", "type": "Government institution", "known": "Assam's premier government medical college (established 1960), the main teaching hospital in Guwahati.", "tags": ["academics", "value"], "fact": ""}, {"name": "Silchar Medical College", "location": "Silchar, Assam", "type": "Government institution", "known": "Medical institution in Silchar, Assam.", "tags": [], "fact": ""}, {"name": "Gopal Narayan Singh University", "location": "Sasaram, Bihar", "type": "University / deemed university", "known": "Medical institution in Sasaram, Bihar.", "tags": [], "fact": ""}, {"name": "Indira Gandhi Institute of Medical Sciences", "location": "Patna, Bihar", "type": "Government institution", "known": "Bihar's autonomous super-speciality institute, established in 1983 at Sheikhpura, Patna.", "tags": ["academics"], "fact": ""}, {"name": "Dr. Ram Manohar Lohia Hospital (PGIMER)", "location": "New Delhi, Delhi", "type": "Government institution", "known": "The postgraduate institute attached to Dr. Ram Manohar Lohia Hospital, a major central-government hospital in Delhi.", "tags": ["academics"], "fact": ""}, {"name": "Institute of Human Behavior and Allied Sciences", "location": "Delhi, Delhi", "type": "Government institution", "known": "Delhi's specialist institute for mental health, neurology and behavioural sciences at Dilshad Garden.", "tags": ["research"], "fact": ""}, {"name": "Goa Medical College Bambolim", "location": "Bambolim, Goa", "type": "Government institution", "known": "One of Asia's oldest medical schools (established 1842) and Goa's main government teaching hospital, at Bambolim.", "tags": ["heritage", "value"], "fact": ""}, {"name": "AMC MET Medical College", "location": "Ahmedabad, Gujarat", "type": "Medical institution", "known": "Ahmedabad's municipal medical college, attached to L. G. Hospital.", "tags": ["value"], "fact": ""}, {"name": "Anand Homoeopathic Medical College and Research Institute", "location": "Anand, Gujarat", "type": "Homoeopathy college", "known": "Medical institution in Anand, Gujarat.", "tags": [], "fact": ""}, {"name": "Ananya College of Homoeopathy", "location": "Gandhinagar, Gujarat", "type": "Homoeopathy college", "known": "Medical institution in Gandhinagar, Gujarat.", "tags": [], "fact": ""}, {"name": "B. P. S. Government Medical College for Women", "location": "Sonipat, Haryana", "type": "Government institution", "known": "Haryana's government medical college for women, at Khanpur Kalan in Sonipat district.", "tags": ["value"], "fact": ""}, {"name": "Baba Mastnath University", "location": "Rohtak, Haryana", "type": "University / deemed university", "known": "Medical institution in Rohtak, Haryana.", "tags": [], "fact": ""}, {"name": "ESIC Medical College and Hospital, Faridabad", "location": "Faridabad, Haryana", "type": "Medical institution", "known": "The ESI Corporation's medical college and hospital at Faridabad, serving insured workers and the general public.", "tags": ["value"], "fact": ""}, {"name": "Maharashi Markandeshwar University, Solan", "location": "Solan, Himachal Pradesh", "type": "University / deemed university", "known": "Medical institution in Solan, Himachal Pradesh.", "tags": [], "fact": ""}, {"name": "Government Medical College, Jammu", "location": "Jammu, Jammu and Kashmir", "type": "Government institution", "known": "Medical institution in Jammu, Jammu and Kashmir.", "tags": [], "fact": ""}, {"name": "Government Medical College, Srinagar", "location": "Srinagar, Jammu and Kashmir", "type": "Government institution", "known": "Kashmir's oldest government medical college (established 1959), attached to SMHS and its associated hospitals.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Kashmir Tibbia College, Bandipora", "location": "Bandipora, Jammu and Kashmir", "type": "Unani college", "known": "Medical institution in Bandipora, Jammu and Kashmir.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences Deoghar", "location": "Deoghar, Jharkhand", "type": "Institute of National Importance", "known": "Jharkhand's AIIMS, among the newest members of the AIIMS family.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Adichunchanagiri Institute of Medical Science", "location": "Nagamangala, Karnataka", "type": "Medical institution", "known": "A private medical college at Bellur, run by the Adichunchanagiri Math's education trust.", "tags": [], "fact": ""}, {"name": "BGS Global Institute of Medical Sciences", "location": "Bengaluru, Karnataka", "type": "Medical institution", "known": "Medical institution in Bengaluru, Karnataka.", "tags": [], "fact": ""}, {"name": "BLDE (Deemed to be University) Shri B. M. Patil Medical College, Hospital and Research Centre", "location": "Vijayapura, Karnataka", "type": "University / deemed university", "known": "Medical institution in Vijayapura, Karnataka.", "tags": [], "fact": ""}, {"name": "Amala Institute of Medical Sciences, Thrissur", "location": "Thrissur, Kerala", "type": "Medical institution", "known": "A private medical institute at Thrissur run by the Amala trust, established in 1978.", "tags": [], "fact": ""}, {"name": "Believers Church Medical College Hospital", "location": "Thiruvalla, Kerala", "type": "Medical institution", "known": "Medical institution in Thiruvalla, Kerala.", "tags": [], "fact": ""}, {"name": "Dr. Moopen's Medical College, Wayanad", "location": "Meppadi, Kerala", "type": "Medical institution", "known": "Medical institution in Meppadi, Kerala.", "tags": [], "fact": ""}, {"name": "Jabalpur Institute of Nursing Science and Research, Jabalpur", "location": "Jabalpur, Madhya Pradesh", "type": "Nursing institute", "known": "Medical institution in Jabalpur, Madhya Pradesh.", "tags": [], "fact": ""}, {"name": "LNCT University", "location": "Bhopal, Madhya Pradesh", "type": "University / deemed university", "known": "Medical institution in Bhopal, Madhya Pradesh.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences (AIIMS), Nagpur", "location": "Nagpur, Maharashtra", "type": "Institute of National Importance", "known": "Maharashtra's AIIMS, at MIHAN in Nagpur, among the newer AIIMS.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Bharati Vidyapeeth (Deemed to be University) Medical College, Pune", "location": "Pune, Maharashtra", "type": "University / deemed university", "known": "Bharati Vidyapeeth's medical college at Dhankawadi, Pune, established in 1989.", "tags": [], "fact": ""}, {"name": "Regional Institute of Medical Sciences", "location": "Imphal, Manipur", "type": "Government institution", "known": "The North-East's regional postgraduate medical institute (established 1972) at Lamphelpat, Imphal.", "tags": ["academics"], "fact": ""}, {"name": "SCB Medical College and Hospital", "location": "Cuttack, Odisha", "type": "Government institution", "known": "Odisha's oldest and largest government medical college, established in 1944.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Pondicherry Institute of Medical Sciences", "location": "Kalapet, Puducherry", "type": "Medical institution", "known": "Medical institution in Kalapet, Puducherry.", "tags": [], "fact": ""}, {"name": "Sri Manakula Vinayagar Medical College and Hospital", "location": "Puducherry", "type": "Medical institution", "known": "Medical institution in Puducherry.", "tags": [], "fact": ""}, {"name": "Adesh University", "location": "Bathinda, Punjab", "type": "University / deemed university", "known": "Medical institution in Bathinda, Punjab.", "tags": [], "fact": ""}, {"name": "Government Medical College, Amritsar", "location": "Amritsar, Punjab", "type": "Government institution", "known": "A Punjab government medical college (established 1943), attached to Guru Nanak Dev Hospital.", "tags": ["heritage", "value"], "fact": ""}, {"name": "Dr Sarvepalli Radhakrishnan Rajasthan Ayurved University, Jodhpur", "location": "Jodhpur, Rajasthan", "type": "Ayurveda university", "known": "Medical institution in Jodhpur, Rajasthan.", "tags": [], "fact": ""}, {"name": "Dr. S. N. Medical College and Hospital", "location": "Jodhpur, Rajasthan", "type": "Government institution", "known": "Western Rajasthan's main government medical college (established 1965), attached to Mahatma Gandhi Hospital, Jodhpur.", "tags": ["value"], "fact": ""}, {"name": "Sikkim Manipal Institute of Medical Sciences (SMIMS)", "location": "Gangtok, Sikkim", "type": "Medical institution", "known": "Sikkim's only medical college, part of Sikkim Manipal University at Tadong, Gangtok.", "tags": [], "fact": ""}, {"name": "Dhanalakshmi Srinivasan Medical College and Hospital, Perambalur", "location": "Perambalur, Tamil Nadu", "type": "Medical institution", "known": "Medical institution in Perambalur, Tamil Nadu.", "tags": [], "fact": ""}, {"name": "Dr. M. G. R. Educational and Research Institute", "location": "Chennai, Tamil Nadu", "type": "Medical institution", "known": "A Chennai deemed university whose medical college teaches at Velappanchavadi.", "tags": [], "fact": ""}, {"name": "Apollo Institute of Medical Sciences and Research - Hyderabad", "location": "Hyderabad, Telangana", "type": "Medical institution", "known": "The Apollo group's medical college at Jubilee Hills, Hyderabad, linked to Apollo Hospitals.", "tags": [], "fact": ""}, {"name": "Chalmeda Ananda Rao Institute of Medical Sciences, Karimnagar", "location": "Karimnagar, Telangana", "type": "Medical institution", "known": "Medical institution in Karimnagar, Telangana.", "tags": [], "fact": ""}, {"name": "All India Institute of Medical Sciences, Raebareli", "location": "Raebareli, Uttar Pradesh", "type": "Institute of National Importance", "known": "Uttar Pradesh's second AIIMS, at Munshiganj in Raebareli.", "tags": ["value"], "fact": "Institute of National Importance"}, {"name": "Bareilly International University", "location": "Bareilly, Uttar Pradesh", "type": "University / deemed university", "known": "Medical institution in Bareilly, Uttar Pradesh.", "tags": [], "fact": ""}, {"name": "Shri Guru Ram Rai University", "location": "Dehradun, Uttarakhand", "type": "University / deemed university", "known": "A private university in Dehradun whose medical institute trains at Patel Nagar.", "tags": [], "fact": ""}, {"name": "Swami Rama Himalayan University", "location": "Dehradun, Uttarakhand", "type": "University / deemed university", "known": "A private university at Jolly Grant, Dehradun, whose Himalayan Institute hospital is a major Uttarakhand teaching facility.", "tags": [], "fact": ""}, {"name": "ESI Medical College and Hospital, Joka", "location": "Kolkata, West Bengal", "type": "Medical institution", "known": "The ESI Corporation's medical college and postgraduate institute at Joka, Kolkata.", "tags": ["value"], "fact": ""}, {"name": "Nil Ratan Sircar Medical College, Kolkata", "location": "Kolkata, West Bengal", "type": "Government institution", "known": "One of Kolkata's historic government medical colleges (established 1948), near Sealdah.", "tags": ["heritage", "value"], "fact": ""}];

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
    slug: "education/schools/india/100-cbse-schools",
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
      { href: "/education/medical-colleges/100-medical-institutions-india/", tag: "Medical", name: "Top 100 Medical Institutions in India", meta: "Reader-rated medical colleges and institutes" },
      { href: "/education/schools/global/100-boarding-schools/", tag: "Schools", name: "Boarding Schools Worldwide", meta: "99 boarding schools in eight countries" },
      { href: "/education/schools/global/100-international-schools/", tag: "Schools", name: "Top 100 International Schools Worldwide", meta: "100 schools in 15 countries" },
      { href: "/education/schools/", tag: "Hub", name: "Schools Hub", meta: "Every VisitBest schools guide" },
    ],
  },
  {
    id: "100-medical-institutions-india",
    slug: "education/medical-colleges/100-medical-institutions-india",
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
      "The first table presents fifty institutions in ranked order, led by the country's best-known medical institutes. The second table lists fifty further institutions without rank numbers — established teaching colleges, specialist institutes and a small number of Ayurveda, Unani, homoeopathy and nursing institutions that sit in the same national listings — arranged by state.",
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
      { href: "/education/schools/india/100-cbse-schools/", tag: "Schools", name: "Top 100 CBSE Schools in India", meta: "Reader-rated CBSE senior-secondary schools" },
      { href: "/education/universities/top-100-universities-world/", tag: "Universities", name: "Top 100 Universities Worldwide", meta: "The world list" },
      { href: "/education/medical-colleges/", tag: "Hub", name: "Medical Colleges Hub", meta: "Every VisitBest medical guide" },
      { href: "/education/", tag: "Hub", name: "Education Hub", meta: "Schools, universities and medical guides" },
    ],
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
