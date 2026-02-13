import React, { useState, useContext, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, Eye, Filter } from 'lucide-react';
import { LanguageContext } from '../../App';
import { useAuth } from '../../context/AuthContext';
import { useSubmissions } from '../../context/SubmissionsContext';
import { useData } from '../../context/DataContext';
import { TRANSLATIONS, TEST_LABEL_KEYS } from '../../constants';
import type { SavedSubmission } from '../../types/submission';
import { computeInvoiceTotals } from '../../config/applicationConfig';
import InvoicePreview from '../../components/application/InvoicePreview';

const STATUS_OPTIONS: SavedSubmission['status'][] = ['Pending', 'In Progress', 'Completed'];

const MySubmissionsPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { user } = useAuth();
  const { getSubmissionsForUser, updateSubmissionStatus, getSubmissionById } = useSubmissions();
  const { registeredVets, labInfo } = useData();
  const submissions = getSubmissionsForUser(user?.id ?? null);

  const [searchParams] = useSearchParams();
  const viewFromUrl = searchParams.get('view');
  const [statusFilter, setStatusFilter] = useState<SavedSubmission['status'] | ''>('');
  const [dateSort, setDateSort] = useState<'newest' | 'oldest'>('newest');
  const [viewingId, setViewingId] = useState<string | null>(viewFromUrl);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (viewFromUrl) setViewingId(viewFromUrl);
  }, [viewFromUrl]);

  const filtered = submissions
    .filter((s) => !statusFilter || s.status === statusFilter)
    .sort((a, b) =>
      dateSort === 'newest'
        ? new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        : new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
    );

  const viewing = viewingId ? getSubmissionById(viewingId) : null;

  const handleDownloadPDF = async (
    formData: SavedSubmission['formData'],
    invoiceId: string
  ) => {
    const { generateInvoicePDF } = await import('../../utils/generateInvoicePDF');
    await generateInvoicePDF(formData, invoiceId, lang, {
      registeredVets: registeredVets.map((v) => ({ id: v.id, name: v.name })),
      labInfo,
    });
  };

  if (viewing) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setViewingId(null)}
          className="mb-3 text-[#1a3f71] text-sm font-medium hover:text-[#d5af34] flex items-center gap-1.5"
        >
          ← {TRANSLATIONS.goBack[lang]}
        </button>
        <InvoicePreview
          formData={viewing.formData}
          invoiceId={viewing.invoiceId}
          onGoBack={() => setViewingId(null)}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <h1 className="text-xl font-semibold text-[#1a3f71]">
          {TRANSLATIONS.mySubmissions[lang]}
        </h1>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Filter size={16} /> {TRANSLATIONS.filterByStatus[lang]}
          </button>
          <Link
            to="/application-submit"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1a3f71] text-white rounded-md text-sm font-semibold hover:bg-[#d5af34] hover:text-[#1a3f71] transition-colors"
          >
            + {TRANSLATIONS.bookTest[lang]}
          </Link>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white rounded-lg p-3 mb-4 border border-slate-200 flex flex-wrap gap-3">
          <div>
            <label className="text-xs font-black text-slate-400 uppercase block mb-1">
              {TRANSLATIONS.status[lang]}
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as SavedSubmission['status'] | '')}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium"
            >
              <option value="">{TRANSLATIONS.select[lang]}</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === 'Pending'
                    ? TRANSLATIONS.pending[lang]
                    : s === 'In Progress'
                    ? TRANSLATIONS.inProgress[lang]
                    : TRANSLATIONS.completed[lang]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-black text-slate-400 uppercase block mb-1">
              {TRANSLATIONS.submissionDate[lang]}
            </label>
            <select
              value={dateSort}
              onChange={(e) => setDateSort(e.target.value as 'newest' | 'oldest')}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.submissionId[lang]}
              </th>
              <th className="text-left py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.animalNameType[lang]}
              </th>
              <th className="text-left py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.testTypes[lang]}
              </th>
              <th className="text-left py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.submissionDate[lang]}
              </th>
              <th className="text-left py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.status[lang]}
              </th>
              <th className="text-right py-2.5 px-3 font-semibold text-[#1a3f71] uppercase text-xs">
                {TRANSLATIONS.viewDownloadInvoice[lang]}
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500 text-sm">
                  {TRANSLATIONS.noSubmissionsYet[lang]}
                  <Link to="/application-submit" className="block mt-2 text-[#1a3f71] font-bold">
                    {TRANSLATIONS.bookTest[lang]}
                  </Link>
                </td>
              </tr>
            ) : (
              filtered.map((s) => {
                const totals = computeInvoiceTotals(s.formData.testsRequested);
                const testLabels = s.formData.testsRequested
                  .map((t) => TRANSLATIONS[TEST_LABEL_KEYS[t.id]]?.[lang] ?? t.label)
                  .join(', ');
                return (
                  <tr
                    key={s.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50"
                  >
                    <td className="py-2.5 px-3 font-medium text-slate-800">{s.invoiceId}</td>
                    <td className="py-2.5 px-3">
                      <span className="font-medium text-slate-700">
                        {s.formData.animalInfo.species || '—'}
                      </span>
                      <span className="text-slate-500 text-xs block">
                        {s.formData.ownerDetails.ownerName}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 max-w-[200px] truncate" title={testLabels}>
                      {testLabels || '—'}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {new Date(s.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                          s.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : s.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            s.status === 'Completed'
                              ? 'bg-emerald-500'
                              : s.status === 'In Progress'
                              ? 'bg-amber-500'
                              : 'bg-slate-400'
                          }`}
                        />
                        {s.status === 'Pending'
                          ? TRANSLATIONS.pending[lang]
                          : s.status === 'In Progress'
                          ? TRANSLATIONS.inProgress[lang]
                          : TRANSLATIONS.completed[lang]}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setViewingId(s.id)}
                          className="p-2 text-[#1a3f71] hover:bg-slate-100 rounded-lg transition-colors"
                          title={TRANSLATIONS.viewDownloadInvoice[lang]}
                        >
                          <Eye size={16} />
                        </button>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handleDownloadPDF(s.formData, s.invoiceId);
                          }}
                          className="p-2 text-[#1a3f71] hover:bg-slate-100 rounded-lg transition-colors"
                          title={TRANSLATIONS.downloadInvoicePdf[lang]}
                        >
                          <Download size={16} />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MySubmissionsPage;
