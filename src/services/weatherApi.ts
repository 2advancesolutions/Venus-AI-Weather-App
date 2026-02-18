import axios from 'axios';
import { WeatherData, Location } from '@/types/weather';

// Using OpenWeatherMap API - Free tier allows 1000 calls/day
const API_KEY = 'demo'; // In production, this would be from env variables
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// For demo purposes, we'll use mock data since we don't have a real API key
const MOCK_DATA = true;

export const searchLocations = async (query: string): Promise<Location[]> => {
  if (MOCK_DATA) {
    // Return mock location data
    return [
      { name: 'Memphis', lat: 35.1495, lon: -90.0490, country: 'US', state: 'Tennessee' },
      { name: 'New York', lat: 40.7128, lon: -74.0060, country: 'US', state: 'New York' },
      { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, country: 'US', state: 'California' },
    ].filter(loc => loc.name.toLowerCase().includes(query.toLowerCase()));
  }

  try {
    const response = await axios.get(`${GEO_URL}/direct`, {
      params: {
        q: query,
        limit: 5,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching locations:', error);
    return [];
  }
};

export const getWeatherData = async (
  lat: number,
  lon: number,
  units: 'imperial' | 'metric' = 'imperial'
): Promise<WeatherData | null> => {
  if (MOCK_DATA) {
    // Return mock weather data that matches the design
    return {
      current: {
        temp: 82,
        feels_like: 85,
        humidity: 68,
        pressure: 1013,
        wind_speed: 10,
        wind_deg: 180, // South
        clouds: 40,
        uvi: 6,
        visibility: 10000,
        weather: [
          {
            id: 801,
            main: 'Clouds',
            description: 'Partly Cloudy',
            icon: '02d',
          },
        ],
        sunrise: Math.floor(new Date().setHours(7, 0, 0) / 1000),
        sunset: Math.floor(new Date().setHours(18, 18, 0) / 1000),
        moonrise: Math.floor(new Date().setHours(7, 41, 0) / 1000),
        moonset: Math.floor(new Date().setHours(19, 40, 0) / 1000),
        moon_phase: 0.15, // Waxing crescent
        pop: 0.09,
      },
      daily: [
        {
          dt: Math.floor(Date.now() / 1000),
          temp: { day: 82, min: 61, max: 84, night: 61, eve: 75, morn: 65 },
          feels_like: { day: 85, night: 63, eve: 77, morn: 67 },
          pressure: 1013,
          humidity: 68,
          weather: [{ id: 801, main: 'Clouds', description: 'Partly Cloudy', icon: '02d' }],
          wind_speed: 10,
          wind_deg: 180,
          clouds: 40,
          pop: 0.09,
          uvi: 6,
          sunrise: Math.floor(new Date().setHours(7, 0, 0) / 1000),
          sunset: Math.floor(new Date().setHours(18, 18, 0) / 1000),
          moonrise: Math.floor(new Date().setHours(7, 41, 0) / 1000),
          moonset: Math.floor(new Date().setHours(19, 40, 0) / 1000),
          moon_phase: 0.15,
        },
        {
          dt: Math.floor(Date.now() / 1000) + 86400,
          temp: { day: 84, min: 63, max: 84, night: 63, eve: 76, morn: 66 },
          feels_like: { day: 87, night: 65, eve: 78, morn: 68 },
          pressure: 1014,
          humidity: 65,
          weather: [{ id: 741, main: 'Fog', description: 'AM Fog/PM Sun', icon: '50d' }],
          wind_speed: 8,
          wind_deg: 175,
          clouds: 30,
          pop: 0.05,
          uvi: 7,
          sunrise: Math.floor(new Date().setHours(7, 1, 0) / 1000),
          sunset: Math.floor(new Date().setHours(18, 17, 0) / 1000),
          moonrise: Math.floor(new Date().setHours(8, 30, 0) / 1000),
          moonset: Math.floor(new Date().setHours(20, 15, 0) / 1000),
          moon_phase: 0.2,
        },
        {
          dt: Math.floor(Date.now() / 1000) + 86400 * 2,
          temp: { day: 88, min: 64, max: 88, night: 64, eve: 78, morn: 67 },
          feels_like: { day: 92, night: 66, eve: 80, morn: 69 },
          pressure: 1015,
          humidity: 60,
          weather: [{ id: 800, main: 'Clear', description: 'Mostly Sunny', icon: '01d' }],
          wind_speed: 7,
          wind_deg: 170,
          clouds: 10,
          pop: 0.0,
          uvi: 8,
          sunrise: Math.floor(new Date().setHours(7, 2, 0) / 1000),
          sunset: Math.floor(new Date().setHours(18, 16, 0) / 1000),
          moonrise: Math.floor(new Date().setHours(9, 15, 0) / 1000),
          moonset: Math.floor(new Date().setHours(20, 50, 0) / 1000),
          moon_phase: 0.25,
        },
        {
          dt: Math.floor(Date.now() / 1000) + 86400 * 3,
          temp: { day: 88, min: 65, max: 88, night: 65, eve: 79, morn: 68 },
          feels_like: { day: 93, night: 67, eve: 81, morn: 70 },
          pressure: 1016,
          humidity: 58,
          weather: [{ id: 800, main: 'Clear', description: 'Sunny', icon: '01d' }],
          wind_speed: 6,
          wind_deg: 165,
          clouds: 5,
          pop: 0.0,
          uvi: 9,
          sunrise: Math.floor(new Date().setHours(7, 3, 0) / 1000),
          sunset: Math.floor(new Date().setHours(18, 15, 0) / 1000),
          moonrise: Math.floor(new Date().setHours(10, 0, 0) / 1000),
          moonset: Math.floor(new Date().setHours(21, 25, 0) / 1000),
          moon_phase: 0.3,
        },
        {
          dt: Math.floor(Date.now() / 1000) + 86400 * 4,
          temp: { day: 78, min: 44, max: 78, night: 44, eve: 65, morn: 60 },
          feels_like: { day: 80, night: 42, eve: 63, morn: 58 },
          pressure: 1018,
          humidity: 70,
          weather: [{ id: 500, main: 'Rain', description: 'Showers', icon: '10d' }],
          wind_speed: 12,
          wind_deg: 200,
          clouds: 80,
          pop: 0.65,
          uvi: 4,
          sunrise: Math.floor(new Date().setHours(7, 4, 0) / 1000),
          sunset: Math.floor(new Date().setHours(18, 14, 0) / 1000),
          moonrise: Math.floor(new Date().setHours(10, 45, 0) / 1000),
          moonset: Math.floor(new Date().setHours(22, 0, 0) / 1000),
          moon_phase: 0.35,
        },
      ],
      hourly: [],
      timezone: 'America/Chicago',
      timezone_offset: -21600,
    };
  }

  try {
    const response = await axios.get(`${BASE_URL}/onecall`, {
      params: {
        lat,
        lon,
        exclude: 'minutely,alerts',
        units,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
};
