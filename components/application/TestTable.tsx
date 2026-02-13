import React from 'react';
import type { Language } from '../../types';
import type { InvoiceTotals } from '../../config/applicationConfig';
import { BUNDLE_DISCOUNT_PERCENT } from '../../config/applicationConfig';
import { TRANSLATIONS, TEST_LABEL_KEYS } from '../../constants';

interface TestTableProps {
  tests: { id: string; label: string; price: number; quantity: number }[];
  totals: InvoiceTotals;
  lang: Language;
}

const TestTable: React.FC<TestTableProps> = ({ tests, totals, lang }) => {
  return (
    <div className="overflow-x-auto border border-slate-200 rounded-lg">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.test[lang]}</th>
            <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.unitPriceKzt[lang]}</th>
            <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.quantity[lang]}</th>
            <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-slate-200">{TRANSLATIONS.lineTotalKzt[lang]}</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((t) => (
            <tr key={t.id} className="border-b border-slate-200 last:border-b-0">
              <td className="py-3 px-4 font-medium text-slate-700 border-r border-slate-200">{(TEST_LABEL_KEYS[t.id] ? TRANSLATIONS[TEST_LABEL_KEYS[t.id]][lang] : t.label)}</td>
              <td className="py-3 px-4 text-right font-bold text-slate-700 border-r border-slate-200">{t.price.toLocaleString()}</td>
              <td className="py-3 px-4 text-right font-bold text-slate-700 border-r border-slate-200">{t.quantity}</td>
              <td className="py-3 px-4 text-right font-bold text-slate-700">{(t.price * t.quantity).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 flex flex-col items-end gap-2">
        <div className="flex justify-end gap-8 w-full max-w-xs">
          <span className="font-bold text-slate-600">{TRANSLATIONS.subtotal[lang]}</span>
          <span className="font-bold text-slate-700">{totals.subtotal.toLocaleString()} KZT</span>
        </div>
        {totals.hasPackageDiscount && (
          <div className="flex justify-end gap-8 w-full max-w-xs text-emerald-600">
            <span className="font-bold">{TRANSLATIONS.packageDiscount[lang]}</span>
            <span className="font-bold">−{totals.packageDiscount.toLocaleString()} KZT</span>
          </div>
        )}
        {totals.hasBundleDiscount && (
          <div className="flex justify-end gap-8 w-full max-w-xs text-emerald-600">
            <span className="font-bold">{TRANSLATIONS.bundleDiscount[lang]} ({BUNDLE_DISCOUNT_PERCENT}%)</span>
            <span className="font-bold">−{totals.bundleDiscount.toLocaleString()} KZT</span>
          </div>
        )}
        {totals.tax > 0 && (
          <div className="flex justify-end gap-8 w-full max-w-xs">
            <span className="font-bold text-slate-600">{TRANSLATIONS.tax[lang]}</span>
            <span className="font-bold text-slate-700">{totals.tax.toLocaleString()} KZT</span>
          </div>
        )}
        <div className="flex justify-end gap-8 w-full max-w-xs pt-2 border-t-2 border-slate-200">
          <span className="font-black text-[#1a3f71]">{TRANSLATIONS.grandTotal[lang]}</span>
          <span className="font-black text-[#1a3f71]">{totals.grandTotal.toLocaleString()} KZT</span>
        </div>
      </div>
    </div>
  );
};

export default TestTable;
