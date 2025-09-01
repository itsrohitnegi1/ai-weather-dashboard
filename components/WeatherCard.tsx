
import React from 'react';
import type { WeatherData } from '../types';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherIcon: React.FC<{ iconCode: string; description: string }> = ({ iconCode, description }) => (
  <img 
    src={`https://openweathermap.org/img/wn/${iconCode}@4x.png`} 
    alt={description} 
    className="w-32 h-32 md:w-40 md:h-40 -mt-8 -mb-4"
  />
);

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-gray-800 dark:text-gray-200 transform hover:scale-105 transition-transform duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">{weather.city}</h2>
          <p className="text-md text-gray-500 dark:text-gray-400 capitalize">{weather.description}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl md:text-5xl font-extrabold tracking-tight">{Math.round(weather.temperature)}°C</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Feels like {Math.round(weather.feels_like)}°C</p>
        </div>
      </div>
      <div className="flex justify-center items-center my-4">
        <WeatherIcon iconCode={weather.icon} description={weather.description} />
      </div>
      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <p className="font-semibold text-blue-500">Humidity</p>
          <p className="text-lg font-bold">{weather.humidity}%</p>
        </div>
        <div>
          <p className="font-semibold text-green-500">Wind</p>
          <p className="text-lg font-bold">{weather.wind_speed} km/h</p>
        </div>
        <div>
          <p className="font-semibold text-indigo-500">Rain Chance</p>
          <p className="text-lg font-bold">{weather.pop}%</p>
        </div>
      </div>
    </div>
  );
};
