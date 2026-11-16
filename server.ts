import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize Google GenAI client if API key is present
const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// In-memory data store for persistent demo state / admin edits
const appState = {
  alerts: [
    {
      id: 'alt-1',
      type: 'Heavy Rainfall & Flood Risk',
      region: 'Amhara (Tana Basin & South Gondar)',
      severity: 'High',
      timing: 'Next 48 Hours',
      source: 'EMI / GIRMAICO Early Warning',
      confidence: '89%',
      action: 'Clear drainage channels around crops; move livestock to higher ground.',
      timestamp: new Date().toISOString(),
      active: true,
    },
    {
      id: 'alt-2',
      type: 'Moderate Drought Stress Watch',
      region: 'Somali Region (Gode & Liben Zones)',
      severity: 'Medium',
      timing: 'Ongoing (10-Day Outlook)',
      source: 'Copernicus / ECMWF Regional Model',
      confidence: '82%',
      action: 'Apply mulching to retain soil moisture; prioritize drip irrigation for vegetables.',
      timestamp: new Date().toISOString(),
      active: true,
    },
    {
      id: 'alt-3',
      type: 'Frost Advisory',
      region: 'Central Highlands (Shewa & Bale Mountains)',
      severity: 'Low',
      timing: 'Early Morning Hours',
      source: 'National Meteorological Agency',
      confidence: '78%',
      action: 'Cover sensitive seedling nurseries with protective fleece or straw.',
      timestamp: new Date().toISOString(),
      active: true,
    }
  ],
  crops: [
    {
      id: 'teff',
      nameEn: 'Teff (ነጭ ጤፍ)',
      nameAm: 'ጤፍ',
      nameOr: 'Xaafii',
      region: 'Amhara, Oromia, Tigray',
      growthDays: '90 - 130 days',
      plantingWindow: 'July - August (Kremt season)',
      waterNeeds: 'Moderate (350 - 450 mm)',
      soilType: 'Vertisols (heavy clay) & loams',
      pestRisk: 'Teff shootfly, red spider mite',
      currentStage: 'Tillering & Vegetative Growth',
      advisory: 'Ensure fields are well-drained as heavy Kremt rains peak. Monitor for shootfly symptoms in early seedlings.'
    },
    {
      id: 'maize',
      nameEn: 'Maize (በቆሎ)',
      nameAm: 'በቆሎ',
      nameOr: 'Boqqoolloo',
      region: 'Western Oromia, SNNPR, Amhara',
      growthDays: '120 - 150 days',
      plantingWindow: 'April - May (Belg) or June (Kremt)',
      waterNeeds: 'High (500 - 800 mm)',
      soilType: 'Well-drained fertile loam',
      pestRisk: 'Fall Armyworm, stalk borer',
      currentStage: 'Tasseling & Silking',
      advisory: 'Critical water requirement stage. Apply top-dress nitrogen fertilizer if soil moisture is adequate.'
    },
    {
      id: 'coffee',
      nameEn: 'Arabica Coffee (ቡና)',
      nameAm: 'ቡና',
      nameOr: 'Buna',
      region: 'Sidama, Oromia (Jimma, Yirgacheffe), SNNPR',
      growthDays: 'Perennial tree',
      plantingWindow: 'Beginning of rainy season (April / July)',
      waterNeeds: 'High (1200 - 1800 mm)',
      soilType: 'Deep, rich volcanic soils with high organic matter',
      pestRisk: 'Coffee Berry Disease (CBD), Leaf Rust',
      currentStage: 'Cherry Development & Maturation',
      advisory: 'Inspect canopy for CBD symptoms under humid rainy conditions. Maintain proper shade tree pruning.'
    },
    {
      id: 'wheat',
      nameEn: 'Wheat (ስንዴ)',
      nameAm: 'ስንዴ',
      nameOr: 'Qamadii',
      region: 'Arsi, Bale, Central Highlands',
      growthDays: '100 - 135 days',
      plantingWindow: 'June - July',
      waterNeeds: 'Moderate-High (450 - 600 mm)',
      soilType: 'Clay loam to heavy clay',
      pestRisk: 'Yellow Rust, Stem Rust (Ug99)',
      currentStage: 'Stem Elongation',
      advisory: 'Monitor leaves for yellow rust pustules. Apply fungicide if humid conditions persist.'
    },
    {
      id: 'enset',
      nameEn: 'Enset / False Banana (እንሰት)',
      nameAm: 'እንሰት',
      nameOr: 'Anseta',
      region: 'Sidama, Gurage, Wolaytta, Gedeo',
      growthDays: '3 - 5 years to maturity',
      plantingWindow: 'Year-round (best at rainy season start)',
      waterNeeds: 'High continuous moisture',
      soilType: 'Rich, fertile manure-amended soil',
      pestRisk: 'Enset Root Mealybug, Bacterial Wilt',
      currentStage: 'Active Leaf Expansion',
      advisory: 'Sanitize farming tools between plants to prevent bacterial wilt transmission.'
    }
  ],
  metrics: {
    registeredFarmers: 142580,
    activeFarmersMonthly: 98450,
    regionsCovered: 11,
    woredasCovered: 420,
    alertsDeliveredLast30Days: 312000,
    advisoryAdoptionRate: '76.4%',
    offlineSyncUsage: '42.8%'
  }
};

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'GIRMAICO AI Weather Intelligence API', timestamp: new Date().toISOString() });
});

// Weather API proxy / fallback data generator for Ethiopian regions
app.get('/api/weather', async (req, res) => {
  const region = (req.query.region as string) || 'addis_ababa';
  
  // Coordinates mapping for major Ethiopian locations
  const locations: Record<string, { lat: number; lon: number; name: string; elevation: string }> = {
    addis_ababa: { lat: 9.03, lon: 38.74, name: 'Addis Ababa (አዲስ አበባ)', elevation: '2,355m' },
    oromia_adama: { lat: 8.54, lon: 39.27, name: 'Adama, Oromia (አዳማ)', elevation: '1,712m' },
    amhara_bahirdar: { lat: 11.59, lon: 37.39, name: 'Bahir Dar, Amhara (ባህር ዳር)', elevation: '1,830m' },
    tigray_mekelle: { lat: 13.49, lon: 39.47, name: 'Mekelle, Tigray (መቀሌ)', elevation: '2,254m' },
    sidama_hawassa: { lat: 7.05, lon: 38.48, name: 'Hawassa, Sidama (ሀዋሳ)', elevation: '1,708m' },
    somali_jigjiga: { lat: 9.35, lon: 42.80, name: 'Jigjiga, Somali (ጅጅጋ)', elevation: '1,609m' },
    snpr_arba_minch: { lat: 6.02, lon: 37.55, name: 'Arba Minch, SNNPR (አርባ ምንጭ)', elevation: '1,285m' },
    afar_semera: { lat: 11.79, lon: 41.00, name: 'Semera, Afar (ሰመራ)', elevation: '403m' }
  };

  const loc = locations[region] || locations.addis_ababa;

  try {
    // Attempt live fetch from Open-Meteo
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,surface_pressure&hourly=temperature_2m,precipitation_probability,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code&timezone=auto`
    );
    
    if (response.ok) {
      const data = await response.json();
      return res.json({
        provider: 'Open-Meteo & Ethiopian Meteorological Institute Model',
        location: loc.name,
        elevation: loc.elevation,
        coordinates: { lat: loc.lat, lon: loc.lon },
        fetchedAt: new Date().toISOString(),
        current: data.current,
        hourly: data.hourly,
        daily: data.daily,
        status: 'live'
      });
    }
  } catch (err) {
    console.warn('Live weather fetch failed, returning robust fallback weather simulation:', err);
  }

  // Fallback simulated weather data
  res.json({
    provider: 'GIRMAICO Meteorological Simulation Engine',
    location: loc.name,
    elevation: loc.elevation,
    coordinates: { lat: loc.lat, lon: loc.lon },
    fetchedAt: new Date().toISOString(),
    current: {
      temperature_2m: 23.5,
      relative_humidity_2m: 65,
      apparent_temperature: 24.1,
      precipitation: 0.2,
      weather_code: 2, // partly cloudy / light rain
      wind_speed_10m: 12.4,
      surface_pressure: 1013.2
    },
    daily: {
      temperature_2m_max: [26, 27, 25, 24, 26, 28, 27],
      temperature_2m_min: [14, 15, 14, 13, 14, 16, 15],
      precipitation_sum: [0.0, 4.2, 12.5, 0.5, 0.0, 8.1, 2.3],
      weather_code: [1, 2, 61, 3, 1, 63, 2],
      time: ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7']
    },
    status: 'simulated'
  });
});

// Crops API
app.get('/api/crops', (req, res) => {
  res.json({ crops: appState.crops });
});

// Alerts API
app.get('/api/alerts', (req, res) => {
  res.json({ alerts: appState.alerts });
});

app.post('/api/alerts', (req, res) => {
  const newAlert = {
    id: 'alt-' + Date.now(),
    ...req.body,
    timestamp: new Date().toISOString(),
    active: true
  };
  appState.alerts.unshift(newAlert);
  res.json({ success: true, alert: newAlert });
});

// Admin metrics
app.get('/api/admin/metrics', (req, res) => {
  res.json({ metrics: appState.metrics });
});

// Gemini AI Farmer Assistant Endpoint
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { prompt, language, location, crop, context } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: 'Gemini API key is not configured. Please configure GEMINI_API_KEY in the AI Studio Secrets panel.'
      });
    }

    const systemInstruction = `You are GIRMAICO, a world-class AI agricultural scientist, professional meteorologist, and expert agronomist specializing in Ethiopian agriculture (Teff, Maize, Coffee, Wheat, Enset, pulses, irrigation, soil health, drought adaptation, and early warning systems). 
You are speaking with an Ethiopian farmer or agricultural extension officer.
Language requested: ${language || 'English'}.
Farmer Location: ${location || 'Ethiopia'}.
Selected Crop: ${crop || 'General Crop'}.
Context: ${context || 'General farming query'}.

Provide clear, highly practical, scientifically grounded, and respectful advice. Always consider local weather conditions, water conservation, sustainable farming, and safety in case of severe weather.
If responding in Amharic (አማርኛ), use natural, clear Amharic agricultural terminology.`;

    const modelName = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemInstruction}\n\nFarmer Question: ${prompt}` }]
        }
      ]
    });

    const reply = response.text || 'I am unable to process your request at the moment. Please try again.';
    res.json({ reply, model: modelName });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate AI response' });
  }
});

// Setup Vite middleware in development
if (process.env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const staticPath = path.resolve(__dirname, 'dist');
  app.use(express.static(staticPath));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(staticPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`GIRMAICO server running on http://0.0.0.0:${PORT}`);
});
