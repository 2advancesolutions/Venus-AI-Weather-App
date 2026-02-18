export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  wind_deg: number;
  clouds: number;
  uvi: number;
  visibility: number;
  weather: WeatherCondition[];
  sunrise: number;
  sunset: number;
  moonrise?: number;
  moonset?: number;
  moon_phase?: number;
  pop?: number; // Probability of precipitation
}

export interface DailyForecast {
  dt: number;
  temp: {
    day: number;
    min: number;
    max: number;
    night: number;
    eve: number;
    morn: number;
  };
  feels_like: {
    day: number;
    night: number;
    eve: number;
    morn: number;
  };
  pressure: number;
  humidity: number;
  weather: WeatherCondition[];
  wind_speed: number;
  wind_deg: number;
  clouds: number;
  pop: number;
  uvi: number;
  sunrise: number;
  sunset: number;
  moonrise: number;
  moonset: number;
  moon_phase: number;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  weather: WeatherCondition[];
  wind_speed: number;
  wind_deg: number;
  pop: number;
  clouds: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  timezone: string;
  timezone_offset: number;
}

export interface Location {
  name: string;
  lat: number;
  lon: number;
  country?: string;
  state?: string;
}

export type TemperatureUnit = 'imperial' | 'metric';

export interface WeatherCardData {
  temperature: number;
  condition: string;
  icon: string;
  precipitation: number;
  windSpeed: number;
  windDirection: string;
  humidity: number;
  uvIndex: number;
  sunrise?: string;
  sunset?: string;
  moonrise?: string;
  moonset?: string;
  moonPhase?: string;
}
