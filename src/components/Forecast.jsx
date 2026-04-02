import React from 'react';
import { getWeatherIconUrl } from '../utils/weatherAPI';

export const Forecast = ({ forecast, loading }) => {
  if (loading || !forecast) {
    return null;
  }

  // Group forecast by day
  const dailyForecasts = {};
  
  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
    
    if (!dailyForecasts[day]) {
      dailyForecasts[day] = {
        date: date,
        temps: [],
        weather: item.weather[0],
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      };
    }
    dailyForecasts[day].temps.push(item.main.temp);
  });

  // Get first 5 days
  const fiveDays = Object.values(dailyForecasts).slice(0, 5);

  return (
    <div className="w-full max-w-2xl mt-8 fade-in">
      <h2 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {fiveDays.map((day, index) => {
          const minTemp = Math.min(...day.temps);
          const maxTemp = Math.max(...day.temps);
          const avgTemp = Math.round(day.temps.reduce((a, b) => a + b) / day.temps.length);
          const iconUrl = getWeatherIconUrl(day.icon);

          return (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
            >
              <p className="text-white/80 text-sm font-medium mb-3">{day.date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
              <img 
                src={iconUrl} 
                alt={day.description}
                className="w-12 h-12 mx-auto mb-2"
              />
              <p className="text-white/70 text-xs capitalize mb-3 line-clamp-1">{day.description}</p>
              <div className="space-y-1">
                <p className="text-lg font-bold text-white">{avgTemp}°C</p>
                <div className="flex justify-center gap-2 text-sm">
                  <span className="text-blue-300">↑{Math.round(maxTemp)}°</span>
                  <span className="text-blue-400">↓{Math.round(minTemp)}°</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
