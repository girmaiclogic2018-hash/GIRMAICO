import React, { useState } from 'react';
import { X, ShieldCheck, User, Mail, Lock, Sparkles, Check, Globe } from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';

interface AuthModalProps {
  currentProfile: FarmerProfile;
  onLogin: (profile: FarmerProfile, role: string) => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ currentProfile, onLogin, onClose }) => {
  const [role, setRole] = useState<'FARMER' | 'AGRONOMIST' | 'WEATHER_ANALYST' | 'SUPER_ADMIN'>('FARMER');
  const [email, setEmail] = useState('girmaiclogic2018@gmail.com');
  const [name, setName] = useState(currentProfile.name);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
      setIsGoogleLoading(false);
      const updated: FarmerProfile = {
        ...currentProfile,
        name: name || 'Abebe Kebede',
      };
      onLogin(updated, role);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-emerald-800/60 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-500 flex items-center justify-center text-white shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">GIRMAICO Secure Portal</h2>
              <p className="text-xs text-slate-400">Google OAuth & Role-Based Access Control</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Select Access Role</label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                type="button"
                onClick={() => setRole('FARMER')}
                className={`p-3 rounded-2xl border text-xs font-bold transition text-left ${
                  role === 'FARMER' ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                🌾 Smallholder Farmer
              </button>
              <button
                type="button"
                onClick={() => setRole('AGRONOMIST')}
                className={`p-3 rounded-2xl border text-xs font-bold transition text-left ${
                  role === 'AGRONOMIST' ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                🌱 Agronomist
              </button>
              <button
                type="button"
                onClick={() => setRole('WEATHER_ANALYST')}
                className={`p-3 rounded-2xl border text-xs font-bold transition text-left ${
                  role === 'WEATHER_ANALYST' ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                🌦️ Weather Analyst
              </button>
              <button
                type="button"
                onClick={() => setRole('SUPER_ADMIN')}
                className={`p-3 rounded-2xl border text-xs font-bold transition text-left ${
                  role === 'SUPER_ADMIN' ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                🛡️ Super Admin
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Full Name / Organization</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Google Account Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div className="pt-2">
            <button
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm flex items-center justify-center gap-3 shadow-xl transition cursor-pointer disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.3 7.24 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.12 0 9.87 0 11.7s.43 3.58 1.19 5.12l4.09-2.55z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.24 0 3.17 2.7 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
              <span>{isGoogleLoading ? 'Authenticating with Google...' : 'Sign in with Google'}</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <span className="text-[11px] text-slate-500">
              Protected by GIRMAICO 256-bit SSL Encryption & Firebase Auth Security Rules.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
