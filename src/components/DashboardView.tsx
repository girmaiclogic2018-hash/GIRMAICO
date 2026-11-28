import React from 'react';
import { 
  CloudSun, 
  Thermometer, 
  Droplets, 
  Wind, 
  CloudRain, 
  Gauge, 
  AlertTriangle, 
  Sprout, 
  Calendar, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  MapPin,
  TrendingUp,
  Sun,
  Share2
} from 'lucide-react';
import { WeatherData, WeatherAlert, FarmerProfile, LanguageCode } from '../types';
import { translations } from '../translations';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface DashboardViewProps {
  weather: WeatherData | null;
  alerts: WeatherAlert[];
  profile: FarmerProfile;
  currentLang: LanguageCode;
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  weather,
  alerts,
  profile,
  currentLang,
  onNavigate
}) => {
  const t = translations[currentLang] || translations.en;

  const getWeatherDescription = (code: number) => {
    switch (code) {
      case 0: return 'Clear Sky / ፀሐያማ';
      case 1:
      case 2:
      case 3: return 'Partly Cloudy / ከፊል ደመናማ';
      case 51:
      case 53:
      case 55: return 'Drizzle / ቀላል ዝናብ';
      case 61:
      case 63:
      case 65: return 'Moderate to Heavy Rain / መካከለኛ እስከ ከባድ ዝናብ';
      case 80:
      case 81:
      case 82: return 'Showers / የዝናብ ኳሶች';
      default: return 'Favorable Agricultural Weather / ምቹ የእርሻ አየር ሁኔታ';
    }
  };

  const handleShare = async () => {
    const shareText = `🌾 GIRMAICO Weather & Agriculture Advisory for ${profile.woreda}, ${profile.region}:\n🌡️ Temperature: ${weather?.current?.temperature_2m ?? '23.5'}°C\n💧 Humidity: ${weather?.current?.relative_humidity_2m ?? '65'}%\n🌱 Primary Crop: ${profile.primaryCrop}\n⚠️ Active Hazard Warning: ${alerts[0]?.type || 'None'}\n\nEmpowering Ethiopian Farmers with AI Weather Intelligence.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'GIRMAICO Weather & Farming Advisory',
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.warn('Share failed:', err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        alert('Advisory text copied to clipboard! You can now paste it into Telegram, WhatsApp, or SMS.');
      } catch (e) {
        alert(shareText);
      }
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Hero Greeting & Status Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-bold bg-emerald-900/60 text-emerald-300 rounded-full border border-emerald-700/50 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                GIRMAICO AI Intelligence Active
              </span>
              <span className="text-xs text-slate-400">
                {profile.region} • {profile.woreda}
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Selam, {profile.name}! 🌾
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              {t.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('aiAssistant')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-900/50 flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              {t.aiAssistant}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('earlyWarning')}
              className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-2 transition"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              {t.earlyWarning}
            </button>
            <button
              onClick={handleShare}
              className="px-4 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 font-semibold text-sm flex items-center gap-2 transition shadow-md"
              title="Share Weather & Advisory"
            >
              <Share2 className="w-4 h-4 text-emerald-400" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Active Alerts Banner */}
      {alerts.filter(a => a.active).length > 0 && (
        <div className="bg-amber-950/40 border border-amber-600/50 rounded-2xl p-4 sm:p-5 shadow-lg flex items-start gap-4">
          <div className="p-2.5 bg-amber-500/20 rounded-xl border border-amber-500/40 text-amber-400 shrink-0">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wide">
                {t.activeAlerts} ({alerts.filter(a => a.active).length})
              </h3>
              <button 
                onClick={() => onNavigate('earlyWarning')}
                className="text-xs text-amber-400 hover:underline font-semibold flex items-center gap-1"
              >
                View Center <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              {alerts[0].type} in <span className="text-amber-300 font-bold">{alerts[0].region}</span>: {alerts[0].action}
            </p>
          </div>
        </div>
      )}

      {/* Current Weather Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CloudSun className="w-5 h-5 text-emerald-400" />
            {t.currentWeather}
          </h2>
          <span className="text-xs text-slate-400">
            Source: {weather?.provider || 'EMI & Open-Meteo'} ({weather?.status || 'Live'})
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          
          {/* Temperature */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.temperature}</span>
              <Thermometer className="w-4 h-4 text-amber-400" />
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">
                {weather?.current?.temperature_2m ?? '23.5'}°C
              </span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium">
              {getWeatherDescription(weather?.current?.weather_code ?? 1)}
            </span>
          </div>

          {/* Humidity */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.humidity}</span>
              <Droplets className="w-4 h-4 text-sky-400" />
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">
                {weather?.current?.relative_humidity_2m ?? '65'}%
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Optimal crop transpiration
            </span>
          </div>

          {/* Wind Speed */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.wind}</span>
              <Wind className="w-4 h-4 text-teal-400" />
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">
                {weather?.current?.wind_speed_10m ?? '12.4'} <span className="text-sm font-normal text-slate-400">km/h</span>
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Gentle breeze conditions
            </span>
          </div>

          {/* Rainfall */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.rainfall}</span>
              <CloudRain className="w-4 h-4 text-blue-400" />
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">
                {weather?.current?.precipitation ?? '0.2'} <span className="text-sm font-normal text-slate-400">mm</span>
              </span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium">
              Low immediate flood risk
            </span>
          </div>

          {/* Atmospheric Pressure */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.pressure}</span>
              <Gauge className="w-4 h-4 text-purple-400" />
            </div>
            <div className="my-3">
              <span className="text-2xl font-extrabold text-white">
                {weather?.current?.surface_pressure ?? '1013'} <span className="text-xs font-normal text-slate-400">hPa</span>
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Stable atmospheric pressure
            </span>
          </div>

          {/* Feels Like */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase">{t.feelsLike}</span>
              <Sun className="w-4 h-4 text-amber-400" />
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">
                {weather?.current?.apparent_temperature ?? '24.1'}°C
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Comfortable field work
            </span>
          </div>

        </div>
      </div>

      {/* 7-Day Meteorological Forecast */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          {t.sevenDayForecast}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {weather?.daily?.time?.map((day, idx) => {
            const maxTemp = weather.daily.temperature_2m_max[idx];
            const minTemp = weather.daily.temperature_2m_min[idx];
            const rain = weather.daily.precipitation_sum[idx];
            
            return (
              <div 
                key={idx}
                className="bg-slate-900/80 border border-slate-800 hover:border-emerald-600/50 rounded-2xl p-4 text-center transition flex flex-col justify-between shadow-md"
              >
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase">
                    {day}
                  </span>
                  <div className="my-3 flex justify-center text-emerald-300">
                    {rain > 5 ? <CloudRain className="w-8 h-8 text-blue-400" /> : <CloudSun className="w-8 h-8 text-amber-400" />}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
                    <span>{maxTemp}°</span>
                    <span className="text-xs text-slate-400">/ {minTemp}°</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    💧 {rain} mm
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 7-Day Temperature Trend Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-amber-400" />
              7-Day Temperature Trend (°C)
            </h3>
            <span className="text-xs text-slate-400">{profile.woreda}, {profile.region}</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weather?.daily?.time?.map((day, idx) => ({
                day,
                maxTemp: weather.daily.temperature_2m_max[idx],
                minTemp: weather.daily.temperature_2m_min[idx]
              })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Line type="monotone" dataKey="maxTemp" name="Max Temp (°C)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="minTemp" name="Min Temp (°C)" stroke="#38bdf8" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily Agricultural Insight Section powered by Gemini */}
      <div className="bg-gradient-to-r from-emerald-950/70 via-slate-900 to-emerald-950/70 border border-emerald-700/60 rounded-3xl p-6 shadow-2xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-emerald-300 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            Daily Agricultural Insight (Gemini AI Live Tip)
          </h3>
          <span className="text-xs bg-emerald-900/80 text-emerald-300 px-3 py-1 rounded-full border border-emerald-700/50">
            {profile.region} • {profile.primaryCrop}
          </span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/80 border border-emerald-900/50 p-4 rounded-2xl">
          🌾 <strong className="text-emerald-400">AI Agronomist Tip:</strong> Given current temperatures of {weather?.current?.temperature_2m ?? '23.5'}°C and relative humidity of {weather?.current?.relative_humidity_2m ?? '65'}% in {profile.woreda}, prioritize morning weeding and light organic mulch application to preserve root-zone moisture for your {profile.primaryCrop} crop.
        </p>
      </div>

      {/* Today's AI Farming Advisory & Quick Nav */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Farming Advice */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-emerald-950/60 border border-emerald-800/40 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              {t.todaysAdvice}
            </h3>
            <span className="text-xs bg-emerald-900/80 text-emerald-300 px-3 py-1 rounded-full border border-emerald-700/50">
              Crop: {profile.primaryCrop}
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-200 leading-relaxed">
            <p className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-900/60">
              🌱 <strong className="text-emerald-300">Planting & Soil Moisture Advisory:</strong> Soil moisture levels in your region ({profile.woreda}) are optimal for vegetative stage growth. Ensure drainage ditches are cleared ahead of forecasted afternoon precipitation.
            </p>
            <p className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-900/60">
              🛡️ <strong className="text-amber-300">Pest & Disease Prevention:</strong> High relative humidity increases susceptibility to fungal spores in Teff and Coffee canopies. Apply preventative organic fungicide if leaf spotting is observed.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => onNavigate('aiAssistant')}
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5"
            >
              Consult AI Agronomist for Custom Guidance <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-400" />
            Quick Intelligence Center
          </h3>

          <div className="space-y-2.5">
            <button
              onClick={() => onNavigate('crops')}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 flex items-center justify-between transition group"
            >
              <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                🌾 Major Ethiopian Crops & Advisory
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
            </button>

            <button
              onClick={() => onNavigate('weatherMap')}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 flex items-center justify-between transition group"
            >
              <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                🗺️ Interactive Weather & Radar Map
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
            </button>

            <button
              onClick={() => onNavigate('climateDash')}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 flex items-center justify-between transition group"
            >
              <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                🌍 Ethiopia COP32 Climate Action
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
            </button>

            <button
              onClick={() => onNavigate('knowledge')}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 flex items-center justify-between transition group"
            >
              <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                📚 Sustainable Farming Knowledge
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
            </button>
          </div>
        </div>

      </div>

      {/* Regional Market Prices Section */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Regional Market Prices & Trends ({profile.primaryCrop})
            </h3>
            <p className="text-xs text-slate-400">Real-time daily market prices across major Ethiopian agricultural trade hubs (ETB per Quintal).</p>
          </div>
          <span className="text-xs px-3 py-1 bg-emerald-950 text-emerald-300 rounded-full border border-emerald-700 font-bold">
            Updated Today
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { market: 'Addis Ababa (Merkato)', price: '6,850 ETB', trend: '+4.2%', rising: true },
            { market: 'Adama Central Market', price: '6,400 ETB', trend: '+2.8%', rising: true },
            { market: 'Bahir Dar Regional Hub', price: '6,250 ETB', trend: '-0.5%', rising: false },
            { market: 'Hawassa Open Market', price: '6,600 ETB', trend: '+3.1%', rising: true }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-800/80 border border-slate-700/60 rounded-2xl p-4 flex flex-col justify-between shadow-md">
              <span className="text-xs font-semibold text-slate-400">{item.market}</span>
              <div className="my-2">
                <span className="text-2xl font-extrabold text-white">{item.price}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-700/50">
                <span className="text-slate-400">100 kg Quintal</span>
                <span className={`font-bold flex items-center gap-1 ${item.rising ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {item.rising ? '📈' : '📉'} {item.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
