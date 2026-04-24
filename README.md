# ⛅ Weather App - A Fully Functional Weather Web Application

A modern, responsive weather web application built with Vue 3 and Vite that allows users to search for real-time weather conditions for any location worldwide.

## 🌟 Features

### Core Features
- **Location Search**: Search for weather by city, town, or region name
- **Real-Time Weather Data**: Current temperature, condition, humidity, wind speed, and more
- **Temperature Toggle**: Switch between Celsius and Fahrenheit with a single click
- **Geolocation Support**: Get weather for your current location with one click
- **Last Location Memory**: Automatically remembers and reloads the last searched location
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Error Handling**: Clear, user-friendly error messages for failed searches
- **Loading Indicators**: Visual feedback with animated spinner during data fetch

### Weather Information Displayed
- 🌡️ **Temperature** (Current and "Feels Like")
- ☁️ **Weather Condition** (with descriptive emoji)
- 💧 **Humidity** (percentage)
- 💨 **Wind Speed** (km/h)
- 🔽 **Pressure** (mb)
- 👁️ **Visibility** (km)
- ☀️ **UV Index**
- 🌪️ **Wind Gust** (km/h)

## 🛠️ Tech Stack

- **Frontend Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: Scoped CSS with responsive design
- **Weather API**: WeatherAPI.com (Free Tier)
- **Storage**: Browser LocalStorage for persistent data

## 📋 Requirements & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation & Local Setup

1. **Clone or extract the project**
   ```bash
   cd Internship
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or the port shown in terminal)

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔑 API Key Information

### WeatherAPI.com Setup
This application uses **WeatherAPI.com** which provides:
- Free tier with 1,000,000 calls/month
- No CORS restrictions
- Comprehensive weather data

**Current API Key**: The app comes with a pre-configured API key for immediate use.

**To use your own API key**:
1. Sign up at [WeatherAPI.com](https://www.weatherapi.com/signup.aspx)
2. Get your free API key from the dashboard
3. Replace the API key in `src/App.vue` line 11:
   ```javascript
   const apiKey = ref('YOUR_API_KEY_HERE')
   ```

## 📱 Responsive Design

The application is fully responsive and tested on:
- **Desktop**: 1920x1080 and larger
- **Tablet**: iPad (768x1024) and similar devices
- **Mobile**: iPhone (375x667) and standard mobile sizes

All UI elements scale appropriately and the layout adapts using CSS media queries.

## 🚀 Usage Guide

### Search for Weather
1. Enter a location name (city, town, or region) in the search box
2. Click the "🔍 Search" button or press Enter
3. Weather data will be displayed instantly

### Use Geolocation
1. Click the "📍" button to enable geolocation
2. Allow browser location access when prompted
3. Weather for your current location will be fetched automatically

### Toggle Temperature Unit
- Click on the temperature unit (°C or °F) to toggle between Celsius and Fahrenheit
- All temperature values update instantly

### Persistent Memory
- The app automatically remembers your last searched location
- On page reload, the last location's weather will be displayed automatically

## 📂 Project Structure

```
Internship/
├── index.html                 # Main HTML entry point
├── package.json              # Project dependencies and scripts
├── vite.config.js            # Vite configuration
├── README.md                 # This file
├── public/
│   └── vite.svg             # Vite logo (app icon)
└── src/
    ├── main.js              # Vue app entry point
    ├── App.vue              # Main app component
    ├── style.css            # Global styles
    ├── assets/
    │   └── vue.svg         # Vue logo
    └── components/
        ├── SearchBar.vue    # Search input component
        └── WeatherCard.vue  # Weather display component
```

## 🎨 Design Decisions

### Color Scheme
- **Primary Gradient**: Purple (#667eea to #764ba2) for modern, friendly appearance
- **Accent Colors**: White for cards, complementary blues for UI elements
- **Responsive Typography**: Scales based on device size

### State Management
- Used Vue 3 Composition API with `ref()` for reactive state
- localStorage for persistent data (last searched location)
- Computed properties for derived values (temperature conversion)

### API Integration
- Fetch API for HTTP requests (no external dependencies)
- Proper error handling for network failures and invalid locations
- Loading states to prevent multiple simultaneous requests

### Component Architecture
- **App.vue**: Main orchestrator handling API calls and state
- **SearchBar.vue**: Reusable search input with geolocation
- **WeatherCard.vue**: Displays weather information in organized grid

## ⚠️ Known Limitations & Future Improvements

### Current Limitations
- Single location search (no multi-city comparison)
- API calls limited to free tier (1,000,000/month)
- No offline functionality
- Geolocation only works on HTTPS or localhost
- Weather icons use emojis (not custom SVG)

### Future Enhancement Ideas
- 🗓️ **Extended Forecast**: 5-day or 14-day weather prediction
- 📊 **Charts & Graphs**: Historical data visualization
- 🗺️ **Map Integration**: Show weather on interactive map
- 📍 **Favorites**: Save multiple favorite locations
- 🎨 **Dark Mode**: Theme toggle for better UX
- 🔔 **Alerts**: Notifications for severe weather
- 🌍 **Multiple Languages**: Internationalization support
- 📱 **PWA**: Progressive Web App for offline support
- 🔐 **Backend Proxy**: Secure API key handling for production

## 🔒 Security Notes

- **Client-Side API Key**: The API key is visible in the code (acceptable for free tier)
- For production deployment, use a backend proxy to hide the API key
- No sensitive user data is stored locally
- All API calls use HTTPS

## 🧪 Testing Checklist

- ✅ Search by city name works
- ✅ Search by invalid location shows error
- ✅ Temperature toggle switches between °C and °F
- ✅ Geolocation button fetches weather for current location
- ✅ Last location is remembered on page reload
- ✅ Loading spinner displays during API fetch
- ✅ Responsive on mobile (tested 375px)
- ✅ Responsive on tablet (tested 768px)
- ✅ Responsive on desktop (tested 1920px)
- ✅ All weather details display correctly
- ✅ Error messages are clear and user-friendly

## 📞 Support & Issues

If you encounter any issues:
1. Check browser console for error messages (F12 → Console)
2. Verify internet connection is active
3. Ensure browser allows geolocation (if using location feature)
4. Clear browser cache and reload
5. Try a different location name
6. Verify API key is valid (if using custom key)

## 📄 License

This project is provided as-is for educational and personal use.

## 🎉 Live Demo

To see the app in action:
1. Follow the "Installation & Local Setup" instructions above
2. Run `npm run dev`
3. Open your browser to the provided localhost URL
4. Search for any location (e.g., "London", "New York", "Tokyo")

---

**Built with ❤️ using Vue 3 and Vite**

For more information about the technologies used:
- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [WeatherAPI.com](https://www.weatherapi.com/)
