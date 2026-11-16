import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  CheckCircle2,
  BellRing,
  PlusCircle
} from 'lucide-react';
import { WeatherAlert, LanguageCode } from '../types';
import { translations } from '../translations';
import { offlineStorage } from '../utils/offlineCache';

interface EarlyWarningViewProps {
  currentLang: LanguageCode;
}

export const EarlyWarningView: React.FC<EarlyWarningViewProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newType, setNewType] = useState('Flash Flood Warning');
  const [newRegion, setNewRegion] = useState('Gambela & Lower Baro Basin');
  const [newSeverity, setNewSeverity] = useState<'High' | 'Medium' | 'Low'>('High');
  const [newAction, setNewAction] = useState('Move livestock and seeds to elevated ground immediately.');

  useEffect(() => {
    const cacheKey = 'early_warnings_list';
    if (!navigator.onLine) {
      const cached = offlineStorage.get<WeatherAlert[]>(cacheKey);
      if (cached.data) setAlerts(cached.data);
      return;
    }

    fetch('/api/alerts')
      .then(res => res.json())
      .then(data => {
        if (data.alerts) {
          setAlerts(data.alerts);
          offlineStorage.save(cacheKey, data.alerts);
        }
      })
      .catch(err => {
        console.warn('Alerts fetch failed, loading offline cache:', err);
        const cached = offlineStorage.get<WeatherAlert[]>(cacheKey);
        if (cached.data) setAlerts(cached.data);
      });
  }, []);

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: newType,
        region: newRegion,
        severity: newSeverity,
        timing: 'Immediate / Next 24 Hours',
        source: 'GIRMAICO Expert Analyst',
        confidence: '88%',
        action: newAction
      })
    });
    const data = await res.json();
    if (data.success) {
      setAlerts([data.alert, ...alerts]);
      setShowAddModal(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <AlertTriangle className="w-7 h-7 text-amber-400" />
            {t.earlyWarning}
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Real-time hazard monitoring for drought, floods, frost, and extreme weather.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          Broadcast Alert
        </button>
      </div>

      {/* Add Alert Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Broadcast Early Warning Alert</h3>
            
            <form onSubmit={handleCreateAlert} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400">Hazard Type</label>
                <input
                  type="text"
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Target Region / Zone</label>
                <input
                  type="text"
                  value={newRegion}
                  onChange={(e) => setNewRegion(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Severity</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white mt-1"
                >
                  <option value="High">High Severity</option>
                  <option value="Medium">Medium Severity</option>
                  <option value="Low">Low Severity</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400">Protective Action Recommended</label>
                <textarea
                  value={newAction}
                  onChange={(e) => setNewAction(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white mt-1"
                  rows={3}
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold"
                >
                  Publish Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div 
            key={alert.id}
            className={`bg-slate-900 border rounded-3xl p-6 shadow-xl space-y-4 ${
              alert.severity === 'High'
                ? 'border-red-600/60 bg-gradient-to-r from-slate-900 to-red-950/30'
                : 'border-amber-600/40'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${alert.severity === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{alert.type}</h3>
                  <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-amber-400" /> {alert.region}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                  alert.severity === 'High' ? 'bg-red-950 text-red-300 border border-red-700' : 'bg-amber-950 text-amber-300 border border-amber-700'
                }`}>
                  {alert.severity} Severity
                </span>
                <span className="text-xs text-slate-400 px-2 py-1 bg-slate-800 rounded-lg">
                  {alert.confidence} Confidence
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-200">
              <p className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                🛡️ <strong className="text-emerald-300">Recommended Protective Action:</strong> {alert.action}
              </p>
              
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                <span>Source: {alert.source}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Timing: {alert.timing}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
