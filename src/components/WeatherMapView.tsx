import React, { useState } from 'react';
import { MapPin, CloudRain, Thermometer, Wind, Layers, Download, Check } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { offlineStorage } from '../utils/offlineCache';

interface WeatherMapViewProps {
  selectedRegion: string;
  currentLang: LanguageCode;
}

export const WeatherMapView: React.FC<WeatherMapViewProps> = ({ selectedRegion, currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [layer, setLayer] = useState<'rainfall' | 'temperature' | 'wind'>('rainfall');
  const [downloaded, setDownloaded] = useState(false);

  const regionsData: Record<string, { name: string; temp: string; rain: string; wind: string; status: string; coords: { x: string; y: string } }> = {
    addis_ababa: { name: 'Addis Ababa (አዲስ አበባ)', temp: '22°C', rain: '1.2 mm', wind: '10 km/h', status: 'Normal', coords: { x: '45%', y: '50%' } },
    oromia_adama: { name: 'Oromia / Adama (አዳማ)', temp: '27°C', rain: '0.4 mm', wind: '14 km/h', status: 'Favorable', coords: { x: '52%', y: '55%' } },
    amhara_bahirdar: { name: 'Amhara / Bahir Dar (ባህር ዳር)', temp: '24°C', rain: '8.5 mm', wind: '11 km/h', status: 'Heavy Rain Risk', coords: { x: '40%', y: '35%' } },
    tigray_mekelle: { name: 'Tigray / Mekelle (መቀሌ)', temp: '23°C', rain: '0.0 mm', wind: '15 km/h', status: 'Dry Watch', coords: { x: '46%', y: '20%' } },
    sidama_hawassa: { name: 'Sidama / Hawassa (ሀዋሳ)', temp: '26°C', rain: '3.1 mm', wind: '9 km/h', status: 'Optimal', coords: { x: '43%', y: '70%' } },
    somali_jigjiga: { name: 'Somali / Jigjiga (ጅጅጋ)', temp: '31°C', rain: '0.0 mm', wind: '18 km/h', status: 'Drought Advisory', coords: { x: '75%', y: '50%' } },
    snpr_arba_minch: { name: 'SNNPR / Arba Minch (አርባ ምንጭ)', temp: '28°C', rain: '2.0 mm', wind: '12 km/h', status: 'Stable', coords: { x: '38%', y: '78%' } },
    afar_semera: { name: 'Afar / Semera (ሰመራ)', temp: '36°C', rain: '0.0 mm', wind: '22 km/h', status: 'Extreme Heat', coords: { x: '62%', y: '32%' } }
  };

  const currentLoc = regionsData[selectedRegion] || regionsData.addis_ababa;

  const handleDownloadOfflineMap = () => {
    offlineStorage.save(`offline_map_pack_${selectedRegion}`, {
      region: selectedRegion,
      data: currentLoc,
      timestamp: new Date().toISOString()
    });
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <MapPin className="w-7 h-7 text-emerald-400" />
            {t.weatherMap}
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Geospatial radar simulation across Ethiopian regional states and meteorological zones.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadOfflineMap}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2 shadow-lg transition ${
              downloaded ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4 text-emerald-400" />}
            <span>{downloaded ? 'Map Pack Downloaded!' : 'Download Offline Map'}</span>
          </button>
        </div>
      </div>

      {/* Layer selector */}
      <div className="flex justify-end">
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setLayer('rainfall')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              layer === 'rainfall' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" /> Rainfall
          </button>
          <button
            onClick={() => setLayer('temperature')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              layer === 'temperature' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" /> Temperature
          </button>
          <button
            onClick={() => setLayer('wind')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              layer === 'wind' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Wind className="w-3.5 h-3.5" /> Wind
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas Simulation */}
      <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden min-h-[500px] flex items-center justify-center">
        
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

        <div className="relative w-full max-w-3xl h-[420px] bg-slate-950/80 border border-emerald-900/50 rounded-2xl p-6 flex flex-col justify-between shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Active Layer: {layer.toUpperCase()}
            </span>
            <span className="text-xs text-slate-400">
              Selected: <strong className="text-white">{currentLoc.name}</strong>
            </span>
          </div>

          <div className="relative flex-1">
            {Object.entries(regionsData).map(([key, reg]) => {
              const isSelected = key === selectedRegion;
              return (
                <div
                  key={key}
                  style={{ left: reg.coords.x, top: reg.coords.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer`}
                >
                  <div className={`w-4 h-4 rounded-full animate-ping absolute ${isSelected ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <div className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border shadow-lg transition-transform group-hover:scale-125 ${
                    isSelected ? 'bg-emerald-500 text-slate-950 border-white' : 'bg-slate-800 text-slate-200 border-slate-600'
                  }`}>
                    📍
                  </div>
                  <div className="mt-1 px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-[10px] font-bold text-white whitespace-nowrap shadow-md">
                    {reg.name.split(' ')[0]}: {layer === 'rainfall' ? reg.rain : layer === 'temperature' ? reg.temp : reg.wind}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
            <span>🔴 Live GIS telemetry nodes (Offline Cached Ready)</span>
            <span>Secured via GIRMAICO Geospatial Engine</span>
          </div>
        </div>

      </div>

    </div>
  );
};
