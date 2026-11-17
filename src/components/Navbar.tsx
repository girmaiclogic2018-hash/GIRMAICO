import React from 'react';
import { 
  CloudSun, 
  Globe, 
  MapPin, 
  Wifi, 
  WifiOff, 
  User, 
  ShieldAlert,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  currentLang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  selectedRegion: string;
  onRegionChange: (region: string) => void;
  isOnline: boolean;
  cacheTimestamp?: string | null;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  selectedRegion,
  onRegionChange,
  isOnline,
  cacheTimestamp,
  onOpenProfile,
  onOpenAuth,
  activeTab,
  onTabChange
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const t = translations[currentLang] || translations.en;

  const regions = [
    { id: 'addis_ababa', name: 'Addis Ababa (አዲስ አበባ)' },
    { id: 'oromia_adama', name: 'Oromia / Adama (አዳማ)' },
    { id: 'amhara_bahirdar', name: 'Amhara / Bahir Dar (ባህር ዳር)' },
    { id: 'tigray_mekelle', name: 'Tigray / Mekelle (መቀሌ)' },
    { id: 'sidama_hawassa', name: 'Sidama / Hawassa (ሀዋሳ)' },
    { id: 'somali_jigjiga', name: 'Somali / Jigjiga (ጅጅጋ)' },
    { id: 'snpr_arba_minch', name: 'SNNPR / Arba Minch (አርባ ምንጭ)' },
    { id: 'afar_semera', name: 'Afar / Semera (ሰመራ)' }
  ];

  const languages: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'am', label: 'አማርኛ (Amharic)' },
    { code: 'om', label: 'Afaan Oromoo' },
    { code: 'ti', label: 'ትግርኛ (Tigrinya)' },
    { code: 'so', label: 'Soomaali (Somali)' },
    { code: 'aa', label: 'Qafaraf (Afar)' },
    { code: 'sd', label: 'Sidaamu Afoo (Sidama)' },
    { code: 'wo', label: 'Wolayttatto (Wolaytta)' }
  ];

  const navItems = [
    { id: 'dashboard', label: t.dashboard },
    { id: 'aiAssistant', label: t.aiAssistant },
    { id: 'crops', label: t.crops },
    { id: 'plantHealth', label: t.plantHealth || 'Plant Health' },
    { id: 'calendar', label: t.calendar },
    { id: 'earlyWarning', label: t.earlyWarning },
    { id: 'weatherMap', label: t.weatherMap },
    { id: 'climateDash', label: t.climateDash },
    { id: 'knowledge', label: t.knowledge },
    { id: 'community', label: t.community || 'Community' },
    { id: 'adminCenter', label: t.adminCenter }
  ];

  return (
    <header role="banner" className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-emerald-900/40 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Brand Logo & Name */}
          <div 
            role="button" 
            tabIndex={0} 
            aria-label="GIRMAICO Home Dashboard"
            className="flex items-center gap-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-xl p-1" 
            onClick={() => onTabChange('dashboard')}
            onKeyDown={(e) => e.key === 'Enter' && onTabChange('dashboard')}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-500 flex items-center justify-center shadow-lg shadow-emerald-900/40 border border-emerald-400/30">
              <CloudSun className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-200 bg-clip-text text-transparent">
                  GIRMAICO
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-700/50 rounded-full">
                  COP32 Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block font-medium">
                Ethiopian AI Weather & Climate Intelligence
              </p>
            </div>
          </div>

          {/* Region & Language Selectors */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Region Selector */}
            <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 rounded-lg px-3 py-1.5 shadow-inner">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <select
                aria-label="Select Region / Woreda"
                value={selectedRegion}
                onChange={(e) => onRegionChange(e.target.value)}
                className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r.id} value={r.id} className="bg-slate-900 text-slate-200">
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 rounded-lg px-3 py-1.5 shadow-inner">
              <Globe className="w-4 h-4 text-amber-400 shrink-0" />
              <select
                aria-label="Select Application Language"
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900 text-slate-200">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Online / Offline Indicator with Persistent Status Dot */}
            <div 
              role="status"
              aria-live="polite"
              className="group relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/60 text-[11px] cursor-help shadow-inner"
              title={isOnline ? 'Online & Synchronized with EMI' : 'Offline Mode (Using Local Cache)'}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50' : 'bg-amber-500 shadow-lg shadow-amber-500/50'}`} />
              {isOnline ? (
                <span className="text-emerald-300 font-bold">Online (Synced)</span>
              ) : (
                <span className="text-amber-300 font-bold">Offline Cache</span>
              )}
              {cacheTimestamp && (
                <div className="absolute top-full right-0 mt-2 hidden group-hover:block w-52 p-2.5 rounded-2xl bg-slate-900 border border-emerald-800 text-[11px] text-slate-300 shadow-2xl z-50 space-y-0.5">
                  <div className="font-bold text-emerald-400 flex items-center gap-1">
                    <span>🟢 Last Synced:</span>
                  </div>
                  <div className="text-slate-200">{new Date(cacheTimestamp).toLocaleString()}</div>
                </div>
              )}
            </div>

            {/* Google Sign In / Sign Up Button */}
            <button
              aria-label="Google Sign In or Sign Up"
              onClick={onOpenAuth}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
              title="Google Sign In / Sign Up"
            >
              <span>🔑 Sign In / Sign Up</span>
            </button>

            {/* Profile Button */}
            <button
              aria-label="Farmer Profile and Settings"
              onClick={onOpenProfile}
              className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 transition shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              title="Farmer Profile & Settings"
            >
              <User className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenProfile}
              className="p-2 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/40"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Desktop Tab Navigation Bar */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-800/80 scrollbar-none">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md shadow-emerald-900/50 border border-emerald-500/50'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Region</label>
            <select
              value={selectedRegion}
              onChange={(e) => {
                onRegionChange(e.target.value);
                setMobileMenuOpen(false);
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-slate-200"
            >
              {regions.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Language</label>
            <select
              value={currentLang}
              onChange={(e) => {
                onLanguageChange(e.target.value as LanguageCode);
                setMobileMenuOpen(false);
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-slate-200"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${
                  activeTab === item.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
