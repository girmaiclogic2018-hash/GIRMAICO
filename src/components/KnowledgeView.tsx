import React from 'react';
import { BookOpen, Droplets, ShieldCheck, Sprout, ArrowRight } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface KnowledgeViewProps {
  currentLang: LanguageCode;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const guides = [
    {
      title: 'Water Harvesting & Micro-Irrigation in Dry Spells',
      category: 'Water Conservation',
      readTime: '5 min read',
      summary: 'Learn how to construct farm ponds, implement gravity-fed drip irrigation, and utilize mulching to preserve precious soil moisture during erratic rainfall.'
    },
    {
      title: 'Vertisols Management for High-Yield Teff Farming',
      category: 'Soil Health',
      readTime: '7 min read',
      summary: 'Best practices for managing heavy clay soils in Ethiopian highlands, including camber bed formation and optimal fertilizer timing.'
    },
    {
      title: 'Integrated Pest Management (IPM) for Fall Armyworm',
      category: 'Crop Protection',
      readTime: '6 min read',
      summary: 'Recognizing early symptoms of armyworm infestation in maize fields and applying biological and safe cultural control methods.'
    },
    {
      title: 'Post-Harvest Loss Prevention & PICS Bag Storage',
      category: 'Post-Harvest',
      readTime: '4 min read',
      summary: 'Using hermetic triple-layer Purdue Improved Crop Storage (PICS) bags to protect grain against insect pests without chemical fumigants.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-emerald-400" />
          {t.knowledge}
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Practical climate-smart agriculture guides, water conservation techniques, and agronomic manuals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((guide, idx) => (
          <div 
            key={idx}
            className="bg-slate-900 border border-slate-800 hover:border-emerald-600/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between transition group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 text-xs font-bold bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700/50">
                  {guide.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">{guide.readTime}</span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition">
                {guide.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {guide.summary}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 cursor-pointer">
                Read Full Guide <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
