import { defineComponent, nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ErrorBoundary from '../ErrorBoundary.vue'

const BrokenChild = defineComponent({
  name: 'BrokenChild',
  setup() {
    throw new Error('render failed')
  },
  template: '<div class="broken">should not show</div>',
})

const HealthyChild = defineComponent({
  name: 'HealthyChild',
  template: '<p class="healthy">内容正常</p>',
})

describe('ErrorBoundary', () => {
  it('renders the slot when the child does not throw', () => {
    const wrapper = mount(ErrorBoundary, {
      slots: { default: HealthyChild },
    })

    expect(wrapper.find('.healthy').text()).toBe('内容正常')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })

  it('shows a fallback instead of a blank page when a child throws', async () => {
    const wrapper = mount(ErrorBoundary, {
      slots: { default: BrokenChild },
      global: {
        config: {
          errorHandler: () => undefined,
        },
      },
    })

    await nextTick()
    expect(wrapper.find('[role="alert"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('页面出现问题')
    expect(wrapper.find('.broken').exists()).toBe(false)

    await wrapper.find('.error-boundary__retry').trigger('click')
    await nextTick()
    expect(wrapper.find('[role="alert"]').exists()).toBe(true)
  })
})