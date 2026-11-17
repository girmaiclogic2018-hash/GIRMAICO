import React, { useState } from 'react';
import { BookOpen, Droplets, ShieldCheck, Sprout, ArrowRight, Calculator } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface KnowledgeViewProps {
  currentLang: LanguageCode;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const [calcCrop, setCalcCrop] = useState('Maize');
  const [calcSoil, setCalcSoil] = useState('Clay Loam');
  const [calcTemp, setCalcTemp] = useState('26');

  const getWaterNeeds = () => {
    const temp = parseFloat(calcTemp) || 25;
    let base = calcCrop === 'Maize' ? 45 : calcCrop === 'Teff' ? 35 : calcCrop === 'Coffee' ? 60 : 40;
    if (calcSoil === 'Sandy') base *= 1.3;
    if (temp > 28) base *= 1.2;
    return Math.round(base);
  };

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

      {/* Smart Irrigation Calculator Widget */}
      <div className="bg-slate-900 border border-emerald-800/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            Smart Irrigation & Water Requirement Calculator
          </h3>
          <span className="text-xs px-3 py-1 bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700">
            Interactive Tool
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-400">Crop Type</label>
            <select
              value={calcCrop}
              onChange={(e) => setCalcCrop(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
            >
              <option value="Maize">Maize (በቆሎ)</option>
              <option value="Teff">Teff (ጤፍ)</option>
              <option value="Coffee">Coffee (ቡና)</option>
              <option value="Wheat">Wheat (ስንዴ)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Soil Type</label>
            <select
              value={calcSoil}
              onChange={(e) => setCalcSoil(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
            >
              <option value="Clay Loam">Clay Loam (Vertisol)</option>
              <option value="Sandy">Sandy Soil</option>
              <option value="Loam">Fertile Loam</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Avg Temperature (°C)</label>
            <input
              type="number"
              value={calcTemp}
              onChange={(e) => setCalcTemp(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-700/60 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">Recommended Weekly Irrigation Depth:</span>
            <h4 className="text-2xl font-extrabold text-emerald-300 mt-0.5">{getWaterNeeds()} mm / week</h4>
          </div>
          <span className="text-xs text-slate-300 max-w-xs text-right">
            💧 Optimized for water conservation in Ethiopian climate conditions.
          </span>
        </div>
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
