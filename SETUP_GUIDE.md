# Weather App - Quick Setup Guide

## ⚡ Quick Start (5 minutes)

### Step 1: Get OpenWeatherMap API Key

1. Go to https://openweathermap.org/
2. Click "Sign Up" in the top right
3. Create a free account
4. Verify your email
5. Go to your Account → API keys
6. Copy the Default API key

### Step 2: Set Up Environment Variables

1. Open the `.env` file in the root directory
2. Replace `your_openweathermap_api_key_here` with your actual API key:
   ```env
   VITE_OPENWEATHER_API_KEY=abc123xyz...
   ```
3. Save the file

### Step 3: Install & Run

1. Open terminal in the project directory
2. Run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173 in your browser

### Step 4: Test the App

- Grant location permission (optional, for auto-detection)
- Search for a city like "London" or "New York"
- View the 5-day forecast by scrolling down

## 🎯 Features Overview

### Current Weather Display

- **Temperature**: Current, feels like, min, and max
- **Weather Condition**: Visual icon with description
- **Humidity**: Percentage
- **Wind Speed**: In meters per second
- **Pressure**: In hectopascals
- **Cloud Coverage**: Percentage
- **Location**: City name and country code

### 5-Day Forecast

- Daily weather cards
- Average temperature
- Min/max temperatures
- Weather icons
- Auto-scrolling carousel on mobile

### Search Functionality

- Search any city in the world
- Error handling for invalid cities
- Real-time data updates

## 🔧 Development

### Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint checks
```

### Project Structure

```
├── src/
│   ├── components/       # React components
│   ├── utils/           # API utilities
│   ├── App.jsx          # Main app
│   └── index.css        # Global styles
├── .env                 # API keys (local only)
├── .env.example        # Template for .env
└── package.json        # Dependencies
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚨 Troubleshooting

### Blank Page Loading

- Check browser console (F12)
- Verify API key in `.env` file
- Check that Tailwind CSS loaded (inspector → styles)

### "City not found" Error

- Make sure you spelled the city name correctly
- Try a major city like "London" or "Paris"
- Some cities need special characters

### Geolocation Not Working

- Allow location permission when browser asks
- Note: Only works on HTTPS (but localhost is allowed)
- Disable if you don't want auto-location

### API Quota Exceeded

- Free tier has 60 calls/minute limit
- Wait a few minutes or upgrade to paid plan

## 📖 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)
- [OpenWeatherMap API](https://openweathermap.org/api)

## 💡 Tips

- The app works best in modern browsers (Chrome, Firefox, Safari, Edge)
- For better performance, build and preview: `npm run build && npm run preview`
- The app auto-loads weather for your location on first load
- Search history is not saved (localStorage can be added later)

---

**Ready to weather the storm? ⛈️ Let's go! 🌤️**
