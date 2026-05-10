import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Volume2, Trash2, X, Play, RotateCcw, Search } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import { BOOK_DATA, LearningItem } from './data';

// Correct TTS model — gemini-2.5-flash-preview-tts (not gemini-3.1 which does not exist)
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

type Language = 'fr' | 'ar' | 'kab';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [language, setLanguage] = useState<Language>('fr');
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null);
  const [phrase, setPhrase] = useState<LearningItem[]>([]);
  const [isSpeakingPhrase, setIsSpeakingPhrase] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || process.env.GEMINI_API_KEY || '');
  const audioContextRef = useRef<AudioContext | null>(null);

  // Load phrase from localStorage
  useEffect(() => {
    const savedPhrase = localStorage.getItem('speakeasy_phrase');
    if (savedPhrase) {
      try {
        setPhrase(JSON.parse(savedPhrase));
      } catch (e) {
        console.error('Failed to parse saved phrase', e);
      }
    }
  }, []);

  // Save phrase to localStorage
  useEffect(() => {
    localStorage.setItem('speakeasy_phrase', JSON.stringify(phrase));
  }, [phrase]);

  // Update AI client when API key changes
  const genAI = useMemo(() => new GoogleGenAI({ apiKey }), [apiKey]);

  const allItems = useMemo(() => {
    return BOOK_DATA.flatMap(page => page.items);
  }, []);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    return allItems.filter(item => 
      item.label.fr.toLowerCase().includes(query) ||
      item.label.ar.toLowerCase().includes(query) ||
      item.label.kab.toLowerCase().includes(query)
    );
  }, [searchQuery, allItems]);

  const totalPages = BOOK_DATA.length;
  const page = BOOK_DATA[currentPage];

  // Helper to play raw PCM from Gemini
  const playPcm = async (base64Data: string) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }
      
      const audioBuffer = ctx.createBuffer(1, float32Array.length, 24000);
      audioBuffer.getChannelData(0).set(float32Array);
      
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      
      return new Promise<void>((resolve) => {
        source.onended = () => resolve();
        source.start();
      });
    } catch (err) {
      console.error("Audio playback error:", err);
      throw err;
    }
  };

  const speak = useCallback(async (item: LearningItem) => {
    // Add to phrase
    setPhrase(prev => [...prev, item]);
    
    const text = item.label[language];
    setIsSpeaking(item.id);

    try {
      // Use browser TTS for French as it's typically reliable
      if (language === 'fr' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'fr-FR';
        utterance.onend = () => setIsSpeaking(null);
        utterance.onerror = () => setIsSpeaking(null);
        window.speechSynthesis.speak(utterance);
      } else {
        // Use Gemini TTS for Arabic and Kabyle
        const prompt = language === 'kab' 
          ? `Pronounce this Kabyle (Tamazight) word clearly: ${text}` 
          : `Pronounce this Arabic word clearly: ${text}`;

        const response = await genAI.models.generateContent({
          model: TTS_MODEL,
          contents: [{ parts: [{ text: prompt }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          await playPcm(base64Audio);
        }
        setIsSpeaking(null);
      }
    } catch (error) {
      console.error(`Speech error for ${language}:`, error);
      setIsSpeaking(null);
    }
  }, [language, genAI]);

  const addToPhrase = (item: LearningItem) => {
    setPhrase(prev => [...prev, item]);
  };

  const speakPhrase = async () => {
    if (phrase.length === 0) return;
    setIsSpeakingPhrase(true);
    const fullText = phrase.map(item => item.label[language]).join(' ');

    try {
      if (language === 'fr' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.lang = 'fr-FR';
        utterance.onend = () => setIsSpeakingPhrase(false);
        utterance.onerror = () => setIsSpeakingPhrase(false);
        window.speechSynthesis.speak(utterance);
      } else {
        const prompt = language === 'kab' 
          ? `Pronounce this Kabyle sentence clearly, fluently and with natural prosody: ${fullText}` 
          : `Pronounce this Arabic sentence clearly: ${fullText}`;

        const response = await genAI.models.generateContent({
          model: TTS_MODEL,
          contents: [{ parts: [{ text: prompt }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          await playPcm(base64Audio);
        }
        setIsSpeakingPhrase(false);
      }
    } catch (error) {
      console.error("Phrase speech error:", error);
      setIsSpeakingPhrase(false);
    }
  };

  const removeFromPhrase = (index: number) => {
    setPhrase(prev => prev.filter((_, i) => i !== index));
  };
  // Cleanup AudioContext on unmount to prevent resource leaks on mobile
  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  const getCategoryStyle = (slug: string) => {
    switch (slug) {
      case 'base': return { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' };
      case 'sentiments': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' };
      case 'besoins': return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' };
      case 'situations': return { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' };
      case 'construction': return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' };
      case 'urgences': return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' };
      default: return { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' };
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Premium Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Play className="text-white fill-white w-5 h-5 ml-0.5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent hidden sm:block">
              SPEAKEASY <span className="font-medium text-indigo-600">AAC</span>
            </h1>
          </div>

          <div className="flex-1 max-w-2xl px-2">
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Rechercher un mot..."
                className="w-full bg-slate-100/50 border-transparent focus:bg-white focus:border-indigo-500/30 focus:ring-4 focus:ring-indigo-500/5 rounded-2xl py-2.5 pl-12 pr-4 transition-all outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-100 p-1 rounded-xl">
              {(['fr', 'ar', 'kab'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    language === lang 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Paramètres"
            >
              <RotateCcw size={20} className="rotate-45" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Phrase Builder Section - Glassmorphism */}
        <div className="mb-8 relative">
          <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[2.5rem] p-6 shadow-2xl shadow-slate-200/50 min-h-[140px] flex items-center justify-between gap-4">
            <div className="flex-1 overflow-x-auto pb-2 scrollbar-hide">
              <div className="flex gap-3 min-w-max items-center px-2">
                <AnimatePresence mode="popLayout">
                  {phrase.length === 0 ? (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-slate-400 font-medium ml-4 italic"
                    >
                      {language === 'fr' ? 'Composez votre message...' : 'ابدأ التحدث...'}
                    </motion.p>
                  ) : (
                    phrase.map((item, index) => (
                      <motion.div
                        key={`${item.id}-${index}`}
                        layout
                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        whileHover={{ y: -5 }}
                        className="relative group shrink-0"
                      >
                        <div className={`w-24 h-24 rounded-2xl bg-white border-2 p-1.5 shadow-sm transition-transform ${
                          getCategoryStyle(item.category || 'base').border
                        }`}>
                          <img 
                            src={item.image} 
                            alt={item.label[language]} 
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                        <button
                          onClick={() => removeFromPhrase(index)}
                          className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <X size={14} />
                        </button>
                        <p className="text-[10px] font-bold text-center mt-1 truncate max-w-[96px] uppercase tracking-tighter text-slate-600">
                          {item.label[language]}
                        </p>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={() => setPhrase([])}
                className="p-4 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all active:scale-95"
                disabled={phrase.length === 0}
              >
                <Trash2 size={24} />
              </button>
              <button
                onClick={speakPhrase}
                disabled={phrase.length === 0 || isSpeakingPhrase}
                className="p-5 bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-3xl shadow-xl shadow-indigo-200 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:grayscale"
              >
                <Volume2 size={32} />
              </button>
            </div>
          </div>
        </div>

        {/* Categories Tab Bar */}
        {!searchQuery && (
          <div className="flex gap-2 overflow-x-auto pb-6 mb-2 px-2 no-scrollbar" style={{scrollbarWidth:'none'}}>
            {BOOK_DATA.map((p, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentPage(i);
                  setSearchQuery('');
                }}
                className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300 border-2 ${
                  currentPage === i
                    ? `${getCategoryStyle(p.slug).bg} ${getCategoryStyle(p.slug).text} ${getCategoryStyle(p.slug).border} shadow-lg scale-105`
                    : 'bg-white text-slate-500 border-transparent hover:bg-slate-50'
                }`}
              >
                {p.title[language]}
              </button>
            ))}
          </div>
        )}

        {/* Pictogram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          <AnimatePresence mode="wait">
            {(filteredItems || page.items).map((item) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  addToPhrase(item);
                  speak(item);
                }}
                className={`bg-white rounded-3xl p-4 border-2 transition-all shadow-xl shadow-slate-200/40 relative overflow-hidden group ${
                  getCategoryStyle(item.category || page.slug).border
                }`}
              >
                {/* Decorative background element */}
                <div className={`absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150 ${
                  getCategoryStyle(item.category || page.slug).bg
                }`} />
                
                <div className="aspect-square mb-3 relative z-10">
                  <img 
                    src={item.image} 
                    alt={item.label[language]} 
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm font-black text-center text-slate-800 uppercase tracking-tight relative z-10">
                  {item.label[language]}
                </p>
                
                {isSpeaking === item.id && (
                  <motion.div 
                    layoutId="speaking"
                    className="absolute inset-0 bg-indigo-500/10 flex items-center justify-center backdrop-blur-[1px]"
                  >
                    <div className="flex gap-1">
                      {[0, 1, 2].map(n => (
                        <motion.div
                          key={n}
                          animate={{ height: [8, 16, 8] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: n * 0.1 }}
                          className="w-1 bg-indigo-500 rounded-full"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden border border-white"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Réglages</h2>
                  <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Clé API Gemini</label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="Saisissez votre clé API..."
                        className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500/20 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all text-sm font-mono"
                        value={apiKey}
                        onChange={(e) => {
                          const val = e.target.value;
                          setApiKey(val);
                          localStorage.setItem('gemini_api_key', val);
                        }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400 leading-relaxed px-1">
                      Votre clé est stockée localement sur votre navigateur. Elle est nécessaire pour la synthèse vocale intelligente.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowSettings(false)}
                  className="w-full mt-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                >
                  Enregistrer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200/60 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
          <button
            onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
            disabled={currentPage === 0}
            className="p-4 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-20 transition-all active:scale-95"
          >
            <ChevronLeft size={32} />
          </button>
          
          <div className="flex gap-2">
            {BOOK_DATA.map((_, i) => (
              <div 
                key={i} 
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentPage === i ? 'bg-indigo-600 w-10' : 'bg-slate-200 w-2.5'
                }`} 
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
            disabled={currentPage === totalPages - 1}
            className="p-4 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-20 transition-all active:scale-95"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </footer>
    </div>
  );
}
