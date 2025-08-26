<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="calendar-container">
    <div class="calendar-header">
      <button class="nav-button" @click="previousMonth">◀</button>
      <div class="month-year">{{ monthYear }}</div>
      <button class="nav-button" @click="nextMonth">▶</button>
    </div>
    
    <div class="calendar-grid">
      <div 
        v-for="weekday in currentTranslation.weekdays" 
        :key="weekday"
        class="weekday-header">
        {{ weekday }}
      </div>
      
      <button
        v-for="dayInfo in calendarDays"
        :key="dayInfo.date.getTime()"
        class="calendar-day"
        :class="{
          'other-month': !dayInfo.isCurrentMonth,
          'today': dayInfo.isToday,
          'selected': dayInfo.isSelected
        }"
        @click="selectDate(dayInfo)">
        {{ dayInfo.day }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DateSelectedEvent, SupportedLanguage } from '../types/calendar';
import { useCalendar } from '../composables/useCalendar';

interface Props {
  initialDate?: string | null;
  language?: SupportedLanguage;
}

const props = withDefaults(defineProps<Props>(), {
  initialDate: null,
  language: 'en'
});

const emit = defineEmits<{
  (e: 'date-selected', dateData: DateSelectedEvent): void;
}>();

const {
  currentTranslation,
  monthYear,
  calendarDays,
  previousMonth,
  nextMonth,
  selectDate
} = useCalendar(props, emit);

</script>

<style scoped>
.calendar-container {
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 1.5rem;
  width: 20rem;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.nav-button {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #6b7280;
  width: 2.2rem;
  height: 2.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.nav-button:hover {
  color: #333;
}

.month-year {
  font-size: 1rem;
  font-weight: 600;
  color: #111;
  min-width: 9rem;
  text-align: center;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.2rem;
}

.weekday-header {
  text-align: center;
  font-size: 0.8rem;
  color: #2563eb;
  padding: 0.7rem 0.2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1rem;
}

.calendar-day {
  width: 2.2rem;
  height: 2.2rem;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
  color: #9ebcff;
}

.calendar-day:hover {
  background-color: #f4f9ff;
  color: #2563eb;
}

.calendar-day.other-month {
  color: #999;
}

.calendar-day.other-month:hover {
  color: #999;
  background-color: #fff;
}

.calendar-day.selected {
  background-color: #2563eb;
  color: #fff;
}

.calendar-day.selected.today {
  background-color: #111;
  color: #fff;
}

</style>