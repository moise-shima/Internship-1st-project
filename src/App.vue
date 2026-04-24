<script setup>
import { ref, computed, onMounted } from 'vue'
import WeatherCard from './components/WeatherCard.vue'
import SearchBar from './components/SearchBar.vue'

const weatherData = ref(null)
const loading = ref(false)
const error = ref(null)
const searchQuery = ref('')
const tempUnit = ref('C') 
const apiKey = ref('969bbf38737a40a2aac104412262204')
const lastSearchedLocation = ref('')

onMounted(() => {
  const saved = localStorage.getItem('lastLocation')
  if (saved) {
    lastSearchedLocation.value = saved
    fetchWeather(saved)
  }
})


const fetchWeather = async (location) => {
  if (!location.trim()) {
    error.value = 'Please enter a location'
    return
  }

  loading.value = true
  error.value = null
  weatherData.value = null

  try {
   
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey.value}&q=${encodeURIComponent(
        location
      )}&aqi=no`
    )

    if (!response.ok) {
      if (response.status === 400) {
        error.value = 'Location not found. Please try again.'
      } else {
        error.value = `Error: ${response.statusText}`
      }
      return
    }

    const data = await response.json()
    weatherData.value = data
    lastSearchedLocation.value = location
    localStorage.setItem('lastLocation', location)
  } catch (err) {
    error.value = `Failed to fetch weather data: ${err.message}`
    console.error('API Error:', err)
  } finally {
    loading.value = false
  }
}

const handleSearch = (query) => {
  searchQuery.value = query
  fetchWeather(query)
}

const toggleTempUnit = () => {
  tempUnit.value = tempUnit.value === 'C' ? 'F' : 'C'
}

const getGeolocation = () => {
  if (!navigator.geolocation) {
    error.value = 'Geolocation is not supported by your browser'
    return
  }

  loading.value = true
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords
      
      fetchWeatherByCoords(latitude, longitude)
    },
    (err) => {
      loading.value = false
      error.value = `Geolocation error: ${err.message}`
    }
  )
}

const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey.value}&q=${lat},${lon}&aqi=no`
    )

    if (!response.ok) {
      error.value = 'Could not fetch weather for your location'
      return
    }

    const data = await response.json()
    weatherData.value = data
    lastSearchedLocation.value = data.location.name
    localStorage.setItem('lastLocation', data.location.name)
  } catch (err) {
    error.value = `Failed to fetch weather: ${err.message}`
  } finally {
    loading.value = false
  }
}

const displayTemp = computed(() => {
  if (!weatherData.value) return ''
  const celsius = weatherData.value.current.temp_c
  if (tempUnit.value === 'C') {
    return Math.round(celsius)
  } else {
    return Math.round((celsius * 9) / 5 + 32)
  }
})
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="container">
        <h1 class="title">⛅ Weather App</h1>
        <p class="subtitle">Get real-time weather for any location</p>
      </div>
    </header>

    <main class="main">
      <div class="container">
        
        <SearchBar
          @search="handleSearch"
          @geolocation="getGeolocation"
          :disabled="loading"
        />

       
        <div v-if="error" class="error-message">
          ❌ {{ error }}
        </div>

        
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>Loading weather data...</p>
        </div>

       
        <div v-if="weatherData && !loading" class="weather-section">
          <WeatherCard
            :weather="weatherData"
            :temp-unit="tempUnit"
            :display-temp="displayTemp"
            @toggle-unit="toggleTempUnit"
          />
        </div>

       
        <div v-if="!weatherData && !loading && !error" class="welcome">
          <p>Search for a location to see the current weather</p>
          <p class="small">Or use the geolocation button to get weather for your current location</p>
        </div>
      </div>
    </main>

    <footer class="footer">
      <p>&copy; 2026 Weather App. Data provided by WeatherAPI.com</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  background: rgba(0, 0, 0, 0.2);
  padding: 2rem 1rem;
  color: white;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.title {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.subtitle {
  margin: 0.5rem 0 0 0;
  font-size: 1rem;
  opacity: 0.9;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.main {
  flex: 1;
  padding: 2rem 1rem;
}

.weather-section {
  margin-top: 2rem;
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: white;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error-message {
  background: rgba(255, 71, 71, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  animation: slideUp 0.5s ease-out;
  box-shadow: 0 4px 12px rgba(255, 71, 71, 0.4);
}

.welcome {
  text-align: center;
  color: white;
  padding: 3rem 1rem;
  font-size: 1.1rem;
}

.welcome .small {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-top: 1rem;
}

.footer {
  background: rgba(0, 0, 0, 0.3);
  color: white;
  text-align: center;
  padding: 1.5rem;
  font-size: 0.9rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 0.9rem;
  }

  .header {
    padding: 1.5rem 1rem;
  }

  .main {
    padding: 1.5rem 1rem;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 1.5rem;
  }

  .subtitle {
    font-size: 0.8rem;
  }

  .header {
    padding: 1rem;
  }

  .main {
    padding: 1rem;
  }
}
</style>
