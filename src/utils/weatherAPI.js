import axios from "axios";

const API_KEY = "7c8bdbfaeef42c501a4964ba3fd861ce";
console.log(API_KEY, "API Key loaded from environment variable");
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://api.openweathermap.org/data/2.5";

const weatherAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: "metric",
  },
});

/**
 * Fetch current weather data for a city
 * @param {string} city - City name
 * @returns {Promise} Weather data
 */
export const getCurrentWeather = async (city) => {
  try {
    const response = await weatherAPI.get("/weather", {
      params: { q: city },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error("City not found. Please try another search.");
    }
    throw new Error("Failed to fetch weather data. Please try again.");
  }
};

/**
 * Fetch weather data by coordinates (latitude, longitude)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise} Weather data
 */
export const getWeatherByCoordinates = async (lat, lon) => {
  try {
    const response = await weatherAPI.get("/weather", {
      params: { lat, lon },
    });
    return response.data;
  } catch {
    throw new Error("Failed to fetch weather data for your location.");
  }
};

/**
 * Fetch 5-day forecast data for a city
 * @param {string} city - City name
 * @returns {Promise} Forecast data
 */
export const getForecast = async (city) => {
  try {
    const response = await weatherAPI.get("/forecast", {
      params: { q: city },
    });
    return response.data;
  } catch {
    throw new Error("Failed to fetch forecast data.");
  }
};

/**
 * Fetch 5-day forecast by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise} Forecast data
 */
export const getForecastByCoordinates = async (lat, lon) => {
  try {
    const response = await weatherAPI.get("/forecast", {
      params: { lat, lon },
    });
    return response.data;
  } catch {
    throw new Error("Failed to fetch forecast data for your location.");
  }
};

/**
 * Get user's geolocation
 * @returns {Promise} { lat, lon }
 */
export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        reject(new Error("Unable to retrieve your location."));
      },
    );
  });
};

/**
 * Get weather icon URL
 * @param {string} iconCode - Icon code from OpenWeather API
 * @returns {string} Icon URL
 */
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};
