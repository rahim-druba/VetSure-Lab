import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { VetDirectoryProfile } from '../config/vetDirectoryConfig';
import type { RegisteredVet } from '../config/applicationConfig';
import type { VetLabProject, GlobalArticle } from '../config/publicationsConfig';
import {
  REGISTERED_VETS,
  LAB_INFO,
  TESTS_WITH_PRICES,
  TEST_PACKAGES,
} from '../config/applicationConfig';
import { VET_DIRECTORY } from '../config/vetDirectoryConfig';
import { VETLAB_PROJECTS, GLOBAL_ARTICLES } from '../config/publicationsConfig';
import { RESOURCES, LAB_LOCATIONS, TEAM_MEMBERS, NEWS_ARTICLES } from '../constants';
import type { ResourceItem, TeamMember, NewsArticle } from '../types';

interface LabLocation {
  city: string;
  address: string;
  phone: string;
  typeKey: string;
  image: string;
}

export interface LabInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  tollFree?: string;
  email: string;
  website: string;
}

export interface TestItem {
  id: string;
  label: string;
  price: number;
  tooltip?: string;
}

export interface TestPackage {
  id: string;
  label: string;
  testIds: readonly string[];
  price: number;
  tooltip?: string;
}

export interface JobListing {
  id: string;
  titleKey: string;
  location: string;
  typeKey: string;
}

interface DataContextValue {
  loading: boolean;
  registeredVets: RegisteredVet[];
  vetDirectory: VetDirectoryProfile[];
  vetlabProjects: VetLabProject[];
  globalArticles: GlobalArticle[];
  vetlabNews: NewsArticle[];
  resources: ResourceItem[];
  labLocations: LabLocation[];
  teamMembers: TeamMember[];
  labInfo: LabInfo | null;
  testsWithPrices: TestItem[];
  testPackages: TestPackage[];
  jobListings: JobListing[];
  specialties: string[];
  citiesFromDirectory: string[];
  refreshData: () => Promise<void>;
}

const defaultLabInfo: LabInfo = {
  name: LAB_INFO.name,
  tagline: LAB_INFO.tagline,
  address: LAB_INFO.address,
  city: LAB_INFO.city,
  country: LAB_INFO.country,
  phone: LAB_INFO.phone,
  tollFree: LAB_INFO.tollFree,
  email: LAB_INFO.email,
  website: LAB_INFO.website,
};

export const DataContext = createContext<DataContextValue>({
  loading: false,
  registeredVets: REGISTERED_VETS,
  vetDirectory: VET_DIRECTORY,
  vetlabProjects: VETLAB_PROJECTS,
  globalArticles: GLOBAL_ARTICLES,
  vetlabNews: NEWS_ARTICLES,
  resources: RESOURCES,
  labLocations: LAB_LOCATIONS,
  teamMembers: TEAM_MEMBERS,
  labInfo: defaultLabInfo,
  testsWithPrices: TESTS_WITH_PRICES as TestItem[],
  testPackages: TEST_PACKAGES as TestPackage[],
  jobListings: [],
  specialties: [],
  citiesFromDirectory: [],
  refreshData: async () => {},
});

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [registeredVets, setRegisteredVets] = useState<RegisteredVet[]>(REGISTERED_VETS);
  const [vetDirectory, setVetDirectory] = useState<VetDirectoryProfile[]>(VET_DIRECTORY);
  const [vetlabProjects, setVetlabProjects] = useState<VetLabProject[]>(VETLAB_PROJECTS);
  const [globalArticles, setGlobalArticles] = useState<GlobalArticle[]>(GLOBAL_ARTICLES);
  const [vetlabNews, setVetlabNews] = useState<NewsArticle[]>(NEWS_ARTICLES);
  const [resources, setResources] = useState<ResourceItem[]>(RESOURCES);
  const [labLocations, setLabLocations] = useState<LabLocation[]>(LAB_LOCATIONS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [labInfo, setLabInfo] = useState<LabInfo | null>(defaultLabInfo);
  const [testsWithPrices, setTestsWithPrices] = useState<TestItem[]>(TESTS_WITH_PRICES as TestItem[]);
  const [testPackages, setTestPackages] = useState<TestPackage[]>(TEST_PACKAGES as TestPackage[]);
  const [jobListings, setJobListings] = useState<JobListing[]>([]);

  const specialties = React.useMemo(() => [...new Set(vetDirectory.map((v) => v.specialty))].sort(), [vetDirectory]);
  const citiesFromDirectory = React.useMemo(() => [...new Set(vetDirectory.map((v) => v.city))].sort(), [vetDirectory]);

  const refreshData = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [
        { data: rv },
        { data: vd },
        { data: reviews },
        { data: vp },
        { data: ga },
        { data: vn },
        { data: res },
        { data: loc },
        { data: tm },
        { data: li },
        { data: tc },
        { data: tp },
        { data: jl },
      ] = await Promise.all([
        supabase.from('registered_vets').select('*'),
        supabase.from('vet_directory').select('*'),
        supabase.from('vet_directory_reviews').select('*'),
        supabase.from('vetlab_projects').select('*').order('year', { ascending: false }),
        supabase.from('global_articles').select('*').order('year', { ascending: false }),
        supabase.from('vetlab_news').select('*'),
        supabase.from('vetlab_resources').select('*'),
        supabase.from('vetlab_locations').select('*'),
        supabase.from('vetlab_team').select('*'),
        supabase.from('lab_info').select('*').limit(1),
        supabase.from('test_catalog').select('*'),
        supabase.from('test_packages').select('*'),
        supabase.from('job_listings').select('*'),
      ]);

      if (rv?.length) {
        setRegisteredVets(rv.map((r) => ({
          id: r.id,
          name: r.name,
          practice: r.practice,
          city: r.city,
          address: r.address,
          phone: r.phone,
          email: r.email,
          specialty: r.specialty ?? undefined,
          casesHandled: r.cases_handled ?? undefined,
        })));
      }
      if (vd?.length && reviews) {
        const reviewMap = (reviews as { vet_id: string; author: string; text: string; date: string }[]).reduce(
          (acc, r) => {
            if (!acc[r.vet_id]) acc[r.vet_id] = [];
            acc[r.vet_id].push({ author: r.author, text: r.text, date: r.date });
            return acc;
          },
          {} as Record<string, { author: string; text: string; date: string }[]>
        );
        setVetDirectory(
          vd.map((v) => ({
            id: v.id,
            name: v.name,
            gender: v.gender as 'male' | 'female',
            practice: v.practice,
            city: v.city,
            address: v.address,
            phone: v.phone,
            email: v.email,
            specialty: v.specialty,
            degrees: Array.isArray(v.degrees) ? v.degrees : [],
            casesHandled: v.cases_handled ?? 0,
            rating: Number(v.rating) ?? 0,
            reviews: reviewMap[v.id] ?? [],
            bio: v.bio ?? '',
          }))
        );
      }
      if (vp?.length) setVetlabProjects(vp as VetLabProject[]);
      if (ga?.length) setGlobalArticles(ga as GlobalArticle[]);
      if (vn?.length) {
        setVetlabNews(
          vn.map((n) => ({
            id: n.id,
            titleKey: n.title_key,
            date: n.date,
            categoryKey: n.category_key,
            summaryKey: n.summary_key,
            contentKey: n.content_key,
            image: n.image,
            slug: n.slug,
          })) as NewsArticle[]
        );
      }
      if (res?.length) {
        setResources(
          res.map((r) => ({
            titleKey: r.title_key,
            descriptionKey: r.description_key,
            fileType: r.file_type,
            category: r.category,
          })) as ResourceItem[]
        );
      }
      if (loc?.length) {
        setLabLocations(
          loc.map((l) => ({
            city: l.city,
            address: l.address,
            phone: l.phone,
            typeKey: l.type_key,
            image: l.image,
          })) as LabLocation[]
        );
      }
      if (tm?.length) {
        setTeamMembers(
          tm.map((m) => ({
            id: m.id,
            nameKey: m.name_key,
            titleKey: m.title_key,
            qualifications: m.qualifications,
            specialtyKey: m.specialty_key,
            bioKey: m.bio_key,
            image: m.image,
          })) as TeamMember[]
        );
      }
      if (li?.length) {
        const l = li[0];
        setLabInfo({
          name: l.name,
          tagline: l.tagline,
          address: l.address,
          city: l.city,
          country: l.country,
          phone: l.phone,
          tollFree: l.toll_free ?? undefined,
          email: l.email,
          website: l.website,
        });
      }
      if (tc?.length) {
        setTestsWithPrices(
          tc.map((t) => ({
            id: t.id,
            label: t.label,
            price: t.price,
            tooltip: t.tooltip ?? undefined,
          }))
        );
      }
      if (tp?.length) {
        setTestPackages(
          tp.map((t) => ({
            id: t.id,
            label: t.label,
            testIds: Array.isArray(t.test_ids) ? t.test_ids : [],
            price: t.price,
            tooltip: t.tooltip ?? undefined,
          }))
        );
      }
      if (jl?.length) {
        setJobListings(
          jl.map((j) => ({
            id: j.id,
            titleKey: j.title_key,
            location: j.location,
            typeKey: j.type_key,
          }))
        );
      }
    } catch (_) {}
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const value: DataContextValue = {
    loading,
    registeredVets,
    vetDirectory,
    vetlabProjects,
    globalArticles,
    vetlabNews,
    resources,
    labLocations,
    teamMembers,
    labInfo,
    testsWithPrices,
    testPackages,
    jobListings,
    specialties,
    citiesFromDirectory,
    refreshData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
