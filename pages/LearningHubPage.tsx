
import React, { useContext } from 'react';
import { BookOpen, Video, FileText, Award, ArrowRight } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';

const LearningHubPage = () => {
  const { lang } = useContext(LanguageContext);

  const courses = [
    { title: TRANSLATIONS.courseCytologyFundamentals[lang], type: TRANSLATIONS.videoCourse[lang], duration: '5 mins', category: TRANSLATIONS.cpdAccredited[lang], youtubeUrl: 'https://www.youtube.com/watch?v=boiFMdD9Nuw' },
    { title: TRANSLATIONS.courseEndocrineCaseStudies[lang], type: TRANSLATIONS.interactiveCase[lang], duration: '25 mins', category: TRANSLATIONS.clinicalPractice[lang], youtubeUrl: 'https://www.youtube.com/watch?v=lzjSGHRQqjs' },
    { title: TRANSLATIONS.courseSampleCollectionMasterclass[lang], type: TRANSLATIONS.technicalGuide[lang], duration: '12 mins', category: TRANSLATIONS.labSkills[lang], youtubeUrl: 'https://www.youtube.com/watch?v=uYyh3DIQ91c' }
  ];

  return (
    <div className="bg-[#f4f7fa] min-h-screen animate-in fade-in duration-500">
      {/* Hero Header */}
      <section className="relative min-h-[200px] sm:min-h-[240px] lg:min-h-[280px] flex items-center overflow-hidden">
        <img 
          src="/a-high-quality-realistic-photograph-of-a-professio.jpeg" 
          alt="Clinical learning and professional development" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left">
          <h1 className="text-xl md:text-2xl font-semibold mb-4 tracking-tight">{TRANSLATIONS.learningHubPageTitle[lang]}</h1>
          <p className="text-sm md:text-base text-slate-200 max-w-2xl font-light leading-relaxed">
            {TRANSLATIONS.learningHubPageSub[lang]}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[#1a3f71]">{TRANSLATIONS.featuredCourses[lang]}</h2>
              <div className="grid grid-cols-1 gap-4">
                {courses.map((course, i) => (
                  <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow transition-all flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 group">
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-[#1a3f71] group-hover:bg-[#d5af34] transition-colors shrink-0">
                        <Video size={18} />
                      </div>
                      <div>
                        <span className="text-[#d5af34] text-[10px] font-semibold uppercase tracking-wide">{course.category}</span>
                        <h3 className="text-sm font-semibold text-[#1a3f71] mt-0.5">{course.title}</h3>
                        <p className="text-slate-400 text-xs font-medium flex items-center gap-1.5 mt-1">
                           {course.type} • {course.duration}
                        </p>
                      </div>
                    </div>
                    <a href={course.youtubeUrl} target="_blank" rel="noopener noreferrer" className="bg-[#1a3f71] text-white px-4 py-2 rounded-md font-semibold text-xs hover:bg-[#d5af34] transition-all flex items-center justify-center gap-1.5 w-full md:w-auto shrink-0">
                      {TRANSLATIONS.start[lang]} <ArrowRight size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-[#1a3f71] text-white p-5 rounded-lg shadow relative overflow-hidden">
              <Award className="absolute -right-4 -bottom-4 opacity-10" size={80} />
              <h3 className="text-base font-semibold mb-2">{TRANSLATIONS.cpdCertification[lang]}</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-4 font-light">
                {TRANSLATIONS.cpdCertificationPara[lang]}
              </p>
              <button className="w-full bg-[#d5af34] text-white font-semibold py-2.5 rounded-md text-xs hover:bg-white hover:text-[#1a3f71] transition-all">
                {TRANSLATIONS.accessPortal[lang]}
              </button>
            </div>

            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <h3 className="text-base font-semibold text-[#1a3f71] mb-4">{TRANSLATIONS.quickResources[lang]}</h3>
              <div className="space-y-2">
                {[
                  { title: TRANSLATIONS.slidePrepGuide[lang], icon: <FileText size={16} /> },
                  { title: TRANSLATIONS.resultInterpretation[lang], icon: <BookOpen size={16} /> },
                  { title: TRANSLATIONS.webinarArchives[lang], icon: <Video size={16} /> }
                ].map((res, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg hover:bg-[#d5af34]/10 transition-colors cursor-pointer group">
                    <span className="text-[#d5af34] group-hover:scale-105 transition-transform shrink-0">{res.icon}</span>
                    <span className="text-xs font-medium text-[#1a3f71]">{res.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningHubPage;
