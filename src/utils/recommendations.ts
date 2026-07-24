import { WeatherData, SmartRecommendation, ActivityRating } from '../types';

export function generateSmartRecommendations(data: WeatherData): SmartRecommendation {
  const currentTemp = data.current_weather.temperature;
  const windSpeed = data.current_weather.windspeed; // in km/h
  const weathercode = data.current_weather.weathercode;
  const precipToday = data.daily?.precipitation_sum?.[0] ?? 0;
  const uvMaxToday = data.daily?.uv_index_max?.[0] ?? 0;

  const isRainy = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weathercode) || precipToday > 1.5;
  const isSnowy = [71, 73, 75, 77, 85, 86].includes(weathercode);
  const isThunder = [95, 96, 99].includes(weathercode);
  const isClear = [0, 1].includes(weathercode);
  const isCloudy = [2, 3].includes(weathercode);

  const clothing: string[] = [];
  const tips: string[] = [];

  // Clothing recommendations based on temperature
  if (currentTemp <= 0) {
    clothing.push('Heavy down jacket or thermal coat', 'Thermal base layer & warm pants', 'Beanie, thick gloves & scarf', 'Insulated waterproof boots');
  } else if (currentTemp > 0 && currentTemp <= 10) {
    clothing.push('Warm winter jacket or heavy coat', 'Wool sweater or fleece sweater', 'Long trousers & warm socks', 'Gloves & hat recommended');
  } else if (currentTemp > 10 && currentTemp <= 18) {
    clothing.push('Light jacket, blazer, or trench coat', 'Long sleeve shirt or light sweater', 'Comfortable jeans or trousers');
  } else if (currentTemp > 18 && currentTemp <= 25) {
    clothing.push('Cotton t-shirt or light blouse', 'Casual pants, jeans, or knee-length skirt', 'Breathable sneakers');
  } else {
    clothing.push('Lightweight short-sleeve shirt or linen top', 'Shorts or light summer dress', 'Sunglasses & sun hat', 'Comfortable sandals or airy shoes');
  }

  // Rain adjustments
  if (isRainy) {
    clothing.unshift('Waterproof raincoat or hooded shell');
    clothing.push('Waterproof footwear');
  }

  // Flags
  const umbrellaNeeded = isRainy || precipToday > 0.5;
  const sunscreenNeeded = uvMaxToday >= 5 || (isClear && currentTemp > 20);
  const layersNeeded = currentTemp <= 15 || (data.daily?.temperature_2m_max?.[0] - currentTemp > 8);
  const windWarning = windSpeed >= 35;

  if (umbrellaNeeded) {
    tips.push('🌧️ Carry a sturdy umbrella or rain jacket; precipitation expected today.');
  }
  if (sunscreenNeeded) {
    tips.push('☀️ High UV exposure expected. Apply SPF 30+ sunscreen and wear sunglasses.');
  }
  if (layersNeeded) {
    tips.push('🧥 Large temperature shift expected. Dressing in adaptable layers is smart.');
  }
  if (windWarning) {
    tips.push('💨 Gusty winds detected! Secure light outdoor items and hold onto hats.');
  }
  if (isThunder) {
    tips.push('⚡ Thunderstorm risk active. Seek indoor shelter during severe weather warnings.');
  }

  // Activity Suitability Ratings
  const activities: ActivityRating[] = [];

  // 1. Running / Jogging
  let runScore = 85;
  if (currentTemp < 0) runScore -= 30;
  else if (currentTemp > 30) runScore -= 40;
  else if (currentTemp >= 12 && currentTemp <= 20) runScore += 15;
  if (isRainy) runScore -= 35;
  if (windSpeed > 25) runScore -= 20;
  if (isThunder) runScore = 10;
  runScore = Math.max(10, Math.min(100, runScore));

  activities.push({
    name: 'Running / Outdoor Fitness',
    score: runScore,
    status: runScore >= 80 ? 'Ideal' : runScore >= 60 ? 'Good' : runScore >= 40 ? 'Moderate' : 'Poor',
    icon: 'Activity',
    note: runScore >= 75 ? 'Great cool breeze & pleasant conditions for outdoor cardio.' : isRainy ? 'Wet slippery pavement — consider treadmill or indoor workout.' : currentTemp > 28 ? 'Stay hydrated & run in early morning hours.' : 'Fair conditions; wear suitable layers.',
  });

  // 2. Cycling
  let bikeScore = 80;
  if (isRainy) bikeScore -= 45;
  if (windSpeed > 30) bikeScore -= 40;
  if (currentTemp < 5 || currentTemp > 32) bikeScore -= 25;
  if (isSnowy || isThunder) bikeScore = 10;
  bikeScore = Math.max(10, Math.min(100, bikeScore));

  activities.push({
    name: 'Cycling & Commuting',
    score: bikeScore,
    status: bikeScore >= 80 ? 'Ideal' : bikeScore >= 60 ? 'Good' : bikeScore >= 40 ? 'Moderate' : 'Poor',
    icon: 'Bike',
    note: bikeScore >= 75 ? 'Dry roads and mild winds make for smooth cycling.' : windSpeed > 25 ? 'Strong headwinds expected along open routes.' : isRainy ? 'Wet road surfaces — check brake pads and watch traction.' : 'Moderate conditions for riding.',
  });

  // 3. Outdoor Dining / Cafe
  let diningScore = 70;
  if (currentTemp >= 18 && currentTemp <= 26 && (isClear || isCloudy) && !isRainy && windSpeed < 20) {
    diningScore = 95;
  } else {
    if (currentTemp < 15) diningScore -= 30;
    if (currentTemp > 30) diningScore -= 20;
    if (isRainy) diningScore -= 50;
    if (windSpeed > 25) diningScore -= 25;
  }
  diningScore = Math.max(10, Math.min(100, diningScore));

  activities.push({
    name: 'Patio & Outdoor Dining',
    score: diningScore,
    status: diningScore >= 80 ? 'Ideal' : diningScore >= 60 ? 'Good' : diningScore >= 40 ? 'Moderate' : 'Poor',
    icon: 'Utensils',
    note: diningScore >= 80 ? 'Perfect patio weather! Great time for outdoor dining.' : isRainy ? 'Better to pick cosy indoor restaurant seats.' : currentTemp < 15 ? 'Chilly outside — look for heated outdoor terraces.' : 'Fair outdoor conditions.',
  });

  // 4. Stargazing / Night Walks
  let starScore = 70;
  if (isClear) starScore = 90;
  else if (isCloudy) starScore = 40;
  else if (isRainy || isSnowy) starScore = 15;
  starScore = Math.max(10, Math.min(100, starScore));

  activities.push({
    name: 'Stargazing & Evening Walks',
    score: starScore,
    status: starScore >= 80 ? 'Ideal' : starScore >= 60 ? 'Good' : starScore >= 40 ? 'Moderate' : 'Poor',
    icon: 'Sparkles',
    note: starScore >= 80 ? 'Clear night sky offers excellent celestial visibility.' : 'Cloud cover or precipitation limits nighttime sky visibility.',
  });

  // Summary headline
  let summary = 'Pleasant weather overall for daily plans.';
  if (isThunder) {
    summary = 'Severe weather risk — keep indoor contingency plans ready.';
  } else if (isRainy) {
    summary = 'Rainy day ahead — remember your rain gear before heading out.';
  } else if (isSnowy) {
    summary = 'Snowy conditions — drive cautiously and dress in warm layers.';
  } else if (currentTemp > 30) {
    summary = 'Hot summer weather — prioritize hydration and shade.';
  } else if (currentTemp < 5) {
    summary = 'Crisp winter cold — bundle up in cozy insulated coats.';
  } else if (isClear) {
    summary = 'Bright and sunny — excellent day for outdoor excursions!';
  }

  return {
    clothing,
    summary,
    activities,
    tips,
    umbrellaNeeded,
    sunscreenNeeded,
    layersNeeded,
    windWarning,
  };
}
