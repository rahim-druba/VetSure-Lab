import React, { useState, useEffect, useContext } from 'react';
import { MessageSquare, FileText, Package, RefreshCw } from 'lucide-react';
import { LanguageContext } from '../../App';
import { TRANSLATIONS } from '../../constants';
import { supabase } from '../../lib/supabase';

interface ContactRow {
  id: string;
  full_name: string;
  clinic_name: string | null;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  created_at: string;
}

interface PriceListRow {
  id: string;
  full_name: string;
  clinic: string;
  email: string;
  message: string | null;
  created_at: string;
}

interface SupplyOrderRow {
  id: string;
  clinic_account: string | null;
  clinic_name: string;
  created_at: string;
  items?: { item_name: string; quantity: number }[];
}

const FormInboxPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const [contacts, setContacts] = useState<ContactRow[]>([]);
  const [priceRequests, setPriceRequests] = useState<PriceListRow[]>([]);
  const [supplyOrders, setSupplyOrders] = useState<SupplyOrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [cRes, pRes, sRes] = await Promise.all([
        supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }).limit(20),
        supabase.from('price_list_requests').select('*').order('created_at', { ascending: false }).limit(20),
        supabase.from('supply_orders').select('*').order('created_at', { ascending: false }).limit(20),
      ]);
      if (cRes.error) throw cRes.error;
      if (pRes.error) throw pRes.error;
      if (sRes.error) throw sRes.error;
      setContacts((cRes.data ?? []) as ContactRow[]);
      setPriceRequests((pRes.data ?? []) as PriceListRow[]);
      const orders = (sRes.data ?? []) as SupplyOrderRow[];
      const itemRes = await supabase
        .from('supply_order_items')
        .select('order_id, item_name, quantity')
        .in('order_id', orders.map((o) => o.id));
      const itemsByOrder = new Map<string, { item_name: string; quantity: number }[]>();
      (itemRes.data ?? []).forEach((r: { order_id: string; item_name: string; quantity: number }) => {
        const list = itemsByOrder.get(r.order_id) ?? [];
        list.push({ item_name: r.item_name, quantity: r.quantity });
        itemsByOrder.set(r.order_id, list);
      });
      setSupplyOrders(orders.map((o) => ({ ...o, items: itemsByOrder.get(o.id) ?? [] })));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw className="animate-spin text-[#1a3f71]" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <h1 className="text-xl font-semibold text-[#1a3f71]">
          {TRANSLATIONS.formInbox?.[lang] ?? 'Form Inbox'}
        </h1>
        <button
          onClick={fetchData}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>
      {error && (
        <div className="mb-4 p-4 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
      )}
      {!supabase && (
        <p className="text-slate-500 text-sm mb-6">Supabase is not configured. Demo data will appear when connected.</p>
      )}

      <div className="space-y-8">
        {/* Contact submissions */}
        <section className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <MessageSquare size={18} className="text-[#d5af34]" />
            <h2 className="font-semibold text-[#1a3f71]">Contact Messages</h2>
          </div>
          <div className="overflow-x-auto">
            {contacts.length === 0 ? (
              <p className="p-6 text-slate-500 text-sm">No contact submissions yet.</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Name</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Clinic</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Subject</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((r) => (
                    <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium text-slate-800">{r.full_name}</td>
                      <td className="px-4 py-3 text-slate-600">{r.clinic_name ?? '—'}</td>
                      <td className="px-4 py-3 text-slate-600">{r.subject}</td>
                      <td className="px-4 py-3 text-slate-500">{new Date(r.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Price list requests */}
        <section className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <FileText size={18} className="text-[#d5af34]" />
            <h2 className="font-semibold text-[#1a3f71]">Price List Requests</h2>
          </div>
          <div className="overflow-x-auto">
            {priceRequests.length === 0 ? (
              <p className="p-6 text-slate-500 text-sm">No price list requests yet.</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Name</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Clinic</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Email</th>
                    <th className="text-left px-4 py-2 font-medium text-slate-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRequests.map((r) => (
                    <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium text-slate-800">{r.full_name}</td>
                      <td className="px-4 py-3 text-slate-600">{r.clinic}</td>
                      <td className="px-4 py-3 text-slate-600">{r.email}</td>
                      <td className="px-4 py-3 text-slate-500">{new Date(r.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Supply orders */}
        <section className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Package size={18} className="text-[#d5af34]" />
            <h2 className="font-semibold text-[#1a3f71]">Supply Orders</h2>
          </div>
          <div className="overflow-x-auto">
            {supplyOrders.length === 0 ? (
              <p className="p-6 text-slate-500 text-sm">No supply orders yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {supplyOrders.map((o) => (
                  <div key={o.id} className="px-4 py-4 hover:bg-slate-50/50">
                    <div className="flex flex-wrap gap-2 items-center mb-2">
                      <span className="font-medium text-slate-800">{o.clinic_name}</span>
                      {o.clinic_account && (
                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">{o.clinic_account}</span>
                      )}
                      <span className="text-xs text-slate-400">{new Date(o.created_at).toLocaleDateString()}</span>
                    </div>
                    {o.items && o.items.length > 0 && (
                      <ul className="text-sm text-slate-600 space-y-0.5">
                        {o.items.map((i, idx) => (
                          <li key={idx}>• {i.item_name} × {i.quantity}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FormInboxPage;
