import React, { useState } from 'react';
import { X, User, MapPin, Sprout, Globe, Check } from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';

interface ProfileModalProps {
  profile: FarmerProfile;
  onSave: (updated: FarmerProfile) => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ profile, onSave, onClose }) => {
  const [formData, setFormData] = useState<FarmerProfile>({ ...profile });

  const regions = [
    'Addis Ababa', 'Oromia', 'Amhara', 'Tigray', 'Sidama', 
    'Somali', 'SNNPR', 'Afar', 'Benishangul-Gumuz', 'Gambela', 'Harari'
  ];

  const crops = [
    'Teff (ጤፍ)', 'Maize (በቆሎ)', 'Arabica Coffee (ቡና)', 
    'Wheat (ስንዴ)', 'Enset (እንሰት)', 'Barley (ገብስ)', 'Sorghum (ማሽላ)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Farmer Profile & Settings</h2>
              <p className="text-xs text-slate-400">Customize your location, primary crop, and language</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="text-xs font-semibold text-slate-400">Farmer Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400">Region</label>
              <select
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400">Woreda / District</label>
              <input
                type="text"
                value={formData.woreda}
                onChange={(e) => setFormData({ ...formData, woreda: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Primary Crop</label>
            <select
              value={formData.primaryCrop}
              onChange={(e) => setFormData({ ...formData, primaryCrop: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
            >
              {crops.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400">Farm Size (Hectares)</label>
              <input
                type="text"
                value={formData.farmSize}
                onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400">Farming System</label>
              <select
                value={formData.farmingSystem}
                onChange={(e) => setFormData({ ...formData, farmingSystem: e.target.value as any })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white mt-1"
              >
                <option value="Rainfed">Rainfed (Kremt/Belg)</option>
                <option value="Irrigated">Irrigated</option>
                <option value="Mixed">Mixed System</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white text-sm font-semibold shadow-lg flex items-center gap-2"
            >
              <Check className="w-4 h-4" /> Save Preferences
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
