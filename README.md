# Weather Application

A modern, responsive weather application built with React.js, Tailwind CSS, and OpenWeatherMap API.

## 🌟 Features

- **Real-time Weather Data**: Fetch current weather information for any city
- **Current Weather Display**:
  - Temperature (current, feels like, min, max)
  - Weather condition with icon
  - Humidity percentage
  - Wind speed
  - Atmospheric pressure
  - Cloud coverage
  - Country location

- **5-Day Forecast**: Visual representation of weather forecast for the next 5 days
- **City Search**: Search for any city in the world
- **Geolocation Support**: Automatic weather loading for user's current location (optional)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**:
  - Gradient background
  - Glassmorphism design with backdrop blur
  - Smooth animations and transitions
  - Loading spinner during data fetch
  - Error handling with user-friendly messages

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Styling**: Tailwind CSS 3.4.0
- **HTTP Client**: Axios 1.6.0
- **API**: OpenWeatherMap API

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenWeatherMap API key (free tier available)

## 🚀 Getting Started

### 1. Clone or Download the Project

```bash
cd "path/to/weather Apps"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
VITE_API_BASE_URL=https://api.openweathermap.org/data/2.5
```

**Getting an API Key**:
1. Go to [OpenWeatherMap](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key and paste it into the `.env` file

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
weather-apps/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx          # Search input component
│   │   ├── WeatherCard.jsx        # Main weather display
│   │   ├── Forecast.jsx           # 5-day forecast
│   │   └── LoadingSpinner.jsx     # Loading indicator
│   ├── utils/
│   │   └── weatherAPI.js          # API integration
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App styles
│   ├── index.css                  # Global styles & Tailwind
│   └── main.jsx                   # Entry point
├── .env                           # Environment variables (local)
├── .env.example                   # Environment variables template
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
└── package.json                   # Dependencies & scripts
```

## 🎨 Component Overview

### SearchBar
- Text input for city search
- Submit button with loading state
- Glassmorphic design

### WeatherCard
- Displays current weather information
- Shows weather icon from OpenWeatherMap
- 4-column grid with humidity, wind, pressure, and cloud data
- Loading and error states

### Forecast
- 5-day weather forecast
- Card grid layout
- Min/max temperature for each day
- Weather icons and descriptions

### LoadingSpinner
- Animated loading indicator
- Shown during API requests

## 🌐 API Integration

The app uses the [OpenWeatherMap API](https://openweathermap.org/api) for weather data:

- **Current Weather**: `/weather` endpoint
- **5-Day Forecast**: `/forecast` endpoint
- **Units**: Metric (Celsius, m/s)

### Error Handling
- City not found: User-friendly error message
- Network errors: Displayed with clear error text
- Geolocation denied: Warning message with manual search option

## 📱 Responsive Design

The app is fully responsive with breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## ✨ Key Features Implementation

### Geolocation
- Automatic weather fetch on app load
- Uses browser's Geolocation API
- Falls back to manual search if denied

### Loading States
- Spinner during data fetch
- Button loading state during search
- Prevents duplicate requests

### Error Handling
- API error messages
- Network error handling
- User-friendly error display

### Animations
- Fade-in effect for weather card
- Smooth hover transitions
- Animated loading spinner
- Scale effect on forecast cards

## 🔐 Security Notes

- API key stored in `.env` (added to `.gitignore`)
- Never commit `.env` file to version control
- Use `.env.example` as template for team members

## 📚 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🐛 Troubleshooting

### Blank Page
- Check browser console for errors
- Verify `.env` file with correct API key
- Check that Tailwind CSS is loaded (inspect styles)

### "City not found"
- Verify city name spelling
- Try with different city name format
- Some cities might have special characters

### Geolocation not working
- Check browser permissions
- Allow location access when prompted
- Works best with HTTPS (localhost is exception)

### API Errors
- Verify API key is valid
- Check API quota (free tier has limits)
- Ensure internet connection

## 🎯 Future Enhancements

- [ ] Multiple city comparison
- [ ] Weather alerts system
- [ ] Favorite cities list
- [ ] Temperature unit toggle (°C/°F)
- [ ] Local storage for recent searches
- [ ] Dark/Light theme toggle
- [ ] Air quality data integration
- [ ] Historical weather data charts

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📞 Support

For issues, questions, or suggestions:
- Check the [OpenWeatherMap documentation](https://openweathermap.org/api)
- Review the troubleshooting section
- Check browser console for error messages

---

**Made with ❤️ using React & Tailwind CSS**
