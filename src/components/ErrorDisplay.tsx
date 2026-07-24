import React from 'react';
import { AlertTriangle, RefreshCw, Search, MapPin } from 'lucide-react';
import { POPULAR_CITIES } from '../utils/api';
import { GeoLocationResult } from '../types';

interface ErrorDisplayProps {
  message: string;
  searchedCity?: string;
  onRetry: () => void;
  onSelectCity: (city: GeoLocationResult) => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  message,
  searchedCity,
  onRetry,
  onSelectCity,
}) => {
  return (
    <div id="error-display-card" className="max-w-2xl mx-auto my-12 px-4">
      <div className="bg-white/10 backdrop-blur-2xl border border-rose-400/40 rounded-[36px] p-8 text-center space-y-6 shadow-2xl text-white">
        
        {/* Error Icon */}
        <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-300/40 flex items-center justify-center text-rose-300 mx-auto shadow-xl backdrop-blur-md">
          <AlertTriangle className="w-8 h-8 stroke-[2.5]" />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">City Not Found or Connection Issue</h2>
          <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
            {message || `We couldn't retrieve weather telemetry for "${searchedCity || 'the requested location'}". Please check the spelling or select a popular city below.`}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            id="btn-error-retry"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs border border-white/30 backdrop-blur-md shadow-lg transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        </div>

        {/* Suggested Quick Cities */}
        <div className="border-t border-white/15 pt-6 space-y-3">
          <span className="text-xs font-bold text-white/60 uppercase tracking-widest">
            Try Searching One of These Popular Cities:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {POPULAR_CITIES.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 backdrop-blur-md transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-yellow-300" />
                <span>{city.name}, {city.country}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
