<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search', 'geolocation'])
const props = defineProps({
  disabled: Boolean
})

const searchInput = ref('')

const handleSearch = () => {
  if (searchInput.value.trim()) {
    emit('search', searchInput.value.trim())
    searchInput.value = ''
  }
}

const handleKeyup = (e) => {
  if (e.key === 'Enter') {
    handleSearch()
  }
}

const handleGeolocation = () => {
  emit('geolocation')
}
</script>

<template>
  <div class="search-container">
    <div class="search-bar">
      <input
        v-model="searchInput"
        type="text"
        class="search-input"
        placeholder="Enter city name (e.g., London, New York, Tokyo)..."
        :disabled="disabled"
        @keyup="handleKeyup"
      />
      <button
        class="search-btn"
        :disabled="disabled || !searchInput.trim()"
        @click="handleSearch"
      >
        🔍 Search
      </button>
      <button
        class="geo-btn"
        :disabled="disabled"
        @click="handleGeolocation"
        title="Get weather for your current location"
      >
        📍
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-container {
  margin: 1.5rem 0;
}

.search-bar {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  flex: 1;
  min-width: 250px;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  color: #333;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.search-input:disabled {
  background: rgba(255, 255, 255, 0.6);
  cursor: not-allowed;
}

.search-btn,
.geo-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  color: #667eea;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-btn {
  min-width: 120px;
}

.geo-btn {
  padding: 0.75rem 1rem;
  min-width: auto;
}

.search-btn:hover:not(:disabled),
.geo-btn:hover:not(:disabled) {
  background: #667eea;
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transform: translateY(-2px);
}

.search-btn:disabled,
.geo-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}


@media (max-width: 600px) {
  .search-bar {
    gap: 0.5rem;
  }

  .search-input {
    min-width: 150px;
    font-size: 0.95rem;
    padding: 0.65rem 0.85rem;
  }

  .search-btn,
  .geo-btn {
    padding: 0.65rem 1rem;
    font-size: 0.95rem;
  }

  .search-btn {
    min-width: 100px;
  }
}

@media (max-width: 480px) {
  .search-bar {
    flex-direction: column;
    gap: 0.5rem;
  }

  .search-input {
    width: 100%;
    min-width: auto;
  }

  .search-btn {
    width: 100%;
  }

  .geo-btn {
    width: 100%;
  }
}
</style>