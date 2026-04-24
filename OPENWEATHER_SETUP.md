# OpenWeather API Setup

This weather app now uses the **OpenWeatherMap One Call API 3.0** for weather data.

## Getting Your API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your default API key

## Configuration

### Option 1: Hardcode in App (Development)
Edit `src/App.vue` and replace the placeholder:

```javascript
const openWeatherKey = ref('YOUR_OPENWEATHER_API_KEY')
```

Replace `YOUR_OPENWEATHER_API_KEY` with your actual API key from OpenWeatherMap.

### Option 2: Environment Variables (Recommended)
1. Create a `.env` file in the project root:
   ```
   VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
   ```

2. Update `src/App.vue` to use it:
   ```javascript
   const openWeatherKey = ref(import.meta.env.VITE_OPENWEATHER_API_KEY)
   ```

3. Add `.env` to `.gitignore` to avoid committing your key

## API Response Structure

The app now uses the OpenWeather One Call API which provides:
- **Current weather** - Real-time conditions, temperature, humidity, wind, etc.
- **Hourly forecast** - 48-hour predictions
- **Daily forecast** - 7-day predictions
- **Alerts** - Weather warnings for the location
- **UV Index** - Sun exposure levels
- **Visibility & Pressure** - Additional environmental data

## Data Format

Current weather data fields being used:
```javascript
{
  current: {
    dt: Unix timestamp,
    temp: Temperature in Celsius,
    feels_like: Perceived temperature,
    humidity: Humidity percentage,
    pressure: Atmospheric pressure,
    wind_speed: Wind speed in m/s,
    wind_deg: Wind direction in degrees,
    wind_gust: Wind gust speed,
    clouds: Cloud coverage percentage,
    visibility: Visibility in meters,
    uvi: UV Index,
    weather: [
      {
        id: Weather condition ID,
        main: Weather condition name,
        description: Weather description,
        icon: Weather icon code
      }
    ]
  },
  location: {
    name: Location name,
    country: Country name (optional)
  }
}
```

## Temperature Units

The app displays temperatures in both Celsius and Fahrenheit.
- API requests use `units=metric` (Celsius)
- Click the temperature unit (°C or °F) to toggle between units

## Testing

Use the sample data provided to test the UI without API calls:
```json
{
  "lat": -1.9441,
  "lon": 30.0619,
  "timezone": "Africa/Kigali",
  "current": {
    "temp": 24.6,
    "feels_like": 25.1,
    "humidity": 78,
    ...
  }
}
```

## Troubleshooting

- **"Location not found"**: Check your location spelling
- **API errors**: Verify your API key is valid and has not exceeded rate limits
- **CORS errors**: OpenWeatherMap API supports CORS for browser requests
- **No data after search**: Check browser console for error messages
