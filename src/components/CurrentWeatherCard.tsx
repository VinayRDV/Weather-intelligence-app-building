import React from 'react';
import { MapPin, Wind, Droplets, Thermometer, Compass, Calendar } from 'lucide-react';
import { GeoLocationResult, WeatherData, TemperatureUnit } from '../types';
import { getWeatherConditionInfo, formatTemp, cToF } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  city: GeoLocationResult;
  unit: TemperatureUnit;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ weather, city, unit }) => {
  const current = weather.current_weather;
  const condition = getWeatherConditionInfo(current.weathercode);
  const maxTempToday = weather.daily?.temperature_2m_max?.[0] ?? current.temperature;
  const minTempToday = weather.daily?.temperature_2m_min?.[0] ?? current.temperature;
  const precipToday = weather.daily?.precipitation_sum?.[0] ?? 0;

  // Approximate humidity from hourly array matching current hour
  const currentHourIndex = new Date().getHours();
  const humidity = weather.hourly?.relative_humidity_2m?.[currentHourIndex] ?? 65;
  const apparentTemp = weather.hourly?.apparent_temperature?.[currentHourIndex] ?? current.temperature;

  const formattedLocationName = city.name;
  const locationDetails = [city.admin1, city.country].filter(Boolean).join(', ');

  const windSpeedConverted = unit === 'F' ? Math.round(current.windspeed * 0.621371) : Math.round(current.windspeed);
  const windUnit = unit === 'F' ? 'mph' : 'km/h';

  return (
    <div
      id="current-weather-card"
      className="relative overflow-hidden rounded-[36px] bg-white/85 backdrop-blur-2xl border border-sky-100 p-6 md:p-8 shadow-xl shadow-sky-900/5 text-slate-800"
    >
      {/* Background Subtle Gradient Overlay */}
      <div
        className={`absolute -right-10 -top-10 w-96 h-96 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${condition.gradientClass} pointer-events-none`}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        
        {/* Left Side: Temperature & Main Specs */}
        <div className="space-y-4">
          
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5 text-sky-600" />
            <span className="font-bold">{formattedLocationName}</span>
            {locationDetails && <span className="opacity-75">· {locationDetails}</span>}
          </div>

          {/* Big Temperature Display */}
          <div className="flex items-baseline gap-5">
            <span className="text-7xl md:text-8xl font-black tracking-tight text-slate-900 drop-shadow-sm">
              {formatTemp(current.temperature, unit)}
            </span>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xl">
                <div className="p-2.5 bg-sky-100/80 rounded-2xl border border-sky-200 shadow-sm">
                  <WeatherIcon name={condition.icon} className="w-7 h-7 text-amber-500 shrink-0" />
                </div>
                <span>{condition.description}</span>
              </div>
              
              <span className="text-xs text-slate-500 mt-1 font-medium">
                Feels like {formatTemp(apparentTemp, unit)}
              </span>
            </div>
          </div>

          {/* Today's High & Low Range Pills */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-1.5 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="text-slate-500">High:</span>
              <span className="text-amber-600 font-bold">{formatTemp(maxTempToday, unit)}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="text-slate-500">Low:</span>
              <span className="text-sky-600 font-bold">{formatTemp(minTempToday, unit)}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="text-slate-500">Precip:</span>
              <span className="text-blue-600 font-bold">{precipToday.toFixed(1)} mm</span>
            </div>
          </div>

        </div>

        {/* Right Side: Key Weather Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 lg:w-auto w-full">
          
          {/* Wind Speed */}
          <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
              <Wind className="w-4 h-4 text-sky-600" />
              <span>Wind Speed</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900">
                {windSpeedConverted} <span className="text-xs font-semibold text-slate-500">{windUnit}</span>
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 font-medium">
                <Compass className="w-3 h-3 text-amber-500" />
                <span>{current.winddirection}° Dir</span>
              </div>
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
              <Droplets className="w-4 h-4 text-blue-600" />
              <span>Humidity</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900">
                {humidity}%
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-medium">
                {humidity > 70 ? 'High Moisture' : humidity < 30 ? 'Dry Air' : 'Comfortable'}
              </div>
            </div>
          </div>

          {/* UV Index */}
          <div className="bg-slate-50/80 hover:bg-white transition-all border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between col-span-2 sm:col-span-1 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
              <Thermometer className="w-4 h-4 text-amber-500" />
              <span>Max UV Index</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900">
                {weather.daily?.uv_index_max?.[0]?.toFixed(1) ?? 'N/A'}
              </div>
              <div className="text-[11px] text-amber-600 font-bold mt-1">
                {(weather.daily?.uv_index_max?.[0] ?? 0) >= 6 ? 'High Exposure' : 'Moderate'}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
