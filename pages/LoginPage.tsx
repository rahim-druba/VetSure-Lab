import React, { useState } from 'react';
import { Lock, User, ChevronRight, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const raw = username.trim();
    const email = raw.includes('@') ? raw : `${raw}@vetlab.kz`;
    const success = login(email, password.trim());
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try demo@vetlab.kz / demo123 or owner@example.com / owner123');
    }
  };

  return (
    <div className="min-h-full flex-1 flex items-center justify-center p-4 bg-[#f4f7fa] animate-in fade-in duration-500">
      <div className="w-full max-w-sm mt-[15px]">
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-5">
            <span className="text-xl font-black text-[#1a3f71] tracking-tighter uppercase">VETLAB<span className="text-[#d5af34] ml-1">KAZ</span></span>
          </Link>
          <h1 className="text-base font-black text-[#1a3f71] uppercase tracking-widest">Scientific Portal</h1>
          <p className="text-slate-500 mt-1 text-sm font-semibold">Registered Clinician Access Only</p>
        </div>

        <div className="bg-white p-6 rounded-[15px] shadow-lg border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-0.5">Username / Email</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d5af34]" size={16} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#f4f7fa] border border-slate-100 rounded-lg pl-9 pr-3 py-2.5 text-sm text-[#1a3f71] font-bold focus:ring-2 focus:ring-[#d5af34] outline-none transition-all"
                  placeholder="demo@vetlab.kz"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-0.5">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d5af34]" size={16} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f4f7fa] border border-slate-100 rounded-lg pl-9 pr-3 py-2.5 text-sm text-[#1a3f71] font-bold focus:ring-2 focus:ring-[#d5af34] outline-none transition-all"
                  placeholder="demo123"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 font-medium">{error}</p>
            )}

            <div className="flex items-center justify-between text-xs font-bold">
              <label className="flex items-center gap-1.5 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-200 text-[#d5af34]" /> Remember Me
              </label>
              <a href="#" className="text-[#1a3f71] hover:text-[#d5af34] transition-colors">Forgot Access?</a>
            </div>

            <button type="submit" className="w-full bg-[#1a3f71] hover:bg-[#d5af34] text-white hover:text-[#1a3f71] font-black py-3 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 text-sm group">
              SECURE LOGIN <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="mt-4 text-xs text-slate-500 text-center">
            Demo: demo@vetlab.kz / demo123
          </p>

          <div className="mt-6 pt-5 border-t border-slate-50 flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-black text-slate-400 uppercase tracking-widest">
              <ShieldCheck size={14} className="text-[#d5af34]" /> Secure SSL Connection
            </div>
            <p className="text-center text-xs text-slate-500 leading-relaxed font-medium">
              New to our network? <Link to="/contact" className="text-[#1a3f71] font-bold hover:text-[#d5af34]">Register for access</Link> to view results online.
            </p>
          </div>
        </div>

        <p className="text-center mt-6 mb-[60px] text-xs text-slate-400 font-black uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} VetSure Lab
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
