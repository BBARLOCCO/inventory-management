<template>
  <span class="base-badge" :class="variant">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    required: true,
    validator: (v) => [
      'success', 'warning', 'danger', 'info',
      'increasing', 'decreasing', 'stable',
      'high', 'medium', 'low'
    ].includes(v)
  }
})
</script>

<style scoped>
.base-badge {
  display: inline-block;
  padding: 0.313rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.base-badge.success {
  background: #d1fae5;
  color: #065f46;
}

.base-badge.warning {
  background: #fed7aa;
  color: #92400e;
}

.base-badge.danger {
  background: #fecaca;
  color: #991b1b;
}

.base-badge.info {
  background: #dbeafe;
  color: #1e40af;
}

.base-badge.increasing {
  background: #d1fae5;
  color: #065f46;
}

.base-badge.decreasing {
  background: #fecaca;
  color: #991b1b;
}

.base-badge.stable {
  background: #e0e7ff;
  color: #3730a3;
}

.base-badge.high {
  background: #fecaca;
  color: #991b1b;
}

.base-badge.medium {
  background: #fed7aa;
  color: #92400e;
}

.base-badge.low {
  background: #dbeafe;
  color: #1e40af;
}
</style>
