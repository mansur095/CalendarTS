export interface DayInfo {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export interface DateSelectedEvent {
  date: Date;
  formatted: string;
  dayOfWeek: string;
  dayOfYear: number;
  weekNumber: number;
}

export interface Translation {
  months: string[];
  weekdays: string[];
  fullWeekdays: string[];
}

export interface Translations {
  [key: string]: Translation;
}

export type SupportedLanguage = 'en' | 'ru';