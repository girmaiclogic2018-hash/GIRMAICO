import React from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, Sprout, ArrowRight } from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';
import { translations } from '../translations';

interface CalendarViewProps {
  profile: FarmerProfile;
  currentLang: LanguageCode;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ profile, currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const calendarEvents = [
    {
      month: 'April - May (Belg Season)',
      phase: 'Land Preparation & Early Belg Sowing',
      status: 'Completed',
      tasks: ['Ploughing fields twice', 'Selecting certified disease-resistant seeds', 'Applying organic compost']
    },
    {
      month: 'June - August (Kremt Peak)',
      phase: 'Main Planting & Vegetative Monitoring',
      status: 'Active Now',
      tasks: ['Sowing Teff, Maize, and Wheat', 'Clearing drainage trenches against heavy runoff', 'Monitoring nitrogen levels']
    },
    {
      month: 'September - October',
      phase: 'Flowering & Grain Filling',
      status: 'Upcoming',
      tasks: ['Pest scouting for stalk borer and rust', 'Supplemental irrigation if late rains pause', 'Weed control']
    },
    {
      month: 'November - January',
      phase: 'Harvesting & Post-Harvest Storage',
      status: 'Upcoming',
      tasks: ['Timely harvesting before shattering', 'Proper threshing and moisture drying', 'Purdue PICS bag storage against pests']
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <CalendarIcon className="w-7 h-7 text-emerald-400" />
          {t.calendar}
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Personalized seasonal farming timeline for <strong className="text-emerald-300">{profile.primaryCrop}</strong> in {profile.region}.
        </p>
      </div>

      <div className="space-y-4">
        {calendarEvents.map((ev, idx) => (
          <div 
            key={idx}
            className={`bg-slate-900 border rounded-3xl p-6 shadow-xl transition space-y-4 ${
              ev.status === 'Active Now'
                ? 'border-emerald-500 shadow-emerald-900/30 bg-gradient-to-r from-slate-900 to-emerald-950/40'
                : 'border-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                  ev.status === 'Active Now' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">{ev.phase}</h3>
                  <p className="text-xs text-emerald-400 font-semibold">{ev.month}</p>
                </div>
              </div>

              <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                ev.status === 'Active Now'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                  : 'bg-slate-800 text-slate-400'
              }`}>
                {ev.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ev.tasks.map((task, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700/50 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200 font-medium">{task}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
