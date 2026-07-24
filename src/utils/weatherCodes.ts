import { WeatherConditionInfo } from '../types';

export const WMO_WEATHER_MAP: Record<number, WeatherConditionInfo> = {
  0: {
    description: 'Clear Sky',
    category: 'clear',
    icon: 'Sun',
    gradientClass: 'from-amber-500 via-orange-500 to-amber-600',
    cardBgClass: 'bg-gradient-to-br from-amber-50 to-orange-100 border-amber-200 text-amber-950',
  },
  1: {
    description: 'Mainly Clear',
    category: 'clear',
    icon: 'SunDim',
    gradientClass: 'from-sky-400 via-amber-400 to-amber-500',
    cardBgClass: 'bg-gradient-to-br from-sky-50 to-amber-50 border-sky-200 text-sky-950',
  },
  2: {
    description: 'Partly Cloudy',
    category: 'cloudy',
    icon: 'CloudSun',
    gradientClass: 'from-sky-400 via-blue-500 to-indigo-500',
    cardBgClass: 'bg-gradient-to-br from-sky-50 to-blue-100 border-sky-200 text-sky-950',
  },
  3: {
    description: 'Overcast',
    category: 'cloudy',
    icon: 'Cloud',
    gradientClass: 'from-slate-500 via-slate-600 to-gray-700',
    cardBgClass: 'bg-gradient-to-br from-slate-100 to-gray-200 border-slate-300 text-slate-900',
  },
  45: {
    description: 'Foggy',
    category: 'fog',
    icon: 'CloudFog',
    gradientClass: 'from-slate-400 via-stone-500 to-zinc-600',
    cardBgClass: 'bg-gradient-to-br from-zinc-100 to-slate-200 border-zinc-300 text-zinc-900',
  },
  48: {
    description: 'Depositing Rime Fog',
    category: 'fog',
    icon: 'CloudFog',
    gradientClass: 'from-slate-400 via-cyan-600 to-slate-700',
    cardBgClass: 'bg-gradient-to-br from-cyan-50 to-slate-200 border-cyan-200 text-cyan-950',
  },
  51: {
    description: 'Light Drizzle',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    gradientClass: 'from-blue-400 via-sky-500 to-indigo-600',
    cardBgClass: 'bg-gradient-to-br from-sky-50 to-blue-100 border-sky-200 text-blue-950',
  },
  53: {
    description: 'Moderate Drizzle',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    gradientClass: 'from-blue-500 via-indigo-500 to-slate-600',
    cardBgClass: 'bg-gradient-to-br from-blue-100 to-indigo-100 border-blue-200 text-blue-950',
  },
  55: {
    description: 'Dense Drizzle',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    gradientClass: 'from-blue-600 via-indigo-600 to-slate-700',
    cardBgClass: 'bg-gradient-to-br from-blue-100 to-slate-200 border-blue-300 text-blue-950',
  },
  56: {
    description: 'Light Freezing Drizzle',
    category: 'drizzle',
    icon: 'CloudSnow',
    gradientClass: 'from-cyan-500 via-blue-600 to-indigo-700',
    cardBgClass: 'bg-gradient-to-br from-cyan-100 to-blue-200 border-cyan-300 text-cyan-950',
  },
  57: {
    description: 'Dense Freezing Drizzle',
    category: 'drizzle',
    icon: 'CloudSnow',
    gradientClass: 'from-cyan-600 via-blue-700 to-indigo-800',
    cardBgClass: 'bg-gradient-to-br from-cyan-100 to-indigo-200 border-cyan-300 text-cyan-950',
  },
  61: {
    description: 'Slight Rain',
    category: 'rain',
    icon: 'CloudRain',
    gradientClass: 'from-blue-500 via-indigo-600 to-slate-700',
    cardBgClass: 'bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 text-blue-950',
  },
  63: {
    description: 'Moderate Rain',
    category: 'rain',
    icon: 'CloudRain',
    gradientClass: 'from-blue-600 via-indigo-700 to-slate-800',
    cardBgClass: 'bg-gradient-to-br from-blue-100 to-indigo-200 border-blue-300 text-indigo-950',
  },
  65: {
    description: 'Heavy Rain',
    category: 'rain',
    icon: 'CloudRainWind',
    gradientClass: 'from-blue-700 via-indigo-800 to-slate-900',
    cardBgClass: 'bg-gradient-to-br from-indigo-100 to-slate-300 border-indigo-400 text-slate-950',
  },
  66: {
    description: 'Light Freezing Rain',
    category: 'rain',
    icon: 'CloudSnow',
    gradientClass: 'from-teal-600 via-blue-700 to-slate-800',
    cardBgClass: 'bg-gradient-to-br from-teal-50 to-blue-200 border-teal-300 text-teal-950',
  },
  67: {
    description: 'Heavy Freezing Rain',
    category: 'rain',
    icon: 'CloudSnow',
    gradientClass: 'from-teal-700 via-blue-800 to-slate-900',
    cardBgClass: 'bg-gradient-to-br from-teal-100 to-slate-300 border-teal-400 text-slate-950',
  },
  71: {
    description: 'Slight Snow Fall',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-sky-300 via-indigo-400 to-slate-600',
    cardBgClass: 'bg-gradient-to-br from-sky-50 to-indigo-100 border-sky-200 text-sky-950',
  },
  73: {
    description: 'Moderate Snow Fall',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-blue-400 via-sky-500 to-slate-700',
    cardBgClass: 'bg-gradient-to-br from-blue-50 to-sky-100 border-blue-200 text-blue-950',
  },
  75: {
    description: 'Heavy Snow Fall',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-indigo-500 via-sky-600 to-slate-800',
    cardBgClass: 'bg-gradient-to-br from-indigo-100 to-sky-200 border-indigo-300 text-indigo-950',
  },
  77: {
    description: 'Snow Grains',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-cyan-400 via-blue-500 to-slate-600',
    cardBgClass: 'bg-gradient-to-br from-cyan-50 to-blue-100 border-cyan-200 text-cyan-950',
  },
  80: {
    description: 'Slight Rain Showers',
    category: 'rain',
    icon: 'CloudRain',
    gradientClass: 'from-sky-500 via-blue-600 to-indigo-700',
    cardBgClass: 'bg-gradient-to-br from-sky-100 to-blue-200 border-sky-300 text-blue-950',
  },
  81: {
    description: 'Moderate Rain Showers',
    category: 'rain',
    icon: 'CloudRain',
    gradientClass: 'from-blue-600 via-indigo-700 to-slate-800',
    cardBgClass: 'bg-gradient-to-br from-blue-100 to-indigo-200 border-blue-300 text-indigo-950',
  },
  82: {
    description: 'Violent Rain Showers',
    category: 'rain',
    icon: 'CloudRainWind',
    gradientClass: 'from-indigo-700 via-blue-900 to-slate-900',
    cardBgClass: 'bg-gradient-to-br from-indigo-200 to-slate-400 border-indigo-500 text-slate-950',
  },
  85: {
    description: 'Slight Snow Showers',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-sky-400 via-indigo-500 to-slate-600',
    cardBgClass: 'bg-gradient-to-br from-sky-100 to-indigo-200 border-sky-300 text-indigo-950',
  },
  86: {
    description: 'Heavy Snow Showers',
    category: 'snow',
    icon: 'Snowflake',
    gradientClass: 'from-indigo-600 via-sky-700 to-slate-800',
    cardBgClass: 'bg-gradient-to-br from-indigo-100 to-slate-300 border-indigo-400 text-slate-950',
  },
  95: {
    description: 'Thunderstorm',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    gradientClass: 'from-purple-600 via-indigo-800 to-slate-900',
    cardBgClass: 'bg-gradient-to-br from-purple-100 to-indigo-200 border-purple-300 text-purple-950',
  },
  96: {
    description: 'Thunderstorm with Hail',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    gradientClass: 'from-purple-700 via-indigo-900 to-slate-950',
    cardBgClass: 'bg-gradient-to-br from-purple-200 to-slate-300 border-purple-400 text-purple-950',
  },
  99: {
    description: 'Heavy Thunderstorm with Hail',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    gradientClass: 'from-violet-800 via-indigo-950 to-slate-950',
    cardBgClass: 'bg-gradient-to-br from-violet-200 to-slate-400 border-violet-500 text-slate-950',
  },
};

export function getWeatherConditionInfo(code: number): WeatherConditionInfo {
  return (
    WMO_WEATHER_MAP[code] || {
      description: 'Unknown Conditions',
      category: 'cloudy',
      icon: 'Cloud',
      gradientClass: 'from-slate-500 via-gray-600 to-slate-700',
      cardBgClass: 'bg-gradient-to-br from-gray-100 to-slate-200 border-gray-300 text-gray-900',
    }
  );
}

// Convert Celsius to Fahrenheit
export function cToF(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function formatTemp(tempCelsius: number, unit: 'C' | 'F'): string {
  if (unit === 'F') {
    return `${cToF(tempCelsius)}°F`;
  }
  return `${Math.round(tempCelsius)}°C`;
}

// Format date nicely (e.g., "Monday, Jul 24")
export function formatDate(dateString: string): { dayName: string; formattedDate: string; isToday: boolean } {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  
  const isToday =
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  const dayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
  const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return { dayName, formattedDate, isToday };
}
