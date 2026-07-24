import { GeoCodingResponse, GeoLocationResult, WeatherData } from '../types';

/**
 * Searches for a city using the Open-Meteo Geocoding API.
 */
export async function searchCities(cityName: string, count: number = 5): Promise<GeoLocationResult[]> {
  const trimmed = cityName.trim();
  if (!trimmed) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=${count}&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding server error (${response.status})`);
  }

  const data: GeoCodingResponse = await response.json();
  if (!data.results || data.results.length === 0) {
    return [];
  }

  return data.results;
}

/**
 * Fetches forecast weather data from Open-Meteo Forecast API.
 */
export async function fetchWeatherData(lat: number, lon: number): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,uv_index_max,wind_speed_10m_max&hourly=temperature_2m,relative_humidity_2m,weathercode,precipitation_probability,apparent_temperature&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error (${response.status})`);
  }

  const data: WeatherData = await response.json();
  if (!data || !data.current_weather || !data.daily) {
    throw new Error('Incomplete weather payload returned by API');
  }

  return data;
}

/**
 * Default fallback cities list for quick access pills
 */
export const POPULAR_CITIES: GeoLocationResult[] = [
  { id: 1850147, name: 'Tokyo', latitude: 35.6895, longitude: 139.6917, country: 'Japan', admin1: 'Tokyo' },
  { id: 2643743, name: 'London', latitude: 51.5085, longitude: -0.1257, country: 'United Kingdom', admin1: 'England' },
  { id: 5128581, name: 'New York', latitude: 40.7143, longitude: -74.006, country: 'United States', admin1: 'New York' },
  { id: 2988507, name: 'Paris', latitude: 48.8534, longitude: 2.3488, country: 'France', admin1: 'Île-de-France' },
  { id: 2147714, name: 'Sydney', latitude: -33.8678, longitude: 151.2073, country: 'Australia', admin1: 'New South Wales' },
  { id: 1275339, name: 'Mumbai', latitude: 19.0728, longitude: 72.8826, country: 'India', admin1: 'Maharashtra' },
];
