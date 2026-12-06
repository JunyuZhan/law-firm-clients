<template>
  <div
    v-if="capturedError"
    class="error-boundary"
    role="alert"
  >
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <button
      type="button"
      class="error-boundary__retry"
      @click="retry"
    >
      {{ retryLabel }}
    </button>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'
import logger from '@/utils/logger'

withDefaults(defineProps<{
  title?: string
  description?: string
  retryLabel?: string
}>(), {
  title: '页面出现问题',
  description: '这一块内容暂时无法显示。可以重试；如果反复出现，请返回上一页或刷新。',
  retryLabel: '重试',
})

const capturedError = ref<unknown>(null)

onErrorCaptured((err) => {
  capturedError.value = err
  logger.error('组件渲染失败', err)
  return false
})

function retry() {
  capturedError.value = null
}
</script>

<style scoped>
.error-boundary {
  margin: 24px auto;
  max-width: 560px;
  padding: 28px 24px;
  border: 1px solid var(--lex-outline, #e8ecef);
  border-radius: 12px;
  background: var(--lex-surface-strong, #fff);
  color: var(--lex-text, #102a43);
  text-align: center;
}

.error-boundary h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.error-boundary p {
  margin: 0 0 16px;
  color: var(--lex-text-secondary, #486581);
}

.error-boundary__retry {
  border: 0;
  border-radius: 6px;
  padding: 8px 16px;
  background: var(--lex-primary, #1b3b5f);
  color: #fff;
  cursor: pointer;
}
</style>
