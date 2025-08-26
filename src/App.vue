// App.vue
<template>
  <div class="app-container">

    <div class="main-layout">
      <Calendar 
        :initial-date="initialDate"
        :language="currentLanguage"
        @date-selected="onDateSelected"
      />
      
      <div class="date-display-panel">
        <div class="date-display-header">Selected Date</div>
        
        <input 
          type="text" 
          :value="displayDate" 
          :class="dateFieldClass"
          class="date-field"
          readonly
          :placeholder="datePlaceholder"
        />

        <div class="language-selector">
      <label>Language: </label>
      <select v-model="currentLanguage" @change="changeLanguage">
        <option value="en">English</option>
        <option value="ru">Русский</option>
      </select>
    </div>
    
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Calendar from './components/Calendar.vue';
import type { DateSelectedEvent, SupportedLanguage } from './types/calendar';

const initialDate = ref<string>('2025-08-24');
const currentLanguage = ref<SupportedLanguage>('en');
const selectedDateData = ref<DateSelectedEvent | null>(null);

const displayDate = computed<string>(() => {
  return selectedDateData.value ? selectedDateData.value.formatted : '';
});

const dateFieldClass = computed(() => ({
  'has-value': !!selectedDateData.value,
  'empty': !selectedDateData.value
}));

const datePlaceholder = computed<string>(() => {
  const placeholders: Record<SupportedLanguage, string> = {
    'en': 'No date selected',
    'ru': 'Дата не выбрана',
  };
  return placeholders[currentLanguage.value] || placeholders.en;
});

const onDateSelected = (dateData: DateSelectedEvent): void => {
  selectedDateData.value = dateData;
  console.log('Date selected:', dateData);
};

const changeLanguage = (): void => {
  console.log('Language changed to:', currentLanguage.value);
};
</script>

<style scoped>
.app-container {
  max-width: 50rem;
  margin: 0 auto;
  padding: 1.25rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #fff;
  min-height: 100vh;
}

.language-selector {
  margin-top: 1.8rem;
  text-align: center;
}

.language-selector label {
  font-weight: 500;
  margin-right: 0.6rem;
  color: #111;
}

.language-selector select {
  padding: 0.5rem 0.75rem;
  border: 0.1rem solid #d1d5db;
  background: white;
  font-size: 0.8rem;
  color: #111;
  cursor: pointer;
  transition: border-color 0.2s;
}

.language-selector select:focus {
  outline: none;
  border-color: #111;
}

.main-layout {
  display: flex;
  gap: 1.8rem;
  align-items: flex-start;
  justify-content: center;
}

.date-display-panel {
  background: #fff;
  padding: 1.5rem;
  width: 17.5rem;
  height: fit-content;
}

.date-display-header {
  font-size: 1rem;
  color: #111;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.date-field {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  background-color: #fff;
  text-align: center;
  transition: all 0.2s;
  box-sizing: border-box;
}

.date-field.has-value {
  background-color: #fff;
  border-color: #111;
  color: #111;
}

.date-field.empty {
  color: #777;
  font-style: italic;
}

@media (max-width: 768px) {
  .main-layout {
    flex-direction: column;
    align-items: center;
    gap: 1.2rem;
  }
  
  .date-display-panel {
    width: 100%;
    max-width: 20rem;
  }
}
</style>
