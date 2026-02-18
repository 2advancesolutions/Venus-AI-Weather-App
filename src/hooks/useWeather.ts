import { useState, useEffect } from 'react';
import { WeatherData, Location, TemperatureUnit } from '@/types/weather';
import { getWeatherData } from '@/services/weatherApi';

interface UseWeatherReturn {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  unit: TemperatureUnit;
  setUnit: (unit: TemperatureUnit) => void;
  refreshWeather: () => void;
}

export const useWeather = (location: Location): UseWeatherReturn => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('imperial');

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getWeatherData(location.lat, location.lon, unit);
      if (data) {
        setWeatherData(data);
      } else {
        setError('Failed to fetch weather data');
      }
    } catch (err) {
      setError('An error occurred while fetching weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [location.lat, location.lon, unit]);

  const refreshWeather = () => {
    fetchWeather();
  };

  return {
    weatherData,
    loading,
    error,
    unit,
    setUnit,
    refreshWeather,
  };
};
