export type LanguageCode = 
  | 'en' 
  | 'am' 
  | 'om' 
  | 'ti' 
  | 'so' 
  | 'aa' 
  | 'sd' 
  | 'wo';

export interface FarmerProfile {
  name: string;
  phone: string;
  language: LanguageCode;
  region: string;
  zone: string;
  woreda: string;
  village: string;
  farmSize: string;
  primaryCrop: string;
  farmingSystem: 'Rainfed' | 'Irrigated' | 'Mixed';
}

export interface WeatherData {
  provider: string;
  location: string;
  elevation: string;
  coordinates: { lat: number; lon: number };
  fetchedAt: string;
  status: 'live' | 'simulated';
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    surface_pressure: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    weather_code: number[];
    time: string[];
  };
}

export interface CropItem {
  id: string;
  nameEn: string;
  nameAm: string;
  nameOr: string;
  region: string;
  growthDays: string;
  plantingWindow: string;
  waterNeeds: string;
  soilType: string;
  pestRisk: string;
  currentStage: string;
  advisory: string;
}

export interface WeatherAlert {
  id: string;
  type: string;
  region: string;
  severity: 'High' | 'Medium' | 'Low';
  timing: string;
  source: string;
  confidence: string;
  action: string;
  timestamp: string;
  active: boolean;
}
