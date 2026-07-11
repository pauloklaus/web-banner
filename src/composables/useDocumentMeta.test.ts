import { defineComponent, nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { i18nMessages } from '@/i18n/messages'
import { useDocumentMeta } from './useDocumentMeta'

vi.mock('@/config', () => ({
  APP_NAME: 'WebBanner',
  SITE_URL: 'https://example.com',
}))

const TestHost = defineComponent({
  setup() {
    useDocumentMeta()
    return {}
  },
  template: '<div />',
})

describe('useDocumentMeta', () => {
  it('sets document title and meta tags on mount', async () => {
    const wrapper = mount(TestHost, {
      global: {
        plugins: [
          createI18n({
            legacy: false,
            locale: 'en',
            fallbackLocale: 'en',
            messages: i18nMessages,
          }),
        ],
      },
    })
    await nextTick()

    expect(document.title).toBe('WebBanner')
    expect(document.documentElement.lang).toBe('en')
    expect(
      document.head
        .querySelector('meta[name="description"]')
        ?.getAttribute('content'),
    ).toBeTruthy()
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull()
    wrapper.unmount()
  })
})
