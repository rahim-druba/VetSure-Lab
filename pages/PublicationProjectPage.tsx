import React, { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';

const PublicationProjectPage = () => {
  const { lang } = useContext(LanguageContext);
  const { id } = useParams();
  const { vetlabProjects } = useData();
  const project = vetlabProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="bg-[#f4f7fa] min-h-screen py-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-black text-[#1a3f71] uppercase mb-4">
            {TRANSLATIONS.noPublicationsFound[lang]}
          </h1>
          <Link
            to="/publications"
            className="text-[#1a3f71] hover:text-[#d5af34] font-bold"
          >
            ← {TRANSLATIONS.goBack[lang]}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f7fa] min-h-screen py-8 animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/publications"
          className="inline-flex items-center gap-1.5 text-[#1a3f71] hover:text-[#d5af34] text-sm font-medium mb-6 transition-colors"
        >
          <ChevronLeft size={16} /> {TRANSLATIONS.goBack[lang]}
        </Link>

        <article className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={project.imageUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              <span className="bg-[#1a3f71] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                {TRANSLATIONS.vetlabBadge[lang]}
              </span>
              <span
                className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                  project.status === 'Done'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {project.status === 'Done'
                  ? TRANSLATIONS.done[lang]
                  : TRANSLATIONS.ongoing[lang]}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-1">{project.year}</p>
            <h1 className="text-xl md:text-2xl font-semibold text-[#1a3f71] mb-4 tracking-tight">
              {TRANSLATIONS[project.titleKey as keyof typeof TRANSLATIONS]?.[lang] ?? project.titleKey}
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed">{TRANSLATIONS[project.briefKey as keyof typeof TRANSLATIONS]?.[lang] ?? project.briefKey}</p>
            <p className="mt-4 text-xs text-slate-500">
              {lang === 'EN'
                ? 'This is a mock project detail page. In production, full methodology, results, and publication links would appear here.'
                : lang === 'KK'
                ? 'Бұл жобаның толық мәліметтері. Өндірісте толық әдістеме, нәтижелер және жарияланым сілтемелері осында пайда болады.'
                : 'Это страница с деталями проекта. В продакшене здесь будут полная методология, результаты и ссылки на публикации.'}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default PublicationProjectPage;
