import React from 'react';
import { Shirt, Lightbulb, CheckCircle2, ShieldAlert, Sparkles, Umbrella, Sun, Wind } from 'lucide-react';
import { SmartRecommendation } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface SmartRecommendationsProps {
  recommendation: SmartRecommendation;
}

export const SmartRecommendations: React.FC<SmartRecommendationsProps> = ({ recommendation }) => {
  return (
    <div
      id="smart-recommendations-card"
      className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-6 sm:p-8 shadow-xl shadow-sky-900/5 space-y-6 text-slate-800"
    >
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200/80 pb-4 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
            <Sparkles className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Smart Planning & Outfit Guide</h2>
            <p className="text-xs text-slate-500">Automated environmental intelligence based on atmospheric telemetry</p>
          </div>
        </div>

        {/* Quick Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {recommendation.umbrellaNeeded && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
              <Umbrella className="w-3.5 h-3.5" /> Umbrella
            </span>
          )}
          {recommendation.sunscreenNeeded && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
              <Sun className="w-3.5 h-3.5" /> SPF 30+
            </span>
          )}
          {recommendation.windWarning && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
              <Wind className="w-3.5 h-3.5" /> High Winds
            </span>
          )}
        </div>
      </div>

      {/* Summary Highlight Banner */}
      <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-amber-50/40 border border-sky-200/80 rounded-2xl p-5 flex items-start gap-3.5 shadow-sm">
        <div className="p-2 bg-amber-400/20 border border-amber-300/60 rounded-xl text-amber-600 shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-widest font-extrabold text-amber-700 mb-1">Executive Weather Briefing</h3>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">{recommendation.summary}</p>
        </div>
      </div>

      {/* Grid: What to Wear vs Activity Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Clothing Recommendations */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Shirt className="w-4 h-4 text-amber-500" />
            <span>Recommended Outfit</span>
          </div>

          <ul className="space-y-2.5">
            {recommendation.clothing.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-xs font-semibold text-slate-800 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Outdoor Activity Index */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Activity Readiness Index</span>
          </div>

          <div className="space-y-3">
            {recommendation.activities.map((act) => {
              const scoreBadge =
                act.score >= 80
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : act.score >= 60
                  ? 'bg-sky-50 text-sky-700 border-sky-200'
                  : act.score >= 40
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200';

              const barColor =
                act.score >= 80
                  ? 'bg-emerald-500'
                  : act.score >= 60
                  ? 'bg-sky-500'
                  : act.score >= 40
                  ? 'bg-amber-500'
                  : 'bg-rose-500';

              return (
                <div key={act.name} className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <WeatherIcon name={act.icon} className="w-4 h-4 text-amber-500" />
                      <span>{act.name}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${scoreBadge}`}>
                      {act.status} ({act.score}%)
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${act.score}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-600 leading-normal pt-0.5">{act.note}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Weather Pro-Tips List */}
      {recommendation.tips.length > 0 && (
        <div className="space-y-2.5 pt-2 border-t border-slate-200/80">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Important Weather Takeaways
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {recommendation.tips.map((tip, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200/80 p-3 rounded-2xl"
              >
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
