import React from 'react';
import {
  Sun,
  SunDim,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudLightning,
  Activity,
  Bike,
  Utensils,
  Sparkles,
  Droplets,
  Wind,
  Compass,
  Eye,
  Gauge,
  Thermometer,
  ShieldAlert,
  Umbrella,
  LucideProps,
} from 'lucide-react';

interface WeatherIconProps extends LucideProps {
  name: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, ...props }) => {
  switch (name) {
    case 'Sun':
      return <Sun {...props} />;
    case 'SunDim':
      return <SunDim {...props} />;
    case 'CloudSun':
      return <CloudSun {...props} />;
    case 'Cloud':
      return <Cloud {...props} />;
    case 'CloudFog':
      return <CloudFog {...props} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...props} />;
    case 'CloudRain':
      return <CloudRain {...props} />;
    case 'CloudRainWind':
      return <CloudRainWind {...props} />;
    case 'CloudSnow':
      return <CloudSnow {...props} />;
    case 'Snowflake':
      return <Snowflake {...props} />;
    case 'CloudLightning':
      return <CloudLightning {...props} />;
    case 'Activity':
      return <Activity {...props} />;
    case 'Bike':
      return <Bike {...props} />;
    case 'Utensils':
      return <Utensils {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'Droplets':
      return <Droplets {...props} />;
    case 'Wind':
      return <Wind {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Eye':
      return <Eye {...props} />;
    case 'Gauge':
      return <Gauge {...props} />;
    case 'Thermometer':
      return <Thermometer {...props} />;
    case 'ShieldAlert':
      return <ShieldAlert {...props} />;
    case 'Umbrella':
      return <Umbrella {...props} />;
    default:
      return <Cloud {...props} />;
  }
};
