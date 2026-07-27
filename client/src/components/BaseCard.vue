<template>
  <div class="base-card" :class="{ 'span-full': spanFull, 'no-hover': !hoverable }" :style="paddingStyle">
    <div v-if="$slots.header" class="base-card-header">
      <slot name="header" />
    </div>
    <div v-else-if="title" class="base-card-header">
      <h3 class="base-card-title">{{ title }}</h3>
      <div v-if="$slots.actions" class="base-card-actions">
        <slot name="actions" />
      </div>
    </div>

    <div class="base-card-body">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  padding: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  spanFull: {
    type: Boolean,
    default: false
  },
  hoverable: {
    type: Boolean,
    default: true
  }
})

const paddingMap = {
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem'
}

const paddingStyle = computed(() => ({
  padding: paddingMap[props.padding]
}))
</script>

<style scoped>
.base-card {
  background: var(--color-surface, #ffffff);
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: var(--radius-lg, 12px);
  box-shadow: var(--shadow-xs, 0 1px 3px 0 rgba(0, 0, 0, 0.05));
  transition: all 0.2s ease;
}

.base-card.span-full {
  grid-column: 1 / -1;
}

.base-card:not(.no-hover):hover {
  border-color: var(--color-border-strong, #cbd5e1);
  box-shadow: var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.06));
}

.base-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.875rem;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
}

.base-card-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  letter-spacing: -0.025em;
}

.base-card-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>
