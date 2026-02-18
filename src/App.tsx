import { useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { Banner } from '@/components/Banner';
import { WeatherCard } from '@/components/WeatherCard';
import { ForecastRow } from '@/components/ForecastRow';
import { Advertisement } from '@/components/Advertisement';
import { useWeather } from '@/hooks/useWeather';
import { Location, WeatherCardData, TemperatureUnit } from '@/types/weather';
import { formatTime, getMoonPhase, getWindDirection } from '@/utils/formatters';

function App() {
  const [currentLocation, setCurrentLocation] = useState<Location>({
    name: 'Memphis',
    state: 'Tennessee',
    country: 'US',
    lat: 35.1495,
    lon: -90.049,
  });

  const [unit, setUnit] = useState<TemperatureUnit>('imperial');
  const { weatherData, loading, error } = useWeather(currentLocation);

  const handleLocationChange = (location: Location) => {
    setCurrentLocation(location);
  };

  const handleUnitChange = (newUnit: TemperatureUnit) => {
    setUnit(newUnit);
  };

  // Prepare day weather card data
  const dayWeatherData: WeatherCardData | null = weatherData?.current
    ? {
        temperature: weatherData.current.temp,
        condition: weatherData.current.weather[0].description,
        icon: weatherData.current.weather[0].icon,
        precipitation: weatherData.current.pop || 0,
        windSpeed: weatherData.current.wind_speed,
        windDirection: getWindDirection(weatherData.current.wind_deg),
        humidity: weatherData.current.humidity,
        uvIndex: Math.round(weatherData.current.uvi),
        sunrise: formatTime(weatherData.current.sunrise),
        sunset: formatTime(weatherData.current.sunset),
      }
    : null;

  // Prepare night weather card data
  const nightWeatherData: WeatherCardData | null = weatherData?.daily[0]
    ? {
        temperature: weatherData.daily[0].temp.night,
        condition: weatherData.daily[0].weather[0].description,
        icon: weatherData.daily[0].weather[0].icon.replace('d', 'n'), // Use night icon
        precipitation: weatherData.daily[0].pop,
        windSpeed: weatherData.daily[0].wind_speed,
        windDirection: getWindDirection(weatherData.daily[0].wind_deg),
        humidity: weatherData.daily[0].humidity,
        uvIndex: 0, // UV index is 0 at night
        moonrise: formatTime(weatherData.daily[0].moonrise),
        moonset: formatTime(weatherData.daily[0].moonset),
        moonPhase: getMoonPhase(weatherData.daily[0].moon_phase),
      }
    : null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header
        currentLocation={currentLocation}
        onLocationChange={handleLocationChange}
        unit={unit}
        onUnitChange={handleUnitChange}
      />

      {/* Banner */}
      <Banner />

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          {loading && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-gray-600">Loading weather data...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
              <p className="font-semibold">Error loading weather data</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {!loading && !error && weatherData && (
            <div className="max-w-7xl mx-auto">
              {/* Today's Weather Cards */}
              <section className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Today's Weather</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {dayWeatherData && (
                    <WeatherCard title="Day" data={dayWeatherData} isNight={false} />
                  )}
                  {nightWeatherData && (
                    <WeatherCard title="Night" data={nightWeatherData} isNight={true} />
                  )}
                </div>
              </section>

              {/* 4-Day Forecast */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">4-Day Forecast</h2>
                <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                  {weatherData.daily.slice(1, 5).map((forecast, index) => (
                    <ForecastRow key={index} forecast={forecast} unit={unit} />
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>

        {/* Right Sidebar - Advertisement */}
        <div className="hidden xl:block p-6">
          <Advertisement />
        </div>
      </div>
    </div>
  );
}

export default App;
