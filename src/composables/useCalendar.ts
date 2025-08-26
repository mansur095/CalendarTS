// src/composables/useCalendar.ts

import { ref, computed, watch, onMounted } from 'vue';
import type { DayInfo, DateSelectedEvent, Translation, SupportedLanguage } from '../types/calendar';
import { getTranslation } from '../utils/translations';
// Импортируем наши новые утилиты
import { parseDate, isSameDate, formatDate, getDayOfYear, getWeekNumber } from '../utils/dateUtils';

// Composable-функция будет принимать props и emit как аргументы
export function useCalendar(
  props: { initialDate?: string | null; language?: SupportedLanguage },
  emit: (e: 'date-selected', dateData: DateSelectedEvent) => void
) {
  const currentDate = ref<Date>(new Date());
  const selectedDate = ref<Date | null>(null);
  const today = ref<Date>(new Date());

  const currentTranslation = computed<Translation>(() => {
    return getTranslation(props.language || 'en');
  });

  const monthYear = computed<string>(() => {
    const month = currentTranslation.value.months[currentDate.value.getMonth()];
    const year = currentDate.value.getFullYear();
    return `${month} ${year}`;
  });

  const calendarDays = computed<DayInfo[]>(() => {
    const year = currentDate.value.getFullYear();
    const month = currentDate.value.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const startDate = new Date(firstDayOfMonth);
    // Начинаем календарь с воскресенья (getDay() === 0)
    startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());
    
    return Array.from({ length: 42 }).map((_, i) => {
      const dayDate = new Date(startDate);
      dayDate.setDate(startDate.getDate() + i);

      return {
        date: dayDate,
        day: dayDate.getDate(),
        isCurrentMonth: dayDate.getMonth() === month,
        isToday: isSameDate(dayDate, today.value),
        isSelected: selectedDate.value ? isSameDate(dayDate, selectedDate.value) : false
      };
    });
  });
  
  const emitDateSelected = (): void => {
    if (selectedDate.value) {
      const dayOfWeek = currentTranslation.value.fullWeekdays[selectedDate.value.getDay()];
      emit('date-selected', {
        date: selectedDate.value,
        formatted: formatDate(selectedDate.value),
        dayOfWeek: dayOfWeek,
        dayOfYear: getDayOfYear(selectedDate.value),
        weekNumber: getWeekNumber(selectedDate.value)
      });
    }
  };

  const initializeDate = (): void => {
    if (props.initialDate) {
      const parsed = parseDate(props.initialDate);
      if (parsed) {
        currentDate.value = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
        selectedDate.value = parsed;
        emitDateSelected();
        return;
      }
    }
    const now = new Date();
    currentDate.value = new Date(now.getFullYear(), now.getMonth(), 1);
    selectedDate.value = new Date(now);
    emitDateSelected();
  };

  const previousMonth = (): void => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1);
  };

  const nextMonth = (): void => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1);
  };

  const selectDate = (dayInfo: DayInfo): void => {
    selectedDate.value = new Date(dayInfo.date);
    if (!dayInfo.isCurrentMonth) {
      currentDate.value = new Date(dayInfo.date.getFullYear(), dayInfo.date.getMonth(), 1);
    }
    emitDateSelected();
  };

  watch(() => props.initialDate, initializeDate);
  onMounted(initializeDate);
  
  // Возвращаем только то, что необходимо шаблону и компоненту
  return {
    currentTranslation,
    monthYear,
    calendarDays,
    previousMonth,
    nextMonth,
    selectDate
  };
}