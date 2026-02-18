import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Droplets, Wind } from 'lucide-react';
import { DailyForecast } from '@/types/weather';
import { formatDate, getWeatherIcon, getWindDirection } from '@/utils/formatters';

interface ForecastRowProps {
  forecast: DailyForecast;
  unit: 'imperial' | 'metric';
}

export const ForecastRow: React.FC<ForecastRowProps> = ({ forecast }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      {/* Main Row */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-6 flex-1">
          {/* Date */}
          <div className="w-24 text-left">
            <div className="font-semibold text-gray-900">{formatDate(forecast.dt)}</div>
          </div>

          {/* Temperature */}
          <div className="flex items-center gap-2 w-32">
            <span className="text-xl font-semibold text-gray-900">
              {Math.round(forecast.temp.max)}°
            </span>
            <span className="text-xl text-gray-500">
              {Math.round(forecast.temp.min)}°
            </span>
          </div>

          {/* Weather Icon and Condition */}
          <div className="flex items-center gap-3 flex-1">
            <span className="text-3xl">{getWeatherIcon(forecast.weather[0].icon)}</span>
            <span className="text-gray-700">{forecast.weather[0].description}</span>
          </div>

          {/* Precipitation */}
          <div className="flex items-center gap-2 w-24">
            <Droplets className="h-4 w-4 text-blue-500" />
            <span className="text-gray-700">{Math.round(forecast.pop * 100)}%</span>
          </div>

          {/* Wind */}
          <div className="flex items-center gap-2 w-32">
            <Wind className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">
              {getWindDirection(forecast.wind_deg)} {Math.round(forecast.wind_speed)} mph
            </span>
          </div>
        </div>

        {/* Expand Icon */}
        <div className="ml-4">
          {expanded ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
      </button>

      {/* Expanded Details */}
      {expanded && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-6">
            {/* Morning */}
            <div>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Morning</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.temp.morn)}°
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Feels Like:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.feels_like.morn)}°
                  </span>
                </div>
              </div>
            </div>

            {/* Day */}
            <div>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Day</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.temp.day)}°
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Feels Like:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.feels_like.day)}°
                  </span>
                </div>
              </div>
            </div>

            {/* Evening */}
            <div>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Evening</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.temp.eve)}°
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Feels Like:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.feels_like.eve)}°
                  </span>
                </div>
              </div>
            </div>

            {/* Night */}
            <div>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Night</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.temp.night)}°
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Feels Like:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(forecast.feels_like.night)}°
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Humidity:</span>
              <span className="ml-2 font-medium text-gray-900">{forecast.humidity}%</span>
            </div>
            <div>
              <span className="text-gray-600">UV Index:</span>
              <span className="ml-2 font-medium text-gray-900">{Math.round(forecast.uvi)}</span>
            </div>
            <div>
              <span className="text-gray-600">Pressure:</span>
              <span className="ml-2 font-medium text-gray-900">{forecast.pressure} mb</span>
            </div>
            <div>
              <span className="text-gray-600">Clouds:</span>
              <span className="ml-2 font-medium text-gray-900">{forecast.clouds}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
