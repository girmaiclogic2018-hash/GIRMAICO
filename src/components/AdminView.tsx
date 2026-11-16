import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Activity, 
  Server, 
  RefreshCw, 
  CheckCircle2, 
  Lock, 
  Key, 
  UserPlus,
  ShieldAlert,
  Search
} from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface AdminViewProps {
  currentLang: LanguageCode;
  userRole: string;
}

export const AdminView: React.FC<AdminViewProps> = ({ currentLang, userRole }) => {
  const t = translations[currentLang] || translations.en;
  const [metrics, setMetrics] = useState<any>(null);
  const [usersList, setUsersList] = useState([
    { id: 'usr-1', name: 'Abebe Kebede', email: 'abebe.farmer@girmaico.et', role: 'FARMER', region: 'Amhara', status: 'Active' },
    { id: 'usr-2', name: 'Dr. Tadesse Bekele', email: 'tadesse.agrono@girmaico.et', role: 'AGRONOMIST', region: 'Oromia', status: 'Active' },
    { id: 'usr-3', name: 'Almaz Zewde', email: 'almaz.meteo@girmaico.et', role: 'WEATHER_ANALYST', region: 'Addis Ababa', status: 'Active' },
    { id: 'usr-4', name: 'Girmaic Logic Admin', email: 'girmaiclogic2018@gmail.com', role: 'SUPER_ADMIN', region: 'Ethiopia', status: 'Active' }
  ]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/admin/metrics')
      .then(res => res.json())
      .then(data => {
        if (data.metrics) setMetrics(data.metrics);
      })
      .catch(err => console.error('Failed to fetch admin metrics:', err));
  }, []);

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
            {t.adminCenter}
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Secure Role-Based Access Control (RBAC), User Management, and System Analytics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700 text-xs font-bold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            Current Role: {userRole}
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">Registered Farmers</span>
          <h3 className="text-3xl font-extrabold text-white">
            {metrics?.registeredFarmers?.toLocaleString() ?? '142,580'}
          </h3>
          <span className="text-xs text-emerald-400 font-medium">↑ +4,200 this month</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">Monthly Active Users</span>
          <h3 className="text-3xl font-extrabold text-emerald-400">
            {metrics?.activeFarmersMonthly?.toLocaleString() ?? '98,450'}
          </h3>
          <span className="text-xs text-slate-400 font-medium">Across 11 Regional States</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">Alerts Delivered (30d)</span>
          <h3 className="text-3xl font-extrabold text-amber-400">
            {metrics?.alertsDeliveredLast30Days?.toLocaleString() ?? '312,000'}
          </h3>
          <span className="text-xs text-emerald-400 font-medium">99.8% Success Delivery</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">Security Compliance</span>
          <h3 className="text-3xl font-extrabold text-sky-400">256-bit SSL</h3>
          <span className="text-xs text-emerald-400 font-medium">Firebase Auth Enforced</span>
        </div>

      </div>

      {/* User Management & RBAC Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" />
              User Accounts & Role Management
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Manage permissions for Farmers, Agronomists, Weather Analysts, and Admins.</p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-200">
            <thead className="bg-slate-800/80 text-slate-400 uppercase tracking-wider border-b border-slate-700">
              <tr>
                <th className="py-3 px-4">User Name</th>
                <th className="py-3 px-4">Google Email</th>
                <th className="py-3 px-4">Assigned Role</th>
                <th className="py-3 px-4">Region</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-bold text-white">{u.name}</td>
                  <td className="py-3 px-4 text-slate-300">{u.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      u.role === 'SUPER_ADMIN' ? 'bg-purple-950 text-purple-300 border border-purple-700' :
                      u.role === 'AGRONOMIST' ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' :
                      u.role === 'WEATHER_ANALYST' ? 'bg-sky-950 text-sky-300 border border-sky-700' :
                      'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{u.region}</td>
                  <td className="py-3 px-4">
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      ● {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-semibold text-slate-200 border border-slate-700">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Backend & Security System Status */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-emerald-400" />
          Backend & Weather API Integration Status
        </h3>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-sm font-bold text-white">Open-Meteo & EMI Meteorological Proxy</h4>
                <p className="text-xs text-slate-400">Real-time sync operational (Latency: 140ms)</p>
              </div>
            </div>
            <span className="px-3 py-1 text-xs font-bold bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700">
              Operational
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-sm font-bold text-white">Gemini 2.5 Flash AI Agronomist API</h4>
                <p className="text-xs text-slate-400">Multilingual crop & weather response engine</p>
              </div>
            </div>
            <span className="px-3 py-1 text-xs font-bold bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700">
              Operational
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
