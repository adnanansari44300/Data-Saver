/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Languages, 
  Search, 
  Volume2, 
  Copy, 
  Maximize2, 
  Check, 
  Filter, 
  X,
  Compass,
  Smile,
  Utensils,
  AlertTriangle,
  ShoppingBag
} from "lucide-react";
import { TRANSLATION_LANGUAGES, PHRASES_BY_LANGUAGE } from "../data/translationData";
import { Phrase, TranslationLanguage } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onAddDataSaved: (kb: number) => void;
}

type CategoryType = "all" | "greetings" | "dining" | "navigation" | "emergency" | "shopping";

export default function TranslationDictionary({ onAddDataSaved }: Props) {
  const [targetLangCode, setTargetLangCode] = useState<string>("es");
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Flashcard fullscreen view
  const [fullscreenPhrase, setFullscreenPhrase] = useState<Phrase | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const activeLang = TRANSLATION_LANGUAGES.find(l => l.code === targetLangCode) || TRANSLATION_LANGUAGES[0];
  const phrases = PHRASES_BY_LANGUAGE[targetLangCode] || [];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onAddDataSaved(0.15); // Saved Google Translate API network query!
  };

  const speakPhrase = (phrase: Phrase) => {
    if (!window.speechSynthesis) {
      alert("Text-to-speech is not supported on this browser version.");
      return;
    }

    // Cancel current speeches
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(phrase.translation);
    
    // Attempt to map target language code to native TTS voices
    const langMap: Record<string, string> = {
      es: "es-ES",
      fr: "fr-FR",
      de: "de-DE",
      it: "it-IT",
      ja: "ja-JP",
      zh: "zh-CN",
      pt: "pt-BR",
      ar: "ar-SA"
    };

    utterance.lang = langMap[targetLangCode] || targetLangCode;
    utterance.rate = 0.85; // slightly slower for clearer travel instruction

    utterance.onstart = () => setSpeakingId(phrase.id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utterance);
    onAddDataSaved(0.3); // Saved network synthetic audio fetch!
  };

  const copyToClipboard = (phrase: Phrase) => {
    navigator.clipboard.writeText(phrase.translation);
    setCopiedId(phrase.id);
    setTimeout(() => setCopiedId(null), 2000);
    onAddDataSaved(0.05);
  };

  const filteredPhrases = phrases.filter(p => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = 
      p.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phonetic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "greetings": return <Smile className="w-3.5 h-3.5" />;
      case "dining": return <Utensils className="w-3.5 h-3.5" />;
      case "navigation": return <Compass className="w-3.5 h-3.5" />;
      case "emergency": return <AlertTriangle className="w-3.5 h-3.5" />;
      case "shopping": return <ShoppingBag className="w-3.5 h-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800" id="translation-dictionary">
      {/* Tool Header */}
      <div className="bg-white p-4 border-b border-slate-100 flex flex-col shrink-0 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
              <Languages className="w-5 h-5" id="languages-icon" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 leading-tight">Offline Dictionary</h2>
              <p className="text-xs text-slate-500">Fast survival pocket phrases</p>
            </div>
          </div>

          {/* Select Target Language */}
          <select
            value={targetLangCode}
            onChange={(e) => {
              setTargetLangCode(e.target.value);
              setSelectedCategory("all");
              setSearchQuery("");
              onAddDataSaved(0.6); // Saved loading full online translate dictionary
            }}
            className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            id="select-dictionary-language"
          >
            {TRANSLATION_LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name} ({lang.nativeName})
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={`Search common phrases in English or ${activeLang.name}...`}
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
            id="dictionary-phrase-search"
          />
        </div>

        {/* Category Filters Carousel */}
        <div className="flex space-x-1.5 overflow-x-auto pb-1 -mx-2 px-2 shrink-0 scrollbar-none" id="categories-carousel">
          {(["all", "greetings", "dining", "navigation", "emergency", "shopping"] as CategoryType[]).map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  onAddDataSaved(0.1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize shrink-0 transition-all flex items-center space-x-1 ${
                  isSelected 
                    ? "bg-indigo-600 text-white shadow-sm" 
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
                id={`btn-category-${cat}`}
              >
                {getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Phrase Cards List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="phrase-cards-grid">
          {filteredPhrases.map((phrase) => {
            const isCopied = copiedId === phrase.id;
            const isSpeaking = speakingId === phrase.id;
            return (
              <div 
                key={phrase.id}
                className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-slate-200 transition-all space-y-3"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className={`text-[9px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                      phrase.category === 'emergency' 
                        ? 'bg-rose-50 text-rose-600' 
                        : 'bg-slate-50 text-slate-400'
                    }`}>
                      {phrase.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">100% Offline</span>
                  </div>
                  
                  <div className="mt-2 space-y-0.5">
                    <h4 className="text-xs font-semibold text-slate-400">{phrase.english}</h4>
                    <p className="text-sm font-bold text-slate-800" dir={targetLangCode === "ar" ? "rtl" : "ltr"}>
                      {phrase.translation}
                    </p>
                    <p className="text-xs text-indigo-600 italic font-medium">
                      "{phrase.phonetic}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                  <button
                    onClick={() => speakPhrase(phrase)}
                    className={`p-1.5 rounded-lg border transition-colors flex items-center space-x-1 ${
                      isSpeaking 
                        ? "bg-indigo-50 border-indigo-200 text-indigo-600 animate-pulse" 
                        : "bg-slate-50 hover:bg-slate-100 border-slate-100 text-slate-500 hover:text-slate-700"
                    }`}
                    id={`btn-pronounce-${phrase.id}`}
                    title="Speak Pronunciation"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-semibold">Speak</span>
                  </button>

                  <div className="flex space-x-1">
                    <button
                      onClick={() => copyToClipboard(phrase)}
                      className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-500 hover:text-slate-700 rounded-lg transition-colors"
                      id={`btn-copy-${phrase.id}`}
                      title="Copy translation"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    
                    <button
                      onClick={() => {
                        setFullscreenPhrase(phrase);
                        onAddDataSaved(0.2);
                      }}
                      className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-500 hover:text-slate-700 rounded-lg transition-colors"
                      id={`btn-fullscreen-${phrase.id}`}
                      title="Show screen to local seller/driver"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredPhrases.length === 0 && (
            <div className="col-span-full text-center py-12 space-y-2 bg-white rounded-2xl border border-slate-100 p-6">
              <p className="text-xs text-slate-400 font-medium">No survival phrases found</p>
              <p className="text-[11px] text-slate-400">Try changing categories or resetting the search query.</p>
            </div>
          )}
        </div>
      </div>

      {/* Large visual flashcard screen overlay (Show Driver/Seller) */}
      <AnimatePresence>
        {fullscreenPhrase && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-6 backdrop-blur-xs"
            id="fullscreen-flashcard"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative flex flex-col justify-between h-[360px]"
            >
              <button
                onClick={() => setFullscreenPhrase(null)}
                className="absolute right-4 top-4 p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors"
                id="close-flashcard"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mt-4">
                <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Show This to Local Merchant / Driver
                </span>
                <p className="text-xs text-slate-400 mt-6 font-medium">English: "{fullscreenPhrase.english}"</p>
              </div>

              {/* Large Display Font for communication */}
              <div className="my-auto text-center px-2">
                <p 
                  className={`font-black text-slate-950 leading-snug tracking-tight text-3xl break-words`}
                  dir={targetLangCode === "ar" ? "rtl" : "ltr"}
                  id="flashcard-large-text"
                >
                  {fullscreenPhrase.translation}
                </p>
                <p className="text-sm text-indigo-600 italic font-semibold mt-2">
                  "{fullscreenPhrase.phonetic}"
                </p>
              </div>

              <div className="flex space-x-2 pt-4 border-t border-slate-100">
                <button
                  onClick={() => speakPhrase(fullscreenPhrase)}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-sm shadow-indigo-600/10 transition-colors"
                  id="flashcard-speak"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Pronounce Aloud</span>
                </button>
                <button
                  onClick={() => copyToClipboard(fullscreenPhrase)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold transition-colors"
                  id="flashcard-copy"
                >
                  Copy
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
