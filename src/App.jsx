import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import LoadingSpinner from './components/LoadingSpinner';
import { getCurrentWeather, getForecast, getUserLocation, getWeatherByCoordinates, getForecastByCoordinates } from './utils/weatherAPI';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // Fetch weather data
  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getCurrentWeather(city);
      setWeather(weatherData);
      
      // Fetch forecast
      const forecastData = await getForecast(city);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by coordinates
  const fetchWeatherByCoordinates = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getWeatherByCoordinates(lat, lon);
      setWeather(weatherData);
      
      // Fetch forecast
      const forecastData = await getForecastByCoordinates(lat, lon);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  // Get user location on mount
  useEffect(() => {
    const getLocation = async () => {
      try {
        const { lat, lon } = await getUserLocation();
        await fetchWeatherByCoordinates(lat, lon);
      } catch (err) {
        setLocationError(err.message);
        console.log('Geolocation not available or denied');
      }
    };

    getLocation();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 gap-8">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">Weather App</h1>
          <p className="text-white/80 text-lg">Get real-time weather information for any location</p>
        </div>

        {/* Search Bar */}
        <SearchBar 
          onSearch={fetchWeatherData}
          isLoading={loading}
        />

        {/* Location Error Message */}
        {locationError && (
          <div className="bg-yellow-500/20 backdrop-blur-md border border-yellow-400/50 rounded-lg p-3 text-white/80 text-sm max-w-md text-center">
            {locationError}
          </div>
        )}

        {/* Main Content */}
        <div className="flex flex-col gap-8 items-center w-full">
          {/* Weather Card */}
          <WeatherCard 
            weather={weather}
            loading={loading}
            error={error}
          />

          {/* Forecast */}
          {forecast && !loading && (
            <Forecast 
              forecast={forecast}
              loading={loading}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App
