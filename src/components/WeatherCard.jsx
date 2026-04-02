import React from 'react';
import { getWeatherIconUrl } from '../utils/weatherAPI';

export const WeatherCard = ({ weather, loading, error }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/20 backdrop-blur-md border border-red-400/50 rounded-3xl p-8 text-center fade-in">
        <svg className="w-16 h-16 mx-auto mb-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-white text-lg font-semibold">{error}</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="text-center text-white/60 text-lg">
        Search for a city to see the weather
      </div>
    );
  }

  const { name, sys, main, weather: weatherData, wind, clouds } = weather;
  const weatherDesc = weatherData[0];
  const iconUrl = getWeatherIconUrl(weatherDesc.icon);

  return (
    <div className="w-full max-w-2xl fade-in">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl hover:bg-white/15 transition-all duration-300">
        {/* Header with location and weather icon */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-white/70 text-sm mb-1">{sys?.country}</p>
            <h1 className="text-4xl font-bold text-white">{name}</h1>
          </div>
          <div className="text-right">
            <img 
              src={iconUrl} 
              alt={weatherDesc.description}
              className="w-24 h-24 drop-shadow-lg"
            />
            <p className="text-white/80 text-sm capitalize">{weatherDesc.description}</p>
          </div>
        </div>

        {/* Temperature */}
        <div className="mb-8">
          <div className="flex items-baseline">
            <span className="text-7xl font-bold text-white">{Math.round(main.temp)}°</span>
            <span className="text-3xl text-white/70 ml-2">C</span>
          </div>
          <p className="text-white/60 mt-2">
            Feels like {Math.round(main.feels_like)}°C
          </p>
        </div>

        {/* Weather details grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Humidity */}
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-blue-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              <p className="text-white/60 text-sm font-medium">Humidity</p>
            </div>
            <p className="text-2xl font-bold text-white">{main.humidity}%</p>
          </div>

          {/* Wind Speed */}
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-blue-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M14.707 12.707a1 1 0 01-1.414 0L13 13.414V7a1 1 0 10-2 0v6.414l-.293-.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 000-1.414z" />
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1V3a1 1 0 011-1h6a1 1 0 011 1v1h1V3a1 1 0 011 1v1h1V3a1 1 0 10-2 0v1H4V3a1 1 0 00-1 1v1H2V3a1 1 0 01 1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-white/60 text-sm font-medium">Wind</p>
            </div>
            <p className="text-2xl font-bold text-white">{Math.round(wind.speed)} m/s</p>
          </div>

          {/* Pressure */}
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-blue-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2 1 1 0 010 2zM9 9a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2zM9 15a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2zM5.5 13a1 1 0 110-2 1 1 0 010 2z" clipRule="evenodd" />
              </svg>
              <p className="text-white/60 text-sm font-medium">Pressure</p>
            </div>
            <p className="text-2xl font-bold text-white">{main.pressure} hPa</p>
          </div>

          {/* Cloudiness */}
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-blue-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
              </svg>
              <p className="text-white/60 text-sm font-medium">Clouds</p>
            </div>
            <p className="text-2xl font-bold text-white">{clouds.all}%</p>
          </div>
        </div>

        {/* Max/Min temperature */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-white/60 text-sm mb-1">Max Temperature</p>
              <p className="text-2xl font-bold text-white">{Math.round(main.temp_max)}°C</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Min Temperature</p>
              <p className="text-2xl font-bold text-white">{Math.round(main.temp_min)}°C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
