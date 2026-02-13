import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSubmissions } from '../../context/SubmissionsContext';
import { LanguageContext } from '../../App';
import { TRANSLATIONS } from '../../constants';
import { computeInvoiceTotals } from '../../config/applicationConfig';

const InvoicesPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { user } = useAuth();
  const { getSubmissionsForUser } = useSubmissions();
  const submissions = getSubmissionsForUser(user?.id ?? null).filter((s) => s.invoiceId);

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-xl font-semibold text-[#1a3f71] mb-5">
        {TRANSLATIONS.invoices[lang]}
      </h1>

      {submissions.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center border border-slate-200">
          <p className="text-slate-500 text-sm mb-3">{TRANSLATIONS.noSubmissionsYet[lang]}</p>
          <Link
            to="/application-submit"
            className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#d5af34] text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors"
          >
            {TRANSLATIONS.bookTest[lang]}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((s) => {
            const totals = computeInvoiceTotals(s.formData.testsRequested);
            return (
              <Link
                key={s.id}
                to={`/dashboard/submissions?view=${s.id}`}
                className="block bg-white rounded-lg p-4 border border-slate-200 hover:border-[#d5af34] hover:shadow transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#1a3f71] text-sm">{s.invoiceId}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {s.formData.ownerDetails.ownerName} · {s.formData.animalInfo.species || '—'}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-semibold text-[#1a3f71] text-base">
                      {totals.grandTotal.toLocaleString()} KZT
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(s.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default InvoicesPage;
