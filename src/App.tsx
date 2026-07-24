import React, { useState, useEffect, useCallback } from 'react';
import { GeoLocationResult, WeatherData, TemperatureUnit } from './types';
import { fetchWeatherData, searchCities, POPULAR_CITIES } from './utils/api';
import { generateSmartRecommendations } from './utils/recommendations';

import { Header } from './components/Header';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { SmartRecommendations } from './components/SmartRecommendations';
import { Forecast7Day } from './components/Forecast7Day';
import { InteractiveChart } from './components/InteractiveChart';
import { WeatherMetrics } from './components/WeatherMetrics';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorDisplay } from './components/ErrorDisplay';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<GeoLocationResult>(POPULAR_CITIES[0]); // Tokyo default
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load weather for a given city
  const loadWeatherForCity = useCallback(async (city: GeoLocationResult) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchWeatherData(city.latitude, city.longitude);
      setWeatherData(data);
      setSelectedCity(city);
    } catch (err: any) {
      console.error('Failed to load weather:', err);
      setErrorMessage(err?.message || 'City not found or Open-Meteo API error');
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load on mount
  useEffect(() => {
    loadWeatherForCity(POPULAR_CITIES[0]);
  }, [loadWeatherForCity]);

  // Handle City Selection
  const handleSelectCity = (city: GeoLocationResult) => {
    loadWeatherForCity(city);
  };

  // Handle Invalid City Search Submission
  const handleSearchNotFound = (query: string) => {
    setIsLoading(false);
    setErrorMessage(`No weather telemetry or location found matching "${query}". Please check the spelling or select a popular city below.`);
    setWeatherData(null);
  };

  // Toggle Temperature Unit
  const handleToggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  };

  // Browser Geolocation Trigger
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Attempt reverse geocode search if available, or construct location
          const userCity: GeoLocationResult = {
            id: 99999,
            name: 'Your Current Location',
            latitude,
            longitude,
            country: 'Geolocated',
          };
          
          // Try to get actual city name from Open-Meteo geocoding search or keep fallback
          const data = await fetchWeatherData(latitude, longitude);
          setWeatherData(data);
          setSelectedCity(userCity);
        } catch (err: any) {
          setErrorMessage('Unable to fetch weather for your current position.');
        } finally {
          setIsLoading(false);
        }
      },
      (error) => {
        setIsLoading(false);
        console.warn('Geolocation denied or failed:', error.message);
        alert('Could not retrieve current position. Please check browser location permissions.');
      }
    );
  };

  const recommendations = weatherData ? generateSmartRecommendations(weatherData) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/70 to-blue-100/60 text-slate-800 font-sans selection:bg-sky-500 selection:text-white flex flex-col relative overflow-x-hidden">
      {/* Background Ambient Glow Accents */}
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-sky-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-1/3 -right-40 w-[500px] h-[500px] bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed -bottom-40 left-1/3 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Sticky Glassmorphic Header */}
      <Header
        onSelectCity={handleSelectCity}
        selectedCity={selectedCity}
        unit={unit}
        onToggleUnit={handleToggleUnit}
        isLoading={isLoading}
        onUseLocation={handleUseLocation}
        onSearchNotFound={handleSearchNotFound}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10">
        {isLoading ? (
          <LoadingSkeleton />
        ) : errorMessage ? (
          <ErrorDisplay
            message={errorMessage}
            searchedCity={selectedCity?.name}
            onRetry={() => loadWeatherForCity(selectedCity)}
            onSelectCity={handleSelectCity}
          />
        ) : weatherData && recommendations ? (
          <>
            {/* Current Weather Card */}
            <CurrentWeatherCard
              weather={weatherData}
              city={selectedCity}
              unit={unit}
            />

            {/* Smart Planning Recommendations */}
            <SmartRecommendations recommendation={recommendations} />

            {/* 7-Day Forecast Grid Cards */}
            <Forecast7Day daily={weatherData.daily} unit={unit} />

            {/* Interactive Temperature Chart */}
            <InteractiveChart weather={weatherData} unit={unit} />

            {/* Weather Metrics Diagnostics */}
            <WeatherMetrics weather={weatherData} unit={unit} />
          </>
        ) : null}
      </main>

      {/* Frosted Glass Footer */}
      <footer className="bg-white/70 backdrop-blur-xl border-t border-sky-100 py-6 text-center text-xs text-slate-500 mt-12 relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 tracking-wide">Weather Intelligence</span>
            <span>·</span>
            <span className="opacity-80">Powered by Open-Meteo API</span>
          </div>
          <p className="opacity-80">
            Real-time weather forecasts, WMO code interpretation & smart outdoor planning engine.
          </p>
        </div>
      </footer>
    </div>
  );
}
