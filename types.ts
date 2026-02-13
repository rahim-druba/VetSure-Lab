
export type Language = 'KK' | 'RU' | 'EN';

export type NewsCategoryKey = 'diagnosticUpdate' | 'companyNews' | 'clinicalArticle' | 'serviceUpdate';

export interface NewsArticle {
  id: string;
  titleKey: string;
  date: string;
  categoryKey: NewsCategoryKey;
  summaryKey: string;
  contentKey: string;
  image: string;
  slug: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: Record<Language, string>;
  path: string;
  children?: NavItem[];
}

export interface TeamMember {
  id: string;
  nameKey: string;
  titleKey: string;
  qualifications: string;
  specialtyKey: string;
  bioKey: string;
  image: string;
}

export interface ResourceItem {
  titleKey: string;
  descriptionKey: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  category: 'Forms' | 'Guides';
}
