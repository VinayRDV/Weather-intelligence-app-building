import React from 'react';
import { Calendar, Droplets } from 'lucide-react';
import { DailyForecast, TemperatureUnit } from '../types';
import { getWeatherConditionInfo, formatTemp, formatDate } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface Forecast7DayProps {
  daily: DailyForecast;
  unit: TemperatureUnit;
}

export const Forecast7Day: React.FC<Forecast7DayProps> = ({ daily, unit }) => {
  if (!daily || !daily.time || daily.time.length === 0) return null;

  // Calculate global min and max for relative temperature range bars
  const allMax = Math.max(...daily.temperature_2m_max);
  const allMin = Math.min(...daily.temperature_2m_min);
  const tempSpan = Math.max(1, allMax - allMin);

  return (
    <div id="forecast-7day-card" className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[32px] p-5 sm:p-6 shadow-xl shadow-sky-900/5 space-y-4 text-slate-800">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-600 shadow-sm">
            <Calendar className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">7-Day Extended Outlook</h2>
            <p className="text-[11px] text-slate-500">Daily temperature ranges & precipitation forecast</p>
          </div>
        </div>
        <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200 hidden sm:inline-block">
          7-Day Outlook
        </span>
      </div>

      {/* Grid of 7 Day Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {daily.time.slice(0, 7).map((dateStr, idx) => {
          const weathercode = daily.weathercode[idx];
          const maxTemp = daily.temperature_2m_max[idx];
          const minTemp = daily.temperature_2m_min[idx];
          const precip = daily.precipitation_sum[idx] ?? 0;
          const condition = getWeatherConditionInfo(weathercode);
          const { dayName, formattedDate, isToday } = formatDate(dateStr);

          // Calculate percentage offsets for visual temperature bar
          const minPercent = Math.max(0, Math.min(100, ((minTemp - allMin) / tempSpan) * 100));
          const maxPercent = Math.max(0, Math.min(100, ((maxTemp - allMin) / tempSpan) * 100));
          const barWidth = Math.max(12, maxPercent - minPercent);

          return (
            <div
              key={dateStr}
              className={`relative rounded-2xl p-3 transition-all duration-200 border flex flex-col justify-between shadow-xs ${
                isToday
                  ? 'bg-sky-50/90 border-sky-300 ring-2 ring-sky-400/20 shadow-md'
                  : 'bg-slate-50/80 hover:bg-white border-slate-200/80'
              }`}
            >
              {/* Day & Today Badge */}
              <div className="flex items-center justify-between mb-1.5">
                <div>
                  <span className={`text-xs font-extrabold ${isToday ? 'text-sky-700' : 'text-slate-900'}`}>
                    {dayName}
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 ml-1">
                    {formattedDate}
                  </span>
                </div>
                {isToday && (
                  <span className="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[9px] font-black uppercase tracking-wider">
                    Today
                  </span>
                )}
              </div>

              {/* Weather Icon & Short Description */}
              <div className="my-1.5 flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-amber-50 border border-amber-200/80 shrink-0 shadow-xs">
                  <WeatherIcon name={condition.icon} className="w-5 h-5 text-amber-500" />
                </div>
                <span className="text-[11px] font-bold text-slate-800 line-clamp-1 leading-snug" title={condition.description}>
                  {condition.description}
                </span>
              </div>

              {/* Temps & Range Bar */}
              <div className="space-y-1.5 pt-1.5 border-t border-slate-200/80 text-[11px]">
                {/* Temps */}
                <div className="flex items-center justify-between font-black">
                  <span className="text-amber-600">{formatTemp(maxTemp, unit)}</span>
                  <span className="text-sky-600">{formatTemp(minTemp, unit)}</span>
                </div>

                {/* Range Bar */}
                <div className="w-full bg-slate-200/80 rounded-full h-1.5 relative overflow-hidden">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-500"
                    style={{
                      left: `${minPercent}%`,
                      width: `${barWidth}%`,
                    }}
                  />
                </div>

                {/* Precip */}
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5 font-semibold">
                  <div className="flex items-center gap-1">
                    <Droplets className="w-3 h-3 text-sky-600" />
                    <span>Precip:</span>
                  </div>
                  <span className={precip > 0 ? 'text-blue-600 font-bold' : 'opacity-60'}>
                    {precip > 0 ? `${precip.toFixed(1)}mm` : '0mm'}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
