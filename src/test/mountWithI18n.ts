import { mount, type MountingOptions, type VueWrapper } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import type { Component } from 'vue'
import { DEFAULT_LOCALE } from '@/constants'
import { i18nMessages } from '@/i18n/messages'

export function mountWithI18n(
  component: Component,
  options: MountingOptions<Record<string, unknown>> = {},
): VueWrapper {
  const i18n = createI18n({
    legacy: false,
    locale: DEFAULT_LOCALE,
    fallbackLocale: DEFAULT_LOCALE,
    messages: i18nMessages,
  })

  return mount(component, {
    ...options,
    global: {
      ...options.global,
      plugins: [i18n, ...(options.global?.plugins ?? [])],
    },
  })
}
