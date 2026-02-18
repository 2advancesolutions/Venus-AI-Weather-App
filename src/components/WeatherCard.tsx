import React from 'react';
import { Droplets, Wind, Sun, Moon } from 'lucide-react';
import { WeatherCardData } from '@/types/weather';
import { getWeatherIcon } from '@/utils/formatters';

interface WeatherCardProps {
  title: string;
  data: WeatherCardData;
  isNight?: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ title, data, isNight = false }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
      
      {/* Main Temperature and Condition */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-5xl font-bold text-gray-900">
            {Math.round(data.temperature)}°
          </div>
          <div className="text-lg text-gray-600 mt-1">{data.condition}</div>
        </div>
        <div className="text-6xl">{getWeatherIcon(data.icon)}</div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Precipitation */}
        <div className="flex items-start gap-2">
          <Droplets className="h-5 w-5 text-blue-500 mt-0.5" />
          <div>
            <div className="text-sm text-gray-500">Precipitation</div>
            <div className="font-semibold text-gray-900">{Math.round(data.precipitation * 100)}%</div>
          </div>
        </div>

        {/* Wind */}
        <div className="flex items-start gap-2">
          <Wind className="h-5 w-5 text-blue-500 mt-0.5" />
          <div>
            <div className="text-sm text-gray-500">Wind</div>
            <div className="font-semibold text-gray-900">
              {data.windDirection} {Math.round(data.windSpeed)} mph
            </div>
          </div>
        </div>

        {/* Humidity */}
        <div className="flex items-start gap-2">
          <Droplets className="h-5 w-5 text-blue-500 mt-0.5" />
          <div>
            <div className="text-sm text-gray-500">Humidity</div>
            <div className="font-semibold text-gray-900">{data.humidity}%</div>
          </div>
        </div>

        {/* UV Index */}
        <div className="flex items-start gap-2">
          <Sun className="h-5 w-5 text-yellow-500 mt-0.5" />
          <div>
            <div className="text-sm text-gray-500">UV Index</div>
            <div className="font-semibold text-gray-900">{data.uvIndex} of 11</div>
          </div>
        </div>

        {/* Sunrise/Sunset or Moonrise/Moonset */}
        {!isNight ? (
          <>
            <div className="flex items-start gap-2">
              <Sun className="h-5 w-5 text-orange-500 mt-0.5" />
              <div>
                <div className="text-sm text-gray-500">Sunrise</div>
                <div className="font-semibold text-gray-900">{data.sunrise}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Sun className="h-5 w-5 text-orange-400 mt-0.5" />
              <div>
                <div className="text-sm text-gray-500">Sunset</div>
                <div className="font-semibold text-gray-900">{data.sunset}</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start gap-2">
              <Moon className="h-5 w-5 text-gray-600 mt-0.5" />
              <div>
                <div className="text-sm text-gray-500">Moonrise</div>
                <div className="font-semibold text-gray-900">{data.moonrise}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Moon className="h-5 w-5 text-gray-500 mt-0.5" />
              <div>
                <div className="text-sm text-gray-500">Moonset</div>
                <div className="font-semibold text-gray-900">{data.moonset}</div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Moon Phase (only for night card) */}
      {isNight && data.moonPhase && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Moon className="h-5 w-5 text-gray-600" />
            <div>
              <div className="text-sm text-gray-500">Moon Phase</div>
              <div className="font-semibold text-gray-900">{data.moonPhase}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
