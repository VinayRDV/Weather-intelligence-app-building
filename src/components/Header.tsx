import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, Sparkles, X, Loader2 } from 'lucide-react';
import { GeoLocationResult, TemperatureUnit } from '../types';
import { searchCities, POPULAR_CITIES } from '../utils/api';

interface HeaderProps {
  onSelectCity: (city: GeoLocationResult) => void;
  selectedCity: GeoLocationResult | null;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  isLoading: boolean;
  onUseLocation: () => void;
  onSearchNotFound?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectCity,
  selectedCity,
  unit,
  onToggleUnit,
  isLoading,
  onUseLocation,
  onSearchNotFound,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocationResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Debounced search logic for live city autocomplete
  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await searchCities(query, 6);
        setSuggestions(results);
        setShowDropdown(true);
      } catch (err) {
        console.error('Failed to search cities:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const results = await searchCities(query, 1);
      if (results && results.length > 0) {
        onSelectCity(results[0]);
        setShowDropdown(false);
        setQuery('');
      } else {
        setShowDropdown(false);
        if (onSearchNotFound) {
          onSearchNotFound(query);
        }
      }
    } catch (err) {
      console.error(err);
      if (onSearchNotFound) {
        onSearchNotFound(query);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectSuggestion = (city: GeoLocationResult) => {
    onSelectCity(city);
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <header className="bg-white/85 backdrop-blur-2xl border-b border-sky-100 sticky top-0 z-40 text-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
                <Sparkles className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1">
                  Weather<span className="font-light text-sky-600">Intelligence</span>
                </h1>
                <p className="text-[11px] text-slate-500 leading-none font-medium">
                  Open-Meteo Precision Forecast Platform
                </p>
              </div>
            </div>

            {/* Mobile Unit Toggle & Geolocation Button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                id="btn-use-location-mobile"
                onClick={onUseLocation}
                title="Use Current Location"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all border border-slate-200"
              >
                <Navigation className="w-4 h-4 text-sky-600" />
              </button>
              
              <button
                type="button"
                id="btn-unit-toggle-mobile"
                onClick={onToggleUnit}
                className="px-3 py-1 rounded-xl bg-sky-600 border border-sky-600 text-xs font-bold text-white shadow-sm"
              >
                °{unit}
              </button>
            </div>
          </div>

          {/* Search Box with Autocomplete */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-lg mx-0 md:mx-4">
            <form onSubmit={handleFormSubmit} className="relative">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  id="city-search-input"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Search city (e.g. Copenhagen, Tokyo, Paris)..."
                  className="w-full bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-slate-900 text-sm placeholder:text-slate-400 pl-10 pr-24 py-2.5 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 backdrop-blur-xl transition-all outline-none"
                />

                <div className="absolute right-2 flex items-center gap-1">
                  {query && (
                    <button
                      type="button"
                      id="btn-clear-search"
                      onClick={() => setQuery('')}
                      className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {isSearching ? (
                    <Loader2 className="w-4 h-4 text-sky-600 animate-spin mr-2" />
                  ) : (
                    <button
                      type="submit"
                      id="btn-search-submit"
                      disabled={!query.trim()}
                      className="px-3.5 py-1 text-xs font-bold bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white rounded-xl shadow-sm transition-all"
                    >
                      Search
                    </button>
                  )}
                </div>
              </div>
            </form>

            {/* Live Autocomplete Dropdown */}
            {showDropdown && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-2xl shadow-xl py-2 z-50 overflow-hidden divide-y divide-slate-100">
                {suggestions.map((city) => (
                  <button
                    key={`${city.id}-${city.latitude}-${city.longitude}`}
                    type="button"
                    onClick={() => handleSelectSuggestion(city)}
                    className="w-full text-left px-4 py-2.5 hover:bg-sky-50/80 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-sky-600 group-hover:scale-110 transition-transform shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900 text-sm">{city.name}</span>
                        <span className="text-xs text-slate-500 ml-1.5">
                          {[city.admin1, city.country].filter(Boolean).join(', ')}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Dropdown Empty State */}
            {showDropdown && query.trim().length >= 2 && !isSearching && suggestions.length === 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-2xl border border-rose-200 rounded-2xl shadow-xl p-4 z-50 text-center">
                <p className="text-xs font-semibold text-slate-800">
                  No cities found for <span className="text-rose-600 font-bold">&quot;{query}&quot;</span>
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Check spelling or press Enter to trigger fallback search banner.
                </p>
              </div>
            )}
          </div>

          {/* Controls: Geolocation & Unit Toggle (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              id="btn-use-location-desktop"
              onClick={onUseLocation}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-xs font-semibold text-slate-700 border border-slate-200 transition-all shadow-sm"
            >
              <Navigation className="w-3.5 h-3.5 text-sky-600" />
              <span>Location</span>
            </button>

            <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
              <button
                type="button"
                id="btn-unit-celsius"
                onClick={() => unit !== 'C' && onToggleUnit()}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  unit === 'C'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                °C
              </button>
              <button
                type="button"
                id="btn-unit-fahrenheit"
                onClick={() => unit !== 'F' && onToggleUnit()}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  unit === 'F'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                °F
              </button>
            </div>
          </div>

        </div>

        {/* Quick Location Pills */}
        <div className="flex items-center gap-2 pt-3 overflow-x-auto no-scrollbar text-xs">
          <span className="text-slate-500 font-semibold shrink-0 flex items-center gap-1 mr-1">
            Popular:
          </span>
          {POPULAR_CITIES.map((city) => {
            const isSelected = selectedCity?.name?.toLowerCase() === city.name.toLowerCase();
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city)}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all shrink-0 border ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 font-bold shadow-md shadow-sky-600/20'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-200'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
