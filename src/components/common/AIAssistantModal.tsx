import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { ApiService } from '../../services/api';
import { useStore } from '../../context/StoreContext';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose }) => {
  const { navigate } = useStore();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ enabled: boolean; message?: string; recommendation?: string } | null>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    'Best EDC travel accessories under $60',
    'Minimalist home office desk setup gear',
    'Tech lover gift recommendations',
    'Top rated audio gear for daily commute'
  ];

  const handleAskAI = async (queryText?: string) => {
    const textToSend = queryText || prompt;
    if (!textToSend.trim() || loading) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await ApiService.getAIRecommendation(textToSend);
      setResult(res);
    } catch (err) {
      setResult({
        enabled: false,
        message: 'Could not connect to AI service right now. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight flex items-center gap-2">
                <span>ELITEHIVE AI Concierge</span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  Gemini AI
                </span>
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">Instant smart product recommendations & gift assistance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Default Quick Options */}
          {!result && !loading && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Suggested Prompts:</p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setPrompt(q);
                      handleAskAI(q);
                    }}
                    className="text-xs bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-slate-200 hover:border-amber-300 rounded-xl px-3 py-2 transition-all text-left flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="py-8 text-center space-y-3">
              <div className="inline-flex p-3 rounded-2xl bg-amber-50 text-amber-600 animate-spin">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-700">Analyzing product catalog with Gemini AI...</p>
            </div>
          )}

          {/* Result Box */}
          {result && (
            <div className="space-y-4">
              {result.enabled ? (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-wider">
                    <Bot className="w-4 h-4 text-amber-500" />
                    <span>Gemini Recommendation:</span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-line text-slate-700">
                    {result.recommendation}
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/shop');
                    }}
                    className="w-full mt-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4 text-amber-400" />
                    <span>Browse Matching Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>AI Assistant Info</span>
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    {result.message || 'Gemini AI shopping assistant is optional. Configure GEMINI_API_KEY in environment variables to activate AI suggestions.'}
                  </p>
                  <p className="text-xs text-slate-600">
                    You can browse all curated products directly in our Shop catalog anytime.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAI();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask AI e.g. 'Best gift for travel'..."
              className="flex-1 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="p-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              aria-label="Submit query to AI"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
