<template>
  <BaseCard :padding="padding">
    <div class="stat-card-top">
      <div class="stat-label">{{ label }}</div>
      <div v-if="$slots.icon" class="stat-icon">
        <slot name="icon" />
      </div>
    </div>
    <div class="stat-value" :class="variant">{{ value }}</div>
    <div v-if="$slots.default" class="stat-extra">
      <slot />
    </div>
  </BaseCard>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'success', 'warning', 'danger', 'info', 'primary'].includes(v)
  },
  padding: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  }
})
</script>

<style scoped>
.stat-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.625rem;
}

.stat-label {
  color: var(--color-text-muted, #64748b);
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-icon {
  color: var(--color-text-muted, #64748b);
  display: flex;
  align-items: center;
}

.stat-value {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  letter-spacing: -0.025em;
}

.stat-value.success {
  color: var(--color-success, #059669);
}

.stat-value.warning {
  color: var(--color-warning, #ea580c);
}

.stat-value.danger {
  color: var(--color-danger, #dc2626);
}

.stat-value.info,
.stat-value.primary {
  color: var(--color-primary, #2563eb);
}

.stat-extra {
  margin-top: 0.625rem;
}
</style>
