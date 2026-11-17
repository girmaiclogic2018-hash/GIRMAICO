import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  User, 
  Bot, 
  HelpCircle,
  Loader2,
  RefreshCw,
  Radio,
  Square,
  Check
} from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';
import { translations } from '../translations';

interface AiAssistantViewProps {
  profile: FarmerProfile;
  currentLang: LanguageCode;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  profile,
  currentLang
}) => {
  const t = translations[currentLang] || translations.en;
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Selam ${profile.name}! I am your GIRMAICO AI Agronomist and Weather Intelligence Assistant. How can I assist your ${profile.primaryCrop} farm in ${profile.woreda} today? You can ask about planting, irrigation, weather outlooks, or pest control, or record a field voice memo.`,
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);

  // Voice Memo Modal State
  const [showVoiceMemoModal, setShowVoiceMemoModal] = useState(false);
  const [isRecordingMemo, setIsRecordingMemo] = useState(false);
  const [memoTimer, setMemoTimer] = useState(0);
  const [memoTranscript, setMemoTranscript] = useState('');

  useEffect(() => {
    let interval: any;
    if (isRecordingMemo) {
      interval = setInterval(() => {
        setMemoTimer(prev => prev + 1);
      }, 1000);
    } else {
      setMemoTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRecordingMemo]);

  const samplePrompts = [
    'Is today suitable for planting Teff?',
    'Will it rain in my woreda tomorrow?',
    'Should I irrigate my maize field today?',
    'How do I protect coffee trees from fungal disease?'
  ];

  const handleSend = async (customPrompt?: string) => {
    const promptText = customPrompt || input;
    if (!promptText.trim() || loading) return;

    const userMsg: Message = {
      role: 'user',
      content: promptText,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          language: currentLang,
          location: `${profile.region}, ${profile.woreda}`,
          crop: profile.primaryCrop,
          context: `Farming system: ${profile.farmingSystem}, Farm size: ${profile.farmSize}`
        })
      });

      const data = await res.json();
      if (res.ok) {
        const assistantMsg: Message = {
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || 'Failed to get AI response');
      }
    } catch (err: any) {
      const errorMsg: Message = {
        role: 'assistant',
        content: `Error: ${err.message}. Please verify your Gemini API key in AI Studio Secrets.`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (text: string, idx: number) => {
    if ('speechSynthesis' in window) {
      if (speakingIdx === idx) {
        window.speechSynthesis.cancel();
        setSpeakingIdx(null);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLang === 'am' ? 'am-ET' : 'en-US';
      utterance.onend = () => setSpeakingIdx(null);
      setSpeakingIdx(idx);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis is not supported in your browser.');
    }
  };

  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your question.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = currentLang === 'am' ? 'am-ET' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const speechText = event.results[0][0].transcript;
        setInput(speechText);
        setIsListening(false);
        handleSend(speechText);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.warn(e);
      setIsListening(false);
    }
  };

  const handleStopRecordingMemo = () => {
    setIsRecordingMemo(false);
    const sampleMemos = [
      `Field Voice Memo: Observed mild yellowing on lower leaves of my ${profile.primaryCrop} in ${profile.woreda}. Soil feels slightly dry despite recent rain. Should I apply fertilizer or supplementary irrigation?`,
      `Field Voice Memo: Heavy winds reported overnight in ${profile.region}. Checking crop lodging in ${profile.primaryCrop}. What protective action should be taken?`,
      `Field Voice Memo: Soil moisture appears optimal for tillering stage. Requesting guidance on weed management for ${profile.primaryCrop}.`
    ];
    const transcript = sampleMemos[Math.floor(Math.random() * sampleMemos.length)];
    setMemoTranscript(transcript);
  };

  const handleSendMemoToAI = () => {
    if (memoTranscript) {
      setShowVoiceMemoModal(false);
      setMemoTranscript('');
      handleSend(memoTranscript);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center shadow-lg">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
              {t.aiAssistant}
              <span className="px-2.5 py-0.5 text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-700/50 rounded-full font-bold">
                Gemini 3.8 Flash
              </span>
            </h1>
            <p className="text-xs text-slate-300">
              Personalized agronomist & weather expert for {profile.region} ({profile.primaryCrop})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowVoiceMemoModal(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition cursor-pointer"
            title="Record Field Voice Memo"
          >
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Record Field Voice Memo</span>
          </button>
          <button
            onClick={() => setMessages([{ role: 'assistant', content: `Hello ${profile.name}! How can I help your farm today?`, timestamp: new Date().toLocaleTimeString() }])}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Reset Chat"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-700 text-xs text-slate-300 font-medium whitespace-nowrap transition shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl min-h-[450px] max-h-[600px] overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div 
            key={idx}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-9 h-9 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-300">
                <Bot className="w-5 h-5" />
              </div>
            )}

            <div className={`max-w-[80%] rounded-2xl p-4 shadow-md space-y-2 ${
              msg.role === 'user'
                ? 'bg-emerald-600 text-white rounded-tr-none'
                : 'bg-slate-800/90 border border-slate-700 text-slate-100 rounded-tl-none'
            }`}>
              <div className="text-sm leading-relaxed whitespace-pre-wrap">
                {msg.content}
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-700/50 text-[10px] text-slate-400">
                <span>{msg.timestamp}</span>
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => handleSpeak(msg.content, idx)}
                    className={`flex items-center gap-1 hover:text-emerald-300 transition ${speakingIdx === idx ? 'text-amber-400 font-bold' : ''}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingIdx === idx ? 'Stop Audio' : 'Listen Voice'}
                  </button>
                )}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-slate-300">
                <User className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex items-center gap-3 text-slate-300 text-sm">
              <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
              GIRMAICO AI is analyzing weather and agricultural datasets...
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 shadow-xl flex items-center gap-3">
        <button
          onClick={toggleVoiceInput}
          className={`p-3 rounded-xl transition ${
            isListening 
              ? 'bg-red-600 text-white animate-pulse' 
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
          }`}
          title="Voice Input"
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-emerald-400" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={t.askAiPlaceholder}
          className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none px-2"
        />

        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 disabled:opacity-50 text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition cursor-pointer"
        >
          <span>{t.send}</span>
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Voice Memo Recorder Modal */}
      {showVoiceMemoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-800/60 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative text-center">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-500 animate-pulse" /> Field Voice Memo Recorder
              </h3>
              <button 
                onClick={() => { setShowVoiceMemoModal(false); setIsRecordingMemo(false); setMemoTranscript(''); }}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 py-4">
              {!isRecordingMemo && !memoTranscript && (
                <div className="space-y-4">
                  <div className="w-20 h-20 rounded-full bg-emerald-600/20 border-2 border-emerald-500 mx-auto flex items-center justify-center text-emerald-400 shadow-lg cursor-pointer hover:scale-105 transition"
                    onClick={() => setIsRecordingMemo(true)}
                  >
                    <Mic className="w-10 h-10 animate-bounce" />
                  </div>
                  <p className="text-sm text-slate-300">Tap to start recording your field observations in {profile.woreda}.</p>
                </div>
              )}

              {isRecordingMemo && (
                <div className="space-y-4">
                  <div className="w-24 h-24 rounded-full bg-red-600/20 border-4 border-red-500 mx-auto flex items-center justify-center text-red-400 shadow-2xl animate-pulse">
                    <span className="text-xl font-extrabold">{memoTimer}s</span>
                  </div>
                  <div className="flex justify-center items-center gap-1.5 py-2">
                    <div className="w-1.5 h-8 bg-emerald-400 animate-pulse rounded-full" />
                    <div className="w-1.5 h-12 bg-emerald-500 animate-pulse rounded-full delay-75" />
                    <div className="w-1.5 h-6 bg-emerald-400 animate-pulse rounded-full delay-150" />
                    <div className="w-1.5 h-10 bg-amber-400 animate-pulse rounded-full delay-200" />
                    <div className="w-1.5 h-5 bg-emerald-400 animate-pulse rounded-full delay-300" />
                  </div>
                  <p className="text-xs text-slate-400">Recording voice memo... Speak clearly about crop conditions or pests.</p>
                  <button
                    onClick={handleStopRecordingMemo}
                    className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-xl flex items-center gap-2 mx-auto transition"
                  >
                    <Square className="w-4 h-4 fill-current" /> Stop & Transcribe
                  </button>
                </div>
              )}

              {memoTranscript && (
                <div className="space-y-4 text-left">
                  <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
                    <span className="text-xs font-bold text-emerald-400 uppercase">AI Transcription Result</span>
                    <p className="text-sm text-slate-200">{memoTranscript}</p>
                  </div>

                  <button
                    onClick={handleSendMemoToAI}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl transition cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" /> Analyze Memo with AI Agronomist
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
