<script setup>
import { computed } from 'vue'

const props = defineProps({
  weather: Object,
  tempUnit: String,
  displayTemp: Number
})

const emit = defineEmits(['toggle-unit'])


const getWeatherEmoji = (condition) => {
  const text = condition.toLowerCase()
  if (text.includes('clear') || text.includes('sunny')) return '☀️'
  if (text.includes('cloud')) return '☁️'
  if (text.includes('rain')) return '🌧️'
  if (text.includes('thunderstorm') || text.includes('thunder')) return '⛈️'
  if (text.includes('snow')) return '❄️'
  if (text.includes('mist') || text.includes('fog')) return '🌫️'
  if (text.includes('drizzle')) return '🌦️'
  if (text.includes('partly')) return '⛅'
  return '🌡️'
}

const feelsLikeTemp = computed(() => {
  const celsius = props.weather.current.feelslike_c
  if (props.tempUnit === 'C') {
    return Math.round(celsius)
  } else {
    return Math.round((celsius * 9) / 5 + 32)
  }
})

const weatherIcon = computed(() => {
  return getWeatherEmoji(props.weather.current.condition.text)
})

const toggleUnit = () => {
  emit('toggle-unit')
}
</script>

<template>
  <div class="weather-card">
   
    <div class="location-info">
      <h2 class="location">
        📍 {{ weather.location.name }}, {{ weather.location.country }}
      </h2>
      <p class="time">Last updated: {{ weather.current.last_updated }}</p>
    </div>

   
    <div class="main-weather">
      <div class="temp-section">
        <div class="weather-emoji">{{ weatherIcon }}</div>
        <div class="temperature">
          <span class="temp-value">{{ displayTemp }}</span>
          <span class="temp-unit-toggle" @click="toggleUnit">°{{ tempUnit }}</span>
        </div>
      </div>

      <div class="condition-section">
        <p class="condition-text">{{ weather.current.condition.text }}</p>
      </div>
    </div>

   
    <div class="weather-details">
     
      <div class="detail-card">
        <div class="detail-icon">🌡️</div>
        <div class="detail-content">
          <p class="detail-label">Temperature</p>
          <p class="detail-value">{{ displayTemp }}°{{ tempUnit }}</p>
        </div>
      </div>

    
      <div class="detail-card">
        <div class="detail-icon">🤔</div>
        <div class="detail-content">
          <p class="detail-label">Feels Like</p>
          <p class="detail-value">{{ feelsLikeTemp }}°{{ tempUnit }}</p>
        </div>
      </div>

      
      <div class="detail-card">
        <div class="detail-icon">💧</div>
        <div class="detail-content">
          <p class="detail-label">Humidity</p>
          <p class="detail-value">{{ weather.current.humidity }}%</p>
        </div>
      </div>

      <div class="detail-card">
        <div class="detail-icon">💨</div>
        <div class="detail-content">
          <p class="detail-label">Wind Speed</p>
          <p class="detail-value">{{ Math.round(weather.current.wind_kph) }} km/h</p>
        </div>
      </div>

     
      <div class="detail-card">
        <div class="detail-icon">🔽</div>
        <div class="detail-content">
          <p class="detail-label">Pressure</p>
          <p class="detail-value">{{ weather.current.pressure_mb }} mb</p>
        </div>
      </div>

      
      <div class="detail-card">
        <div class="detail-icon">👁️</div>
        <div class="detail-content">
          <p class="detail-label">Visibility</p>
          <p class="detail-value">{{ Math.round(weather.current.vis_km) }} km</p>
        </div>
      </div>

     
      <div class="detail-card">
        <div class="detail-icon">☀️</div>
        <div class="detail-content">
          <p class="detail-label">UV Index</p>
          <p class="detail-value">{{ weather.current.uv }}</p>
        </div>
      </div>

      
      <div class="detail-card">
        <div class="detail-icon">🌪️</div>
        <div class="detail-content">
          <p class="detail-label">Wind Gust</p>
          <p class="detail-value">{{ Math.round(weather.current.gust_kph) }} km/h</p>
        </div>
      </div>
    </div>

   
    <div class="tip">
      <p>💡 Click on the temperature unit (°{{ tempUnit }}) to toggle between Celsius and Fahrenheit</p>
    </div>
  </div>
</template>

<style scoped>
.weather-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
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

.location-info {
  margin-bottom: 2rem;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 1rem;
}

.location {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.8rem;
  font-weight: 600;
}

.time {
  margin: 0;
  color: #999;
  font-size: 0.9rem;
}

.main-weather {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin: 2rem 0;
  padding: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
}

.temp-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.weather-emoji {
  font-size: 4rem;
  line-height: 1;
}

.temperature {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.temp-value {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}

.temp-unit-toggle {
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  user-select: none;
}

.temp-unit-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.condition-section {
  flex: 1;
}

.condition-text {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 500;
}


.weather-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.detail-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: #f9f9f9;
  border-radius: 12px;
  border-left: 4px solid #667eea;
  transition: all 0.3s ease;
}

.detail-card:hover {
  background: #f0f0f0;
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.detail-icon {
  font-size: 2rem;
  line-height: 1;
}

.detail-content {
  flex: 1;
}

.detail-label {
  margin: 0;
  color: #999;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-value {
  margin: 0.25rem 0 0 0;
  color: #333;
  font-size: 1.25rem;
  font-weight: 600;
}


.tip {
  background: rgba(102, 126, 234, 0.1);
  border-left: 4px solid #667eea;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1.5rem;
}

.tip p {
  margin: 0;
  color: #333;
  font-size: 0.9rem;
}


@media (max-width: 768px) {
  .weather-card {
    padding: 1.5rem;
  }

  .main-weather {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .location {
    font-size: 1.5rem;
  }

  .weather-emoji {
    font-size: 3rem;
  }

  .temp-value {
    font-size: 2.5rem;
  }

  .weather-details {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .weather-card {
    padding: 1rem;
  }

  .location-info {
    margin-bottom: 1.5rem;
  }

  .location {
    font-size: 1.3rem;
  }

  .main-weather {
    padding: 1rem;
    gap: 0.75rem;
  }

  .weather-emoji {
    font-size: 2.5rem;
  }

  .temp-value {
    font-size: 2rem;
  }

  .temp-unit-toggle {
    font-size: 1.2rem;
  }

  .condition-text {
    font-size: 1rem;
  }

  .weather-details {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .detail-card {
    padding: 1rem;
  }

  .detail-icon {
    font-size: 1.75rem;
  }

  .detail-value {
    font-size: 1.1rem;
  }
}
</style>