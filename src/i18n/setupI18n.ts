import { createI18n } from 'vue-i18n'
import { DEFAULT_LOCALE } from '@/constants'
import { detectLocale } from './detectLocale'
import { i18nMessages } from './messages'

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: i18nMessages,
})
