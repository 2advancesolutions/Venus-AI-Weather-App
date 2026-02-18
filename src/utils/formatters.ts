import { format } from 'date-fns';

export const formatTime = (timestamp: number): string => {
  return format(new Date(timestamp * 1000), 'h:mm a');
};

export const formatDate = (timestamp: number): string => {
  return format(new Date(timestamp * 1000), 'EEE dd');
};

export const formatFullDate = (timestamp: number): string => {
  return format(new Date(timestamp * 1000), 'EEEE, MMMM dd');
};

export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const getMoonPhase = (phase: number): string => {
  if (phase === 0 || phase === 1) return 'New Moon';
  if (phase < 0.25) return 'Waxing Crescent';
  if (phase === 0.25) return 'First Quarter';
  if (phase < 0.5) return 'Waxing Gibbous';
  if (phase === 0.5) return 'Full Moon';
  if (phase < 0.75) return 'Waning Gibbous';
  if (phase === 0.75) return 'Last Quarter';
  return 'Waning Crescent';
};

export const convertTemp = (temp: number, unit: 'imperial' | 'metric'): string => {
  return `${Math.round(temp)}°${unit === 'imperial' ? 'F' : 'C'}`;
};

export const getWeatherIcon = (iconCode: string): string => {
  // Map OpenWeatherMap icons to simple weather conditions
  const iconMap: Record<string, string> = {
    '01d': '☀️', // clear sky day
    '01n': '🌙', // clear sky night
    '02d': '⛅', // few clouds day
    '02n': '☁️', // few clouds night
    '03d': '☁️', // scattered clouds
    '03n': '☁️',
    '04d': '☁️', // broken clouds
    '04n': '☁️',
    '09d': '🌧️', // shower rain
    '09n': '🌧️',
    '10d': '🌦️', // rain day
    '10n': '🌧️', // rain night
    '11d': '⛈️', // thunderstorm
    '11n': '⛈️',
    '13d': '❄️', // snow
    '13n': '❄️',
    '50d': '🌫️', // mist/fog
    '50n': '🌫️',
  };
  return iconMap[iconCode] || '☁️';
};

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};
