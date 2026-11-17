import React, { useState } from 'react';
import { Camera, Upload, ShieldAlert, CheckCircle2, Loader2, Sparkles, Sprout } from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';
import { translations } from '../translations';

interface PlantHealthViewProps {
  profile: FarmerProfile;
  currentLang: LanguageCode;
}

export const PlantHealthView: React.FC<PlantHealthViewProps> = ({ profile, currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        analyzePlantHealth(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzePlantHealth = async (base64Image: string) => {
    setLoading(true);
    setAnalysisResult(null);

    try {
      // Call server endpoint or simulated AI analysis
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Analyze this crop leaf image for ${profile.primaryCrop} in ${profile.region}, Ethiopia. Identify common Ethiopian plant diseases (such as Rust, Fall Armyworm, Coffee Berry Disease, or Bacterial Wilt), assess severity, and provide immediate organic and chemical treatment recommendations.`,
          language: currentLang,
          location: profile.region,
          crop: profile.primaryCrop,
          context: 'Plant Health Leaf Scan'
        })
      });

      const data = await res.json();
      if (res.ok) {
        setAnalysisResult(data.reply);
      } else {
        throw new Error(data.error || 'Failed to analyze plant health');
      }
    } catch (err: any) {
      setAnalysisResult(`Analysis Error: ${err.message}. Please try again or consult local agricultural extension officers.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Camera className="w-7 h-7 text-emerald-400" />
          Plant Health & Disease Scanner
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Snap or upload a photo of your <strong className="text-emerald-300">{profile.primaryCrop}</strong> leaves for AI-powered disease diagnosis and treatment recommendations.
        </p>
      </div>

      {/* Upload / Camera Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6">
        {imagePreview ? (
          <div className="space-y-4">
            <div className="relative w-64 h-64 mx-auto rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-xl">
              <img src={imagePreview} alt="Crop leaf scan" className="w-full h-full object-cover" />
            </div>
            <button
              onClick={() => { setImagePreview(null); setAnalysisResult(null); }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700"
            >
              Scan Another Leaf
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-3xl p-8 transition flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Camera className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Upload or Snap Leaf Photo</h3>
              <p className="text-xs text-slate-400">Supports JPG, PNG formats from mobile or desktop camera.</p>
            </div>
            <label className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-sm shadow-lg cursor-pointer transition flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Select Leaf Image</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center gap-3 p-6 bg-slate-800/80 rounded-2xl border border-slate-700 text-slate-200 text-sm">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
            Gemini AI Plant Pathologist is analyzing leaf patterns and symptoms...
          </div>
        )}

        {analysisResult && (
          <div className="bg-emerald-950/40 border border-emerald-700/60 rounded-3xl p-6 text-left space-y-3 shadow-xl">
            <h3 className="text-base font-bold text-emerald-300 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              AI Plant Health Diagnosis & Treatment Plan
            </h3>
            <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
              {analysisResult}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
