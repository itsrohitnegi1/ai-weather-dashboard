
import { GoogleGenAI } from "@google/genai";
import type { WeatherData } from '../types';

let ai: GoogleGenAI | undefined;

if (process.env.API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} else {
  console.warn(
    "API_KEY environment variable not set. Using a mock response. Please set the API_KEY for actual Gemini API calls."
  );
}

export const getAIInsight = async (weather: WeatherData): Promise<string> => {
  if (!ai) {
    // Mock response for development if API key is not available
    return new Promise((resolve, reject) => setTimeout(() => {
      // Simulate a potential failure in mock mode too
      if (Math.random() > 0.8) { // 20% chance of failure
         reject(new Error("Mock AI insight generation failed."));
      } else {
         resolve("Looks like a great day! A light jacket might be a good idea just in case.");
      }
    }, 1500));
  }
  
  try {
    const systemInstruction = "You are a friendly and helpful weather assistant. Provide a single, short, actionable tip (max 2 sentences) about what to wear or carry based on the provided weather data. Your tone should be encouraging and practical.";
    
    const prompt = `
      Current weather data:
      - City: ${weather.city}
      - Condition: ${weather.description}
      - Temperature: ${weather.temperature}°C
      - Feels Like: ${weather.feels_like}°C
      - Humidity: ${weather.humidity}%
      - Wind Speed: ${weather.wind_speed} km/h
      - Chance of Rain: ${weather.pop}%

      Based on this, what's a useful tip for today?
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    if (!response.text) {
        throw new Error("Received an empty response from the AI.");
    }

    return response.text.trim();
  } catch (error) {
    console.error("Error fetching AI insight:", error);
    // Re-throw a more user-friendly error to be caught by the UI component
    throw new Error("Could not generate a tip right now. The assistant might be busy.");
  }
};
