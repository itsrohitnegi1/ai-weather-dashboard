
import React, { useState, useEffect, useCallback } from 'react';
import { WeatherCard } from './components/WeatherCard';
import { InsightCard } from './components/InsightCard';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';
import { getAIInsight } from './services/geminiService';
import type { WeatherData } from './types';

// Mock data to simulate an API call for weather information
const MOCK_WEATHER_DATA: WeatherData = {
  city: "San Francisco",
  temperature: 16,
  feels_like: 15,
  description: "partly cloudy",
  icon: "04d", // OpenWeatherMap icon code for broken clouds
  humidity: 75,
  wind_speed: 12,
  pop: 10, // 10% probability of precipitation
};

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(true);
  const [isLoadingInsight, setIsLoadingInsight] = useState<boolean>(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [insightError, setInsightError] = useState<string | null>(null);

  // Effect to fetch weather data on component mount
  const fetchWeatherData = useCallback(() => {
    setIsLoadingWeather(true);
    setWeatherError(null);
    setWeatherData(null); // Clear old data on retry
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Simulate a potential failure
        if (Math.random() > 0.8) { // 20% chance of failure
            throw new Error("Network error: Could not connect to the weather service.");
        }
        setWeatherData(MOCK_WEATHER_DATA);
      } catch (err) {
        setWeatherError(err instanceof Error ? err.message : "Failed to fetch weather data.");
        console.error(err);
      } finally {
        setIsLoadingWeather(false);
      }
    }, 1000);
  }, []);

  useEffect(() => {
    fetchWeatherData();
  }, [fetchWeatherData]);

  // Effect to generate AI insight when weather data is available
  useEffect(() => {
    if (weatherData) {
      const fetchInsight = async () => {
        setIsLoadingInsight(true);
        setAiInsight(null);
        setInsightError(null);
        try {
          const insight = await getAIInsight(weatherData);
          setAiInsight(insight);
        } catch (err) {
          console.error("Insight generation failed:", err);
          setInsightError(err instanceof Error ? err.message : "Sorry, couldn't generate a tip right now.");
        } finally {
          setIsLoadingInsight(false);
        }
      };
      
      fetchInsight();
    }
  }, [weatherData]);

  const renderContent = () => {
    if (isLoadingWeather) {
      return (
        <div className="flex flex-col items-center justify-center text-center">
            <Loader />
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Fetching the latest forecast...</p>
        </div>
      );
    }

    if (weatherError) {
      return <ErrorDisplay message={weatherError} onRetry={fetchWeatherData} />;
    }

    if (weatherData) {
      return (
        <>
          <WeatherCard weather={weatherData} />
          <InsightCard insight={aiInsight} isLoading={isLoadingInsight} error={insightError} />
        </>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4 font-sans transition-colors duration-500">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white">
          AI Weather Assistant
        </h1>
        <p className="text-md text-gray-500 dark:text-gray-400 mt-2">
          Your smart guide to the day's weather.
        </p>
      </header>
      <main className="w-full max-w-md">
        {renderContent()}
      </main>
      <footer className="text-center mt-10 text-sm text-gray-400 dark:text-gray-500">
        <p>Powered by React, Tailwind CSS, and Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
