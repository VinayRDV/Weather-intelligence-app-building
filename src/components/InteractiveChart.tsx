import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { TrendingUp, Clock, Calendar } from 'lucide-react';
import { WeatherData, TemperatureUnit } from '../types';
import { cToF, formatDate, getWeatherConditionInfo } from '../utils/weatherCodes';

interface InteractiveChartProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export const InteractiveChart: React.FC<InteractiveChartProps> = ({ weather, unit }) => {
  const [viewMode, setViewMode] = useState<'daily' | 'hourly'>('daily');

  if (!weather || !weather.daily) return null;

  // Prepare Daily Data
  const dailyData = weather.daily.time.slice(0, 7).map((timeStr, idx) => {
    const maxC = weather.daily.temperature_2m_max[idx];
    const minC = weather.daily.temperature_2m_min[idx];
    const precip = weather.daily.precipitation_sum[idx] ?? 0;
    const { dayName, formattedDate } = formatDate(timeStr);

    return {
      label: dayName,
      subLabel: formattedDate,
      maxTemp: unit === 'F' ? cToF(maxC) : Math.round(maxC),
      minTemp: unit === 'F' ? cToF(minC) : Math.round(minC),
      precip: Math.round(precip * 10) / 10,
      weathercode: weather.daily.weathercode[idx],
    };
  });

  // Prepare 24-Hour Hourly Data
  const hourlyData = (weather.hourly?.time || []).slice(0, 24).map((timeStr, idx) => {
    const dateObj = new Date(timeStr);
    const timeLabel = dateObj.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    const tempC = weather.hourly.temperature_2m[idx];
    const humidity = weather.hourly.relative_humidity_2m?.[idx] ?? 0;

    return {
      label: timeLabel,
      temp: unit === 'F' ? cToF(tempC) : Math.round(tempC),
      humidity,
      weathercode: weather.hourly.weathercode?.[idx] ?? 0,
    };
  });

  const chartUnitLabel = `°${unit}`;

  return (
    <div
      id="interactive-chart-card"
      className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-6 sm:p-8 shadow-xl shadow-sky-900/5 space-y-6 text-slate-800"
    >
      {/* Header with Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-600 shadow-sm">
            <TrendingUp className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {viewMode === 'daily' ? '7-Day Temperature Trend Chart' : '24-Hour Temperature Curve'}
            </h2>
            <p className="text-xs text-slate-500">
              Interactive visualization of maximum and minimum temperature projections
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 self-start sm:self-auto">
          <button
            type="button"
            id="chart-toggle-daily"
            onClick={() => setViewMode('daily')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'daily'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>7-Day Trend</span>
          </button>

          <button
            type="button"
            id="chart-toggle-hourly"
            onClick={() => setViewMode('hourly')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'hourly'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>24-Hour Forecast</span>
          </button>
        </div>
      </div>

      {/* Recharts Container */}
      <div className="w-full h-72 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === 'daily' ? (
            <AreaChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMaxTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorMinTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} unit={chartUnitLabel} />

              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    const condition = getWeatherConditionInfo(item.weathercode);
                    return (
                      <div className="bg-white/95 backdrop-blur-2xl border border-slate-200 p-3.5 rounded-2xl shadow-xl text-xs space-y-1.5 text-slate-800">
                        <div className="font-bold text-slate-900">
                          {item.label} ({item.subLabel})
                        </div>
                        <div className="text-slate-600 font-semibold">{condition.description}</div>
                        <div className="flex items-center gap-3 pt-1.5 border-t border-slate-100">
                          <span className="text-amber-600 font-extrabold">Max: {item.maxTemp}{chartUnitLabel}</span>
                          <span className="text-sky-600 font-extrabold">Min: {item.minTemp}{chartUnitLabel}</span>
                        </div>
                        {item.precip > 0 && (
                          <div className="text-blue-600 font-medium">Precipitation: {item.precip} mm</div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />

              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px', color: '#334155' }} />

              <Area
                type="monotone"
                dataKey="maxTemp"
                name={`Max Temp (${chartUnitLabel})`}
                stroke="#f59e0b"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorMaxTemp)"
              />
              <Area
                type="monotone"
                dataKey="minTemp"
                name={`Min Temp (${chartUnitLabel})`}
                stroke="#0284c7"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorMinTemp)"
              />
            </AreaChart>
          ) : (
            <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorHourlyTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} interval={2} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} unit={chartUnitLabel} />

              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    const condition = getWeatherConditionInfo(item.weathercode);
                    return (
                      <div className="bg-white/95 backdrop-blur-2xl border border-slate-200 p-3.5 rounded-2xl shadow-xl text-xs space-y-1 text-slate-800">
                        <div className="font-bold text-slate-900">{item.label}</div>
                        <div className="text-slate-600 font-semibold">{condition.description}</div>
                        <div className="text-amber-600 font-bold">
                          Temperature: {item.temp}{chartUnitLabel}
                        </div>
                        <div className="text-sky-600">Humidity: {item.humidity}%</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />

              <Area
                type="monotone"
                dataKey="temp"
                name={`Temperature (${chartUnitLabel})`}
                stroke="#0284c7"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorHourlyTemp)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
