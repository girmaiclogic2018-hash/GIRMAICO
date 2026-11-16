import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  Droplets, 
  Calendar, 
  ShieldAlert, 
  MapPin, 
  Search, 
  ArrowRight,
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { CropItem, LanguageCode } from '../types';
import { translations } from '../translations';
import { offlineStorage } from '../utils/offlineCache';

interface CropsViewProps {
  currentLang: LanguageCode;
}

export const CropsView: React.FC<CropsViewProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [crops, setCrops] = useState<CropItem[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropItem | null>(null);

  useEffect(() => {
    const cacheKey = 'crop_guides';
    if (!navigator.onLine) {
      const cached = offlineStorage.get<CropItem[]>(cacheKey);
      if (cached.data) {
        setCrops(cached.data);
        setSelectedCrop(cached.data[0]);
      }
      return;
    }

    fetch('/api/crops')
      .then(res => res.json())
      .then(data => {
        if (data.crops) {
          setCrops(data.crops);
          setSelectedCrop(data.crops[0]);
          offlineStorage.save(cacheKey, data.crops);
        }
      })
      .catch(err => {
        console.warn('Crops fetch failed, loading offline cache:', err);
        const cached = offlineStorage.get<CropItem[]>(cacheKey);
        if (cached.data) {
          setCrops(cached.data);
          setSelectedCrop(cached.data[0]);
        }
      });
  }, []);

  const filteredCrops = crops.filter(c => 
    c.nameEn.toLowerCase().includes(search.toLowerCase()) ||
    c.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Sprout className="w-7 h-7 text-emerald-400" />
            {t.crops}
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Validated agricultural intelligence for major Ethiopian staple and cash crops.
          </p>
        </div>

        <div className="w-full md:w-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops or regions..."
            className="w-full md:w-64 bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Crops List */}
        <div className="space-y-3">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              onClick={() => setSelectedCrop(crop)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between shadow-md ${
                selectedCrop?.id === crop.id
                  ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-emerald-900/40'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-400" />
                  {crop.nameEn}
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  {crop.region}
                </p>
              </div>
              <ArrowRight className={`w-5 h-5 ${selectedCrop?.id === crop.id ? 'text-emerald-400' : 'text-slate-600'}`} />
            </div>
          ))}
        </div>

        {/* Detailed Crop Advisory Panel */}
        {selectedCrop && (
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Validated Agronomy Profile
                </span>
                <h2 className="text-2xl font-extrabold text-white mt-1">
                  {selectedCrop.nameEn}
                </h2>
                <p className="text-sm text-slate-300 mt-0.5">
                  Primary Growing Regions: <strong className="text-emerald-300">{selectedCrop.region}</strong>
                </p>
              </div>

              <div className="px-4 py-2 rounded-2xl bg-emerald-950 border border-emerald-700/50 text-emerald-300 text-xs font-bold">
                Stage: {selectedCrop.currentStage}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-400" /> Planting Window
                </span>
                <p className="text-sm font-bold text-white">{selectedCrop.plantingWindow}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-400" /> Water Requirement
                </span>
                <p className="text-sm font-bold text-white">{selectedCrop.waterNeeds}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-400" /> Growth Cycle
                </span>
                <p className="text-sm font-bold text-white">{selectedCrop.growthDays}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-red-400" /> Pest & Disease Risk
                </span>
                <p className="text-sm font-bold text-amber-300">{selectedCrop.pestRisk}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 space-y-2">
              <h4 className="text-sm font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Professional Agronomic Advisory
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {selectedCrop.advisory}
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
