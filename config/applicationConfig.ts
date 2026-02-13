export interface RegisteredVet {
  id: string;
  name: string;
  practice: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  specialty?: string;
  casesHandled?: number;
}

export const CITIES = ['Almaty', 'Nur-Sultan', 'Shymkent', 'Oskemen', 'London', 'San Diego'] as const;

export const REGISTERED_VETS: RegisteredVet[] = [
  { id: '1', name: 'Nurzhan Akhmetov', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'nurzhan@almatyvet.kz', specialty: 'Small animal surgery', casesHandled: 1240 },
  { id: '2', name: 'Aigerim Zhumabekova', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'aigerim@almatyvet.kz', specialty: 'Clinical pathology', casesHandled: 890 },
  { id: '3', name: 'Yerlan Saparbayev', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'yerlan@astanavet.kz' },
  { id: '4', name: 'Ainur Tulegenova', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'ainur@astanavet.kz' },
  { id: '5', name: 'Ruslan Beketov', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'ruslan@shymkentpet.kz' },
  { id: '6', name: 'Zarina Imanbek', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'zarina@shymkentpet.kz' },
  { id: '7', name: 'Bakytzhan Omarov', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'bakyt@pethealth.kz' },
  { id: '8', name: 'Dinara Kozhamkulova', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'dinara@pethealth.kz' },
  { id: '9', name: 'Murat Alimkulov', practice: 'Veterinary Services of Kazakhstan', city: 'Almaty', address: 'Bogenbay Batyr 56, Almaty, Kazakhstan', phone: '+7 727 222 9988', email: 'murat@vetservices.kz' },
  { id: '10', name: 'Saltanat Nurkenova', practice: 'Veterinary Services of Kazakhstan', city: 'Almaty', address: 'Bogenbay Batyr 56, Almaty, Kazakhstan', phone: '+7 727 222 9988', email: 'saltanat@vetservices.kz' },
  { id: '11', name: 'Ayan Tolepbergen', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'ayan@cavetgroup.kz' },
  { id: '12', name: 'Aliya Saparova', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'aliya@cavetgroup.kz' },
  { id: '13', name: 'Timur Akhmedov', practice: 'Nur-Sultan Pet Clinic', city: 'Nur-Sultan', address: 'Kabanbay Batyr 34, Nur-Sultan, Kazakhstan', phone: '+7 7172 456 789', email: 'timur@nsvetclinic.kz' },
  { id: '14', name: 'Laura Johnson', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'laura@greenfieldvet.uk', specialty: 'Equine medicine', casesHandled: 2100 },
  { id: '15', name: 'David Miller', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'david@greenfieldvet.uk', specialty: 'Avian & exotic', casesHandled: 560 },
  { id: '16', name: 'Sophia Lee', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'sophia@pacvet.us', specialty: 'Pathology', casesHandled: 3400 },
  { id: '17', name: 'Michael Brown', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'michael@pacvet.us' },
  { id: '18', name: 'Olga Kuznetsova', practice: 'Eurasia Veterinary Center', city: 'Almaty', address: 'Abay St 67, Almaty, Kazakhstan', phone: '+7 727 333 4455', email: 'olga@eurasiavet.kz' },
  { id: '19', name: 'Askar Zhakenov', practice: 'Eurasia Veterinary Center', city: 'Almaty', address: 'Abay St 67, Almaty, Kazakhstan', phone: '+7 727 333 4455', email: 'askar@eurasiavet.kz' },
  { id: '20', name: 'Fatima Sharipova', practice: 'East Kazakhstan Animal Care', city: 'Oskemen', address: 'Kunaev St 14, Oskemen, Kazakhstan', phone: '+7 7232 776 655', email: 'fatima@ekvet.kz' },
  { id: '21', name: 'Daniyar Kenzhebekov', practice: 'Almaty Vet Clinic', city: 'Almaty', address: 'Dostyk Ave 12, Almaty, Kazakhstan', phone: '+7 727 123 4567', email: 'daniyar@almatyvet.kz' },
  { id: '22', name: 'Gulnara Sarsenbayeva', practice: 'Astana Animal Health Center', city: 'Nur-Sultan', address: 'Tauelsizdik Blvd 45, Nur-Sultan, Kazakhstan', phone: '+7 7172 890 234', email: 'gulnara@astanavet.kz' },
  { id: '23', name: 'Erbol Nurpeisov', practice: 'Shymkent Pet Care', city: 'Shymkent', address: 'Abay St 78, Shymkent, Kazakhstan', phone: '+7 7252 432 891', email: 'erbol@shymkentpet.kz' },
  { id: '24', name: 'Meruyert Kasymova', practice: 'Pet Health Center', city: 'Almaty', address: 'Karasai Batyr St 23, Almaty, Kazakhstan', phone: '+7 727 555 3344', email: 'meruyert@pethealth.kz' },
  { id: '25', name: 'Kanat Yessenov', practice: 'Central Asia Vet Group', city: 'Almaty', address: 'Abay Avenue 101, Almaty, Kazakhstan', phone: '+7 727 888 1122', email: 'kanat@cavetgroup.kz' },
  { id: '26', name: 'Aruzhan Tastanbekova', practice: 'Nur-Sultan Pet Clinic', city: 'Nur-Sultan', address: 'Kabanbay Batyr 34, Nur-Sultan, Kazakhstan', phone: '+7 7172 456 789', email: 'aruzhan@nsvetclinic.kz' },
  { id: '27', name: 'James Wilson', practice: 'Greenfield Animal Hospital', city: 'London', address: '230 Greenfield Rd, London, UK', phone: '+44 20 7946 0918', email: 'james@greenfieldvet.uk' },
  { id: '28', name: 'Emma Thompson', practice: 'Pacific Vet Specialists', city: 'San Diego', address: '815 Ocean Ave, San Diego, USA', phone: '+1 619 555 2345', email: 'emma@pacvet.us' },
];

export const getPracticesByCity = (city: string) => {
  const vetsInCity = city ? REGISTERED_VETS.filter((v) => v.city === city) : REGISTERED_VETS;
  return [...new Set(vetsInCity.map((v) => v.practice))].sort();
};

export const getVetsByPractice = (practice: string) =>
  REGISTERED_VETS.filter((v) => v.practice === practice);

export const getVetsFiltered = (city?: string, practice?: string): RegisteredVet[] => {
  let v = REGISTERED_VETS;
  if (city) v = v.filter((x) => x.city === city);
  if (practice) v = v.filter((x) => x.practice === practice);
  return v;
};

export const getCityByPractice = (practice: string): string => {
  const vet = REGISTERED_VETS.find((v) => v.practice === practice);
  return vet?.city ?? '';
};

export const LAB_INFO = {
  name: 'VetSure Lab',
  tagline: 'Professional Veterinary Pathology',
  address: 'Dostyk Ave 105, Medeu District',
  city: 'Almaty',
  country: 'Kazakhstan',
  phone: '+7 727 123 4567',
  tollFree: '0800 838 728',
  email: 'info@vetsurelab.com',
  website: 'www.vetsurelab.com',
};

export const SAMPLE_TYPES = [
  { id: 'bloodEdta', label: 'Blood EDTA' },
  { id: 'bloodPlain', label: 'Blood Plain' },
  { id: 'urine', label: 'Urine' },
  { id: 'faeces', label: 'Faeces' },
  { id: 'swab', label: 'Swab' },
  { id: 'tissueFormalin', label: 'Tissue Formalin' },
  { id: 'slides', label: 'Slides' },
] as const;

export const SPECIES = ['Dog', 'Cat', 'Equine', 'Bovine', 'Ovine', 'Caprine', 'Porcine', 'Avian', 'Exotic', 'Other'];

export const SEX_OPTIONS = ['Male', 'Female', 'Unknown'];

export const REPRODUCTIVE_STATUS = ['Intact', 'Neutered', 'Spayed', 'Unknown'];

export const URGENCY_OPTIONS = ['Routine', 'Urgent'];

export const TESTS_WITH_PRICES = [
  { id: 'hematology', label: 'Hematology Profile', price: 3000, tooltip: 'CBC, differential, and blood cell analysis. Essential for anemia, infection, and clotting disorders.' },
  { id: 'biochemistry', label: 'Biochemistry Profile', price: 4000, tooltip: 'Liver, kidney, electrolytes, glucose. Evaluates organ function and metabolic status.' },
  { id: 'pcr', label: 'PCR Test', price: 6000, tooltip: 'Molecular detection of pathogens. High sensitivity for infectious disease diagnosis.' },
  { id: 'culture', label: 'Culture and Sensitivity', price: 5000, tooltip: 'Bacterial/fungal growth and antibiotic susceptibility. Guides targeted treatment.' },
  { id: 'histology', label: 'Histology', price: 5500, tooltip: 'Tissue examination for diagnosis of neoplasia, inflammation, and structural disease.' },
  { id: 'cytology', label: 'Cytology', price: 3500, tooltip: 'Cell evaluation from aspirates or smears. Rapid assessment of masses and fluids.' },
  { id: 'serology', label: 'Serology', price: 3800, tooltip: 'Antibody/antigen detection for infectious diseases and immune status.' },
  { id: 'hormone', label: 'Hormone Testing', price: 5500, tooltip: 'Thyroid, adrenal, and reproductive hormones. Endocrine disorder diagnosis.' },
] as const;

export const TEST_PACKAGES = [
  { id: 'basic_blood', label: 'Basic Blood Tests', testIds: ['hematology', 'biochemistry'] as const, price: 6000, tooltip: 'Hematology + Biochemistry combined. Saves 1,000 KZT.' },
] as const;

export const BUNDLE_DISCOUNT_THRESHOLD = 3;
export const BUNDLE_DISCOUNT_PERCENT = 7.5;

export interface InvoiceTotals {
  subtotal: number;
  packageDiscount: number;
  bundleDiscount: number;
  tax: number;
  grandTotal: number;
  hasPackageDiscount: boolean;
  hasBundleDiscount: boolean;
}

export const computeInvoiceTotals = (
  tests: { id: string; label: string; price: number; quantity: number }[]
): InvoiceTotals => {
  const subtotal = tests.reduce((s, t) => s + t.price * t.quantity, 0);
  let packageDiscount = 0;
  for (const pkg of TEST_PACKAGES) {
    const hemaLine = tests.find((t) => t.id === 'hematology');
    const bioLine = tests.find((t) => t.id === 'biochemistry');
    if (pkg.id === 'basic_blood' && hemaLine && bioLine) {
      const pairs = Math.min(hemaLine.quantity, bioLine.quantity);
      const regularPair = hemaLine.price + bioLine.price;
      packageDiscount += pairs * (regularPair - pkg.price);
    }
  }
  const afterPackage = subtotal - packageDiscount;
  const uniqueCount = tests.length;
  const bundleDiscount = uniqueCount >= BUNDLE_DISCOUNT_THRESHOLD
    ? Math.round(afterPackage * (BUNDLE_DISCOUNT_PERCENT / 100))
    : 0;
  const afterBundle = afterPackage - bundleDiscount;
  const tax = 0;
  const grandTotal = afterBundle + tax;
  return {
    subtotal,
    packageDiscount,
    bundleDiscount,
    tax,
    grandTotal,
    hasPackageDiscount: packageDiscount > 0,
    hasBundleDiscount: bundleDiscount > 0,
  };
};
