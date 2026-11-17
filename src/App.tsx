import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { AiAssistantView } from './components/AiAssistantView';
import { CropsView } from './components/CropsView';
import { CalendarView } from './components/CalendarView';
import { EarlyWarningView } from './components/EarlyWarningView';
import { WeatherMapView } from './components/WeatherMapView';
import { ClimateDashboardView } from './components/ClimateDashboardView';
import { KnowledgeView } from './components/KnowledgeView';
import { PlantHealthView } from './components/PlantHealthView';
import { CommunityForumView } from './components/CommunityForumView';
import { AdminView } from './components/AdminView';
import { ProfileModal } from './components/ProfileModal';
import { AuthModal } from './components/AuthModal';
import { LanguageCode, FarmerProfile, WeatherData, WeatherAlert } from './types';
import { offlineStorage } from './utils/offlineCache';

export default function App() {
  const [currentLang, setCurrentLang] = useState<LanguageCode>('en');
  const [selectedRegion, setSelectedRegion] = useState<string>('addis_ababa');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string>('SUPER_ADMIN');

  const [profile, setProfile] = useState<FarmerProfile>(() => {
    const saved = localStorage.getItem('girmaico_farmer_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      name: 'Abebe Kebede',
      phone: '+251 91 234 5678',
      language: 'en',
      region: 'Amhara',
      zone: 'East Gojjam',
      woreda: 'Debre Markos',
      village: 'Kebele 04',
      farmSize: '2.5 Hectares',
      primaryCrop: 'Teff (ጤፍ)',
      farmingSystem: 'Rainfed'
    };
  });

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Firebase Cloud Messaging (FCM) push notification listener initialization
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          console.log('FCM Notification permission granted for GIRMAICO early warnings.');
        }
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [cacheTimestamp, setCacheTimestamp] = useState<string | null>(null);

  // Fetch weather with offline caching and versioning key
  useEffect(() => {
    const cacheKey = `weather_${selectedRegion}`;
    if (!navigator.onLine) {
      const cached = offlineStorage.get<WeatherData>(cacheKey);
      if (cached.data) {
        setWeather(cached.data);
        setCacheTimestamp(cached.timestamp);
      }
      return;
    }

    fetch(`/api/weather?region=${selectedRegion}`)
      .then(res => res.json())
      .then(data => {
        setWeather(data);
        offlineStorage.save(cacheKey, data);
        setCacheTimestamp(new Date().toISOString());
      })
      .catch(err => {
        console.warn('Weather fetch failed, loading offline cache:', err);
        const cached = offlineStorage.get<WeatherData>(cacheKey);
        if (cached.data) {
          setWeather(cached.data);
          setCacheTimestamp(cached.timestamp);
        }
      });
  }, [selectedRegion, isOnline]);

  // Fetch alerts with offline caching and versioning key
  useEffect(() => {
    const cacheKey = 'climate_alerts';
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
  }, [isOnline]);

  const handleSaveProfile = (updated: FarmerProfile) => {
    setProfile(updated);
    setCurrentLang(updated.language);
    localStorage.setItem('girmaico_farmer_profile', JSON.stringify(updated));
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLang(lang);
    setProfile(prev => ({ ...prev, language: lang }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-['Plus_Jakarta_Sans','Noto_Sans_Ethiopic',sans-serif]">
      
      {/* Navbar */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
        isOnline={isOnline}
        cacheTimestamp={cacheTimestamp}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenAuth={() => setShowAuthModal(true)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            weather={weather}
            alerts={alerts}
            profile={profile}
            currentLang={currentLang}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'aiAssistant' && (
          <AiAssistantView
            profile={profile}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'crops' && (
          <CropsView currentLang={currentLang} />
        )}

        {activeTab === 'calendar' && (
          <CalendarView profile={profile} currentLang={currentLang} />
        )}

        {activeTab === 'earlyWarning' && (
          <EarlyWarningView currentLang={currentLang} />
        )}

        {activeTab === 'weatherMap' && (
          <WeatherMapView selectedRegion={selectedRegion} currentLang={currentLang} />
        )}

        {activeTab === 'climateDash' && (
          <ClimateDashboardView profile={profile} currentLang={currentLang} />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeView currentLang={currentLang} />
        )}

        {activeTab === 'plantHealth' && (
          <PlantHealthView profile={profile} currentLang={currentLang} />
        )}

        {activeTab === 'community' && (
          <CommunityForumView profile={profile} currentLang={currentLang} />
        )}

        {activeTab === 'adminCenter' && (
          <AdminView currentLang={currentLang} userRole={userRole} />
        )}
      </main>

      {/* Profile Modal */}
      {showProfileModal && (
        <ProfileModal
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          currentProfile={profile}
          onLogin={(updated, role) => {
            setProfile(updated);
            setUserRole(role);
            localStorage.setItem('girmaico_farmer_profile', JSON.stringify(updated));
          }}
          onClose={() => setShowAuthModal(false)}
        />
      )}

      {/* Creator & Contact Footer */}
      <footer className="mt-16 bg-slate-900 border-t border-emerald-900/50 py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 space-y-2">
        <div className="max-w-4xl mx-auto space-y-1">
          <p className="font-bold text-emerald-400 text-sm">
            GIRMAICO — Ethiopian AI Weather Intelligence & Climate-Smart Agriculture Platform
          </p>
          <p className="text-slate-300">
            Created by <strong className="text-white">Mr. Girma Haile Bunaro</strong>, Founder & Visionary, <strong>Girmaic AI Technology Trading One Member PLC</strong>, Dire Dawa, Ethiopia.
          </p>
          <p className="text-slate-400">
            📧 Email: <a href="mailto:girmaiclogic2018@gmail.com" className="text-emerald-400 hover:underline">girmaiclogic2018@gmail.com</a> | 📱 Phone / Telegram & WhatsApp: <strong className="text-white">+251982322266</strong>
          </p>
          <p className="text-[10px] text-slate-500 pt-2">
            © 2026 Girmaic AI Technology Trading One Member PLC. All rights reserved. Prepared for COP32 Climate Action & African Agricultural Innovation.
          </p>
        </div>
      </footer>

    </div>
  );
}
