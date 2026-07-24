import React from 'react';
import { Gauge, Wind, Sun, Droplets, Compass, ShieldAlert } from 'lucide-react';
import { WeatherData, TemperatureUnit } from '../types';

interface WeatherMetricsProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export const WeatherMetrics: React.FC<WeatherMetricsProps> = ({ weather, unit }) => {
  const current = weather.current_weather;
  const uvMax = weather.daily?.uv_index_max?.[0] ?? 0;
  const maxWind = weather.daily?.wind_speed_10m_max?.[0] ?? current.windspeed;
  const currentHourIndex = new Date().getHours();
  const precipProb = weather.hourly?.precipitation_probability?.[currentHourIndex] ?? 0;
  const humidity = weather.hourly?.relative_humidity_2m?.[currentHourIndex] ?? 50;

  // Convert wind speed if in Fahrenheit unit
  const windDisplay = unit === 'F' ? Math.round(current.windspeed * 0.621371) : Math.round(current.windspeed);
  const maxWindDisplay = unit === 'F' ? Math.round(maxWind * 0.621371) : Math.round(maxWind);
  const windUnit = unit === 'F' ? 'mph' : 'km/h';

  // Compass cardinal direction calculator
  const getCardinalDirection = (angle: number): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(angle / 45) % 8];
  };

  return (
    <div id="weather-metrics-card" className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-6 sm:p-8 shadow-xl shadow-sky-900/5 space-y-6 text-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-600 shadow-sm">
            <Gauge className="w-5 h-5 stroke-[2.5]" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Atmospheric Diagnostics</h2>
        </div>
        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
          Elevation: {weather.elevation ?? '0'} m
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Wind Gauge */}
        <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-3xl p-5 flex flex-col justify-between space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <Wind className="w-4 h-4 text-sky-600" /> Wind Intelligence
            </span>
            <Compass className="w-4 h-4 text-amber-500" />
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-black text-slate-900">
              {windDisplay} <span className="text-xs font-semibold text-slate-500">{windUnit}</span>
            </div>
            <div className="text-xs text-slate-600 font-semibold">
              Direction: {getCardinalDirection(current.winddirection)} ({current.winddirection}°)
            </div>
          </div>

          <div className="text-[11px] text-slate-500 border-t border-slate-200/80 pt-2 font-medium">
            Peak Gust Today: <span className="text-amber-600 font-bold">{maxWindDisplay} {windUnit}</span>
          </div>
        </div>

        {/* Metric 2: UV Index Rating */}
        <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-3xl p-5 flex flex-col justify-between space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <Sun className="w-4 h-4 text-amber-500" /> UV Index
            </span>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
              {uvMax >= 8 ? 'Very High' : uvMax >= 6 ? 'High' : uvMax >= 3 ? 'Moderate' : 'Low'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-black text-amber-600">
              {uvMax.toFixed(1)} <span className="text-xs font-semibold text-slate-500">/ 11+</span>
            </div>

            {/* Scale Bar */}
            <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 h-full rounded-full"
                style={{ width: `${Math.min(100, (uvMax / 11) * 100)}%` }}
              />
            </div>
          </div>

          <div className="text-[11px] text-slate-500 border-t border-slate-200/80 pt-2 font-medium">
            {uvMax >= 6 ? 'Sun protection required (SPF 30+)' : 'Minimal skin protection needed.'}
          </div>
        </div>

        {/* Metric 3: Relative Humidity */}
        <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-3xl p-5 flex flex-col justify-between space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <Droplets className="w-4 h-4 text-sky-600" /> Relative Humidity
            </span>
            <span className="text-[10px] font-extrabold text-sky-700">{humidity}%</span>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-black text-slate-900">
              {humidity}%
            </div>

            <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div
                className="bg-sky-500 h-full rounded-full"
                style={{ width: `${humidity}%` }}
              />
            </div>
          </div>

          <div className="text-[11px] text-slate-500 border-t border-slate-200/80 pt-2 font-medium">
            Dew point atmosphere is {humidity > 70 ? 'humid' : humidity < 30 ? 'dry' : 'comfortable'}.
          </div>
        </div>

        {/* Metric 4: Precipitation Chance */}
        <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-3xl p-5 flex flex-col justify-between space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <ShieldAlert className="w-4 h-4 text-blue-600" /> Precip Probability
            </span>
            <span className="text-xs font-bold text-blue-600">{precipProb}%</span>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-black text-slate-900">
              {precipProb}% <span className="text-xs font-semibold text-slate-500">chance</span>
            </div>

            <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full"
                style={{ width: `${precipProb}%` }}
              />
            </div>
          </div>

          <div className="text-[11px] text-slate-500 border-t border-slate-200/80 pt-2 font-medium">
            Timezone: <span className="text-slate-800 font-mono font-bold">{weather.timezone_abbreviation || weather.timezone}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
