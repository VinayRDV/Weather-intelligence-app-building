export interface GeoLocationResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string; // State or region name
  admin2?: string;
  country?: string;
  population?: number;
  timezone?: string;
}

export interface GeoCodingResponse {
  results?: GeoLocationResult[];
  generationtime_ms?: number;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature: number;
  windspeed: number;
  winddirection: number;
  is_day: number;
  weathercode: number;
}

export interface DailyForecast {
  time: string[];
  weathercode: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum: number[];
  uv_index_max?: number[];
  wind_speed_10m_max?: number[];
}

export interface HourlyForecast {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  weathercode: number[];
  precipitation_probability?: number[];
  apparent_temperature?: number[];
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  elevation: number;
  timezone: string;
  timezone_abbreviation: string;
  current_weather: CurrentWeather;
  daily: DailyForecast;
  hourly: HourlyForecast;
}

export type TemperatureUnit = 'C' | 'F';

export interface WeatherConditionInfo {
  description: string;
  category: 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm';
  icon: string; // Lucide icon identifier
  gradientClass: string;
  cardBgClass: string;
}

export interface ActivityRating {
  name: string;
  score: number; // 0 - 100
  status: 'Ideal' | 'Good' | 'Moderate' | 'Poor';
  icon: string;
  note: string;
}

export interface SmartRecommendation {
  clothing: string[];
  summary: string;
  activities: ActivityRating[];
  tips: string[];
  umbrellaNeeded: boolean;
  sunscreenNeeded: boolean;
  layersNeeded: boolean;
  windWarning: boolean;
}
