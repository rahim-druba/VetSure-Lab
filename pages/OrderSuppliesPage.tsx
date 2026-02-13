
import React, { useState } from 'react';
import { Package, Truck, Phone, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const SUPPLY_ITEMS = [
  { key: 'plain_serum', label: 'Plain/Serum Tubes (Red Top) - Pk 100' },
  { key: 'edta', label: 'EDTA Tubes (Purple Top) - Pk 100' },
  { key: 'heparin', label: 'Heparin Tubes (Green Top) - Pk 100' },
  { key: 'sterile_pails', label: 'Sterile Pails (60ml) - Pk 50' },
  { key: 'submission_bags', label: 'Submission Bags - Pk 100' },
] as const;

const OrderSuppliesPage = () => {
  const [clinicAccount, setClinicAccount] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    plain_serum: 0,
    edta: 0,
    heparin: 0,
    sterile_pails: 0,
    submission_bags: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleQtyChange = (key: string, v: number) => {
    setQuantities((prev) => ({ ...prev, [key]: Math.max(0, v) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const items = SUPPLY_ITEMS.filter((i) => (quantities[i.key] ?? 0) > 0);
    if (items.length === 0) {
      setError('Please request at least one item.');
      return;
    }
    setSubmitting(true);
    try {
      if (supabase) {
        const { data: order, error: orderErr } = await supabase
          .from('supply_orders')
          .insert({
            clinic_account: clinicAccount.trim() || null,
            clinic_name: clinicName.trim(),
          })
          .select('id')
          .single();
        if (orderErr) throw orderErr;
        if (!order?.id) throw new Error('Order not created');
        for (const i of items) {
          const qty = quantities[i.key] ?? 0;
          if (qty > 0) {
            const { error: itemErr } = await supabase.from('supply_order_items').insert({
              order_id: order.id,
              item_name: i.label,
              quantity: qty,
            });
            if (itemErr) throw itemErr;
          }
        }
        setSuccess(true);
        setClinicAccount('');
        setClinicName('');
        setQuantities({ plain_serum: 0, edta: 0, heparin: 0, sterile_pails: 0, submission_bags: 0 });
      } else {
        setSuccess(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to submit order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1a3f71] mb-4">Order Consumables</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Order blood tubes, sample containers, and submission bags for your clinic's diagnostic needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-[15px] shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-[#1a3f71] mb-8">Supply Order Form</h2>
            {success && <p className="mb-4 p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium">Order submitted successfully.</p>}
            {error && <p className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm font-medium">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Clinic Account Number</label>
                  <input type="text" value={clinicAccount} onChange={(e) => setClinicAccount(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#d5af34]/20 outline-none" placeholder="e.g. VET123" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Clinic Name</label>
                  <input type="text" required value={clinicName} onChange={(e) => setClinicName(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#d5af34]/20 outline-none" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-[#1a3f71] block border-b pb-2">Requested Items</label>
                {SUPPLY_ITEMS.map((i) => (
                  <div key={i.key} className="flex items-center justify-between py-2">
                    <span className="text-slate-700">{i.label}</span>
                    <input
                      type="number"
                      min={0}
                      value={quantities[i.key] ?? 0}
                      onChange={(e) => handleQtyChange(i.key, parseInt(e.target.value, 10) || 0)}
                      className="w-20 border rounded-md px-2 py-1"
                    />
                  </div>
                ))}
              </div>

              <button type="submit" disabled={submitting} className="w-full bg-[#1a3f71] hover:bg-[#002b52] disabled:opacity-60 text-white font-bold py-4 rounded-[15px] transition-all shadow-md">
                {submitting ? 'Submitting...' : 'SUBMIT SUPPLY ORDER'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-[#d5af34] text-white p-10 rounded-[15px] shadow-lg relative overflow-hidden">
              <Package className="absolute -right-4 -bottom-4 text-white/10" size={120} />
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Truck size={28} /> Fast Delivery
              </h3>
              <p className="text-lg opacity-90 mb-6">
                Consumables ordered before 12:00 PM are dispatched via overnight courier to ensure you never run out of supplies.
              </p>
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <CheckCircle size={20} />
                  <span>Free delivery on standard orders</span>
                </div>
                <div className="flex gap-3 items-center">
                  <CheckCircle size={20} />
                  <span>Premium quality diagnostic tubes</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[15px] shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-[#1a3f71] mb-4">Urgent Supply Needs?</h3>
              <p className="text-slate-600 mb-6">
                If you have an urgent shortage or require specialized collection equipment, please call our logistics team immediately.
              </p>
              <div className="flex items-center gap-3 text-xl font-bold text-[#1a3f71]">
                <Phone className="text-[#d5af34]" size={28} />
                0800 838 728
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuppliesPage;
