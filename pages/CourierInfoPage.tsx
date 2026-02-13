
import React from 'react';
import { Truck, MapPin, Clock, AlertCircle, Phone } from 'lucide-react';

const CourierInfoPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1a3f71] mb-4">Courier & Logistics</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ensuring safe and timely transport of diagnostic specimens across New Zealand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="group bg-white p-8 rounded-[15px] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 hover:border-slate-200 transition-all duration-300 cursor-default">
            <div className="bg-blue-50 w-12 h-12 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-6 group-hover:bg-[#1a3f71] group-hover:text-white transition-all duration-300">
              <Truck size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#1a3f71] mb-4 group-hover:text-[#d5af34] transition-colors">Daily Collections</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We operate a nationwide network of daily sample pickups. Check your local route schedule for exact collection times.
            </p>
          </div>
          <div className="group bg-white p-8 rounded-[15px] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 hover:border-slate-200 transition-all duration-300 cursor-default">
            <div className="bg-blue-50 w-12 h-12 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-6 group-hover:bg-[#1a3f71] group-hover:text-white transition-all duration-300">
              <MapPin size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#1a3f71] mb-4 group-hover:text-[#d5af34] transition-colors">Tracking</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              All Vetpath courier bags are tracked through our logistics portal, providing visibility from your clinic to our lab door.
            </p>
          </div>
          <div className="group bg-white p-8 rounded-[15px] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 hover:border-slate-200 transition-all duration-300 cursor-default">
            <div className="bg-blue-50 w-12 h-12 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-6 group-hover:bg-[#1a3f71] group-hover:text-white transition-all duration-300">
              <Clock size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#1a3f71] mb-4 group-hover:text-[#d5af34] transition-colors">Urgent Transport</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              For STAT samples, we can arrange prioritized collection or express logistics to our nearest hub.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-[15px] overflow-hidden shadow-sm border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12">
              <h2 className="text-xl font-bold text-[#1a3f71] mb-6">Sample Integrity Tips</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d5af34] text-white flex items-center justify-center font-bold">1</div>
                  <p className="text-slate-600">Ensure all tubes are clearly labeled with patient name and date.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d5af34] text-white flex items-center justify-center font-bold">2</div>
                  <p className="text-slate-600">Place samples inside the provided Vetpath secondary containment bags.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d5af34] text-white flex items-center justify-center font-bold">3</div>
                  <p className="text-slate-600">Ensure submission forms are kept separate from fluid containers to prevent damage.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d5af34] text-white flex items-center justify-center font-bold">4</div>
                  <p className="text-slate-600">Store samples in the refrigerator (do not freeze) until courier arrival.</p>
                </div>
              </div>
            </div>
            <div className="bg-[#1a3f71] p-12 text-white flex flex-col justify-center">
              <div className="flex items-center gap-3 text-amber-400 mb-6">
                <AlertCircle size={32} />
                <h3 className="text-lg font-bold">Holiday Schedules</h3>
              </div>
              <p className="text-slate-300 mb-8 leading-relaxed">
                During public holidays, courier routes are reduced. Please refer to our latest news section for specific holiday processing and collection times.
              </p>
              <div className="bg-[#1a3f71]/80 p-6 rounded-[15px] border border-white/10">
                <p className="text-sm font-bold uppercase tracking-widest text-[#d5af34] mb-2">Logistics Hotline</p>
                <div className="flex items-center gap-3 text-xl font-bold">
                  <Phone size={18} strokeWidth={1.5} />
                  0800 838 728
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourierInfoPage;
