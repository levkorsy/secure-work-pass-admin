import { createI18n } from 'vue-i18n'
import ru from '@/locales/ru'
import en from '@/locales/en'
import he from '@/locales/he'
import ar from '@/locales/ar'

export default createI18n({
  legacy: false,
  locale: localStorage.getItem('language') || 'ru',
  fallbackLocale: 'en',
  messages: {
    ru,
    en,
    he,
    ar,
  },
})
