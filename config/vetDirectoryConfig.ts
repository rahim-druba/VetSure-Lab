export interface VetDirectoryProfile {
  id: string;
  name: string;
  gender: 'male' | 'female';
  practice: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  specialty: string;
  degrees: string[];
  casesHandled: number;
  rating: number;
  reviews: { author: string; text: string; date: string }[];
  bio: string;
}

const MOCK_REVIEWS: { author: string; text: string; date: string }[][] = [
  [
    { author: 'Dr. K. S.', text: 'Excellent pathology interpretation. Fast turnaround.', date: '2024-01-15' },
    { author: 'A. M.', text: 'Very professional and thorough with complex cases.', date: '2024-02-03' },
    { author: 'Dr. N. T.', text: 'Clear reports, easy to discuss results.', date: '2023-12-20' },
  ],
  [
    { author: 'Dr. R. B.', text: 'Outstanding cytology expertise. Highly recommend.', date: '2024-01-28' },
    { author: 'S. K.', text: 'Always responsive and helpful with consultations.', date: '2024-02-10' },
    { author: 'Dr. O. Z.', text: 'Detailed analyses. Great communication.', date: '2023-11-05' },
  ],
  [
    { author: 'Dr. L. A.', text: 'Reliable and knowledgeable. Top-tier service.', date: '2024-02-01' },
    { author: 'M. P.', text: 'Excellent histology reviews. Very satisfied.', date: '2023-12-12' },
    { author: 'Dr. T. S.', text: 'Professional, accurate, timely.', date: '2024-01-08' },
  ],
  [
    { author: 'Dr. E. K.', text: 'Wonderful to work with. Clear explanations.', date: '2024-01-22' },
    { author: 'N. R.', text: 'Best pathology service we have used.', date: '2023-11-18' },
    { author: 'Dr. I. M.', text: 'Consistently excellent results and support.', date: '2024-02-05' },
  ],
  [
    { author: 'Dr. V. P.', text: 'Highly skilled. Great for equine cases.', date: '2024-01-30' },
    { author: 'K. L.', text: 'Very detailed reports. Very impressed.', date: '2023-12-28' },
    { author: 'Dr. Y. N.', text: 'Outstanding specialist. Highly recommend.', date: '2024-02-12' },
  ],
];

const pickReviews = (seed: number) => {
  const base = MOCK_REVIEWS[seed % MOCK_REVIEWS.length];
  const extra = MOCK_REVIEWS[(seed + 1) % MOCK_REVIEWS.length];
  return [...base, ...extra.slice(0, 2)].slice(0, 5);
};

const DEGREE_SETS = [
  ['BVSc', 'MSc', 'Dipl. ACVP'],
  ['DVM', 'PhD', 'Dipl. ECVCP'],
  ['BVSc', 'Dipl. ACVP'],
  ['DVM', 'MSc'],
  ['BVetMed', 'MRCVS', 'Dipl. ACVP'],
  ['DVM', 'PhD'],
  ['BVSc', 'DVSc'],
  ['DVM', 'Dipl. ECVP'],
  ['BVSc', 'CertAVP'],
  ['DVM', 'DACVP'],
];

export const VET_DIRECTORY: VetDirectoryProfile[] = [
  { id: '1', name: 'Nurzhan Akhmetov', gender: 'male', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'nurzhan@almatyvet.kz', specialty: 'Small animal surgery', degrees: ['BVSc', 'MSc', 'Dipl. ACVP'], casesHandled: 1240, rating: 4.8, reviews: pickReviews(0), bio: 'Dr. Nurzhan Akhmetov has over 15 years of experience in small animal surgery and clinical pathology. He completed his BVSc at Kazakh National Agrarian University and holds an MSc in Veterinary Pathology. A diplomat of the American College of Veterinary Pathologists, he specializes in surgical pathology and oncology.' },
  { id: '2', name: 'Aigerim Zhumabekova', gender: 'female', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'aigerim@almatyvet.kz', specialty: 'Clinical pathology', degrees: ['DVM', 'PhD', 'Dipl. ECVCP'], casesHandled: 890, rating: 4.9, reviews: pickReviews(1), bio: 'Dr. Aigerim Zhumabekova is a board-certified clinical pathologist with a PhD in comparative pathology. She leads the clinical pathology service at Almaty Vet Clinic and has published numerous papers on hematology and biochemical analysis in Central Asian species.' },
  { id: '3', name: 'Yerlan Saparbayev', gender: 'male', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'yerlan@astanavet.kz', specialty: 'General pathology', degrees: ['BVSc', 'Dipl. ACVP'], casesHandled: 1560, rating: 4.6, reviews: pickReviews(2), bio: 'Dr. Yerlan Saparbayev has extensive experience in both anatomic and clinical pathology. He trained in Kazakhstan and the UK, and now leads the pathology service at Astana Animal Health Center.' },
  { id: '4', name: 'Ainur Tulegenova', gender: 'female', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'ainur@astanavet.kz', specialty: 'Microbiology', degrees: ['DVM', 'MSc'], casesHandled: 720, rating: 4.7, reviews: pickReviews(3), bio: 'Dr. Ainur Tulegenova specializes in veterinary microbiology and infectious disease diagnostics. She oversees culture and sensitivity testing and provides consultation on antimicrobial therapy.' },
  { id: '5', name: 'Ruslan Beketov', gender: 'male', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'ruslan@shymkentpet.kz', specialty: 'Cytology', degrees: ['BVetMed', 'MRCVS', 'Dipl. ACVP'], casesHandled: 1340, rating: 4.5, reviews: pickReviews(4), bio: 'Dr. Ruslan Beketov is a cytology specialist with MRCVS and ACVP credentials. He has a strong interest in fine-needle aspirate interpretation and lymph node pathology.' },
  { id: '6', name: 'Zarina Imanbek', gender: 'female', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'zarina@shymkentpet.kz', specialty: 'Histology', degrees: ['DVM', 'PhD'], casesHandled: 980, rating: 4.8, reviews: pickReviews(0), bio: 'Dr. Zarina Imanbek holds a PhD in veterinary histopathology. She has particular expertise in dermatopathology and surgical margin evaluation.' },
  { id: '7', name: 'Bakytzhan Omarov', gender: 'male', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'bakyt@pethealth.kz', specialty: 'Clinical pathology', degrees: ['BVSc', 'DVSc'], casesHandled: 1100, rating: 4.4, reviews: pickReviews(1), bio: 'Dr. Bakytzhan Omarov completed his DVSc in clinical pathology and has worked in both private practice and referral settings. He focuses on hematology and biochemistry interpretation.' },
  { id: '8', name: 'Dinara Kozhamkulova', gender: 'female', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'dinara@pethealth.kz', specialty: 'Equine pathology', degrees: ['DVM', 'Dipl. ECVP'], casesHandled: 620, rating: 4.9, reviews: pickReviews(2), bio: 'Dr. Dinara Kozhamkulova is an equine pathology specialist with ECVP certification. She provides expert interpretation for equine hematology, biochemistry, and cytology.' },
  { id: '9', name: 'Murat Alimkulov', gender: 'male', practice: 'Veterinary Services of Kazakhstan', city: 'Almaty', address: 'Bogenbay Batyr 56, Almaty, Kazakhstan', phone: '+7 727 222 9988', email: 'murat@vetservices.kz', specialty: 'Livestock pathology', degrees: ['BVSc', 'CertAVP'], casesHandled: 1850, rating: 4.6, reviews: pickReviews(3), bio: 'Dr. Murat Alimkulov specializes in livestock and production animal pathology. He advises on herd health diagnostics and infectious disease monitoring.' },
  { id: '10', name: 'Saltanat Nurkenova', gender: 'female', practice: 'Veterinary Services of Kazakhstan', city: 'Almaty', address: 'Bogenbay Batyr 56, Almaty, Kazakhstan', phone: '+7 727 222 9988', email: 'saltanat@vetservices.kz', specialty: 'Avian pathology', degrees: ['DVM', 'DACVP'], casesHandled: 540, rating: 4.7, reviews: pickReviews(4), bio: 'Dr. Saltanat Nurkenova is a board-certified pathologist with a focus on avian and exotic species. She consults on poultry and companion bird diagnostics.' },
  { id: '11', name: 'Ayan Tolepbergen', gender: 'male', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'ayan@cavetgroup.kz', specialty: 'Oncology pathology', degrees: ['BVSc', 'MSc', 'Dipl. ACVP'], casesHandled: 1120, rating: 4.8, reviews: pickReviews(0), bio: 'Dr. Ayan Tolepbergen focuses on oncologic pathology and provides consultation for cancer diagnostics. He has trained at leading institutions in Europe and North America.' },
  { id: '12', name: 'Aliya Saparova', gender: 'female', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'aliya@cavetgroup.kz', specialty: 'Endocrine diagnostics', degrees: ['DVM', 'PhD'], casesHandled: 760, rating: 4.5, reviews: pickReviews(1), bio: 'Dr. Aliya Saparova has a PhD in endocrine pathology and specializes in hormone testing interpretation and thyroid diagnostics.' },
  { id: '13', name: 'Timur Akhmedov', gender: 'male', practice: 'Nur-Sultan Pet Clinic', city: 'Nur-Sultan', address: 'Kabanbay Batyr 34, Nur-Sultan, Kazakhstan', phone: '+7 7172 456 789', email: 'timur@nsvetclinic.kz', specialty: 'General pathology', degrees: ['BVSc', 'MSc'], casesHandled: 920, rating: 4.4, reviews: pickReviews(2), bio: 'Dr. Timur Akhmedov provides comprehensive pathology services for small animal practices in Nur-Sultan. He has a strong background in clinical chemistry and urinalysis.' },
  { id: '14', name: 'Laura Johnson', gender: 'female', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'laura@greenfieldvet.uk', specialty: 'Equine medicine', degrees: ['BVetMed', 'MRCVS', 'Dipl. ACVP'], casesHandled: 2100, rating: 4.9, reviews: pickReviews(3), bio: 'Dr. Laura Johnson is an internationally recognized equine pathologist with over 20 years of experience. She provides expert consultation for racehorses and sport horses.' },
  { id: '15', name: 'David Miller', gender: 'male', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'david@greenfieldvet.uk', specialty: 'Avian & exotic', degrees: ['DVM', 'DACVP'], casesHandled: 560, rating: 4.7, reviews: pickReviews(4), bio: 'Dr. David Miller specializes in avian and exotic animal pathology. He has published widely on reptile and bird pathology and provides consultation for zoo and wildlife cases.' },
  { id: '16', name: 'Sophia Lee', gender: 'female', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'sophia@pacvet.us', specialty: 'Pathology', degrees: ['DVM', 'PhD', 'Dipl. ACVP'], casesHandled: 3400, rating: 5.0, reviews: pickReviews(0), bio: 'Dr. Sophia Lee is a senior pathologist with a PhD and ACVP certification. She has extensive experience in both anatomic and clinical pathology and leads the pathology service at Pacific Vet Specialists.' },
  { id: '17', name: 'Michael Brown', gender: 'male', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'michael@pacvet.us', specialty: 'Dermatopathology', degrees: ['DVM', 'Dipl. ACVD'], casesHandled: 1280, rating: 4.8, reviews: pickReviews(1), bio: 'Dr. Michael Brown specializes in dermatopathology and provides expert interpretation for skin biopsies and ear cytology. He is board-certified in dermatology and pathology.' },
  { id: '18', name: 'Olga Kuznetsova', gender: 'female', practice: 'Eurasia Veterinary Center', city: 'Almaty', address: 'Abay St 67, Almaty, Kazakhstan', phone: '+7 727 333 4455', email: 'olga@eurasiavet.kz', specialty: 'Clinical pathology', degrees: ['DVM', 'MSc'], casesHandled: 1050, rating: 4.6, reviews: pickReviews(2), bio: 'Dr. Olga Kuznetsova has a broad background in clinical pathology and provides consultation for companion animal practices. She is fluent in Russian, English, and Kazakh.' },
  { id: '19', name: 'Askar Zhakenov', gender: 'male', practice: 'Eurasia Veterinary Center', city: 'Almaty', address: 'Abay St 67, Almaty, Kazakhstan', phone: '+7 727 333 4455', email: 'askar@eurasiavet.kz', specialty: 'Hematology', degrees: ['BVSc', 'Dipl. ECVCP'], casesHandled: 1380, rating: 4.5, reviews: pickReviews(3), bio: 'Dr. Askar Zhakenov is a hematology specialist with ECVCP certification. He focuses on CBC interpretation, coagulation testing, and bone marrow evaluation.' },
  { id: '20', name: 'Fatima Sharipova', gender: 'female', practice: 'East Kazakhstan Animal Care', city: 'Oskemen', address: 'Kunaev St 14, Oskemen, Kazakhstan', phone: '+7 7232 776 655', email: 'fatima@ekvet.kz', specialty: 'Regional pathology', degrees: ['DVM', 'MSc'], casesHandled: 890, rating: 4.7, reviews: pickReviews(4), bio: 'Dr. Fatima Sharipova provides pathology services for East Kazakhstan. She has expertise in both livestock and companion animal diagnostics and supports regional veterinary practices.' },
  { id: '21', name: 'Daniyar Kenzhebekov', gender: 'male', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'daniyar@almatyvet.kz', specialty: 'Immunology', degrees: ['DVM', 'PhD'], casesHandled: 650, rating: 4.6, reviews: pickReviews(0), bio: 'Dr. Daniyar Kenzhebekov has a PhD in veterinary immunology and provides serology and immunology consultation for VetSure Lab clients.' },
  { id: '22', name: 'Gulnara Sarsenbayeva', gender: 'female', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'gulnara@astanavet.kz', specialty: 'Cytology', degrees: ['BVSc', 'Dipl. ACVP'], casesHandled: 720, rating: 4.8, reviews: pickReviews(1), bio: 'Dr. Gulnara Sarsenbayeva specializes in cytology and fine-needle aspiration interpretation. She provides training for practitioners on sample collection techniques.' },
  { id: '23', name: 'Erbol Nurpeisov', gender: 'male', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'erbol@shymkentpet.kz', specialty: 'Parasitology', degrees: ['DVM', 'MSc'], casesHandled: 1150, rating: 4.5, reviews: pickReviews(2), bio: 'Dr. Erbol Nurpeisov focuses on parasitology and fecal diagnostics. He advises on parasite control programs for companion and production animals.' },
  { id: '24', name: 'Meruyert Kasymova', gender: 'female', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'meruyert@pethealth.kz', specialty: 'Molecular diagnostics', degrees: ['DVM', 'PhD'], casesHandled: 480, rating: 4.9, reviews: pickReviews(3), bio: 'Dr. Meruyert Kasymova specializes in molecular diagnostics and PCR interpretation. She has published on infectious disease detection in Central Asian species.' },
  { id: '25', name: 'Kanat Yessenov', gender: 'male', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'kanat@cavetgroup.kz', specialty: 'Nephrology', degrees: ['BVSc', 'Dipl. ACVIM'], casesHandled: 820, rating: 4.4, reviews: pickReviews(4), bio: 'Dr. Kanat Yessenov provides consultation on renal pathology and urinalysis interpretation. He works closely with internal medicine specialists on complex cases.' },
  { id: '26', name: 'Aruzhan Tastanbekova', gender: 'female', practice: 'Nur-Sultan Pet Clinic', city: 'Nur-Sultan', address: 'Kabanbay Batyr 34, Nur-Sultan, Kazakhstan', phone: '+7 7172 456 789', email: 'aruzhan@nsvetclinic.kz', specialty: 'Hepatology', degrees: ['DVM', 'MSc'], casesHandled: 590, rating: 4.7, reviews: pickReviews(0), bio: 'Dr. Aruzhan Tastanbekova specializes in liver pathology and biochemistry interpretation. She provides consultation for hepatic disease diagnostics.' },
  { id: '27', name: 'James Wilson', gender: 'male', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'james@greenfieldvet.uk', specialty: 'Cardiology pathology', degrees: ['BVetMed', 'MRCVS', 'Dipl. ACVP'], casesHandled: 410, rating: 4.6, reviews: pickReviews(1), bio: 'Dr. James Wilson provides cardiac pathology consultation and interpretation of cardiac biomarker testing. He has a special interest in feline cardiomyopathy.' },
  { id: '28', name: 'Emma Thompson', gender: 'female', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'emma@pacvet.us', specialty: 'Clinical pathology', degrees: ['DVM', 'Dipl. ACVP'], casesHandled: 1920, rating: 4.9, reviews: pickReviews(2), bio: 'Dr. Emma Thompson is a board-certified clinical pathologist with broad experience in hematology, cytology, and clinical chemistry. She mentors residents and provides CE to practitioners.' },
];

export const SPECIALTIES = [...new Set(VET_DIRECTORY.map((v) => v.specialty))].sort();

export const getVetImageUrl = (vet: VetDirectoryProfile, index: number): string => {
  const num = (index % 50) + 1;
  return vet.gender === 'male'
    ? `https://randomuser.me/api/portraits/men/${num}.jpg`
    : `https://randomuser.me/api/portraits/women/${num}.jpg`;
};
