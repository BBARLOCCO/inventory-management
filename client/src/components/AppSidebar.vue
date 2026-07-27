<template>
  <aside class="app-sidebar" :class="{ collapsed }">
    <div class="brand" v-if="!collapsed">
      <h1 class="brand-title">{{ t('nav.companyName') }}</h1>
      <span class="brand-subtitle">{{ t('nav.subtitle') }}</span>
    </div>

    <nav class="sidebar-nav">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: route.path === item.to }"
      >
        <component
          :is="item.icon"
          :size="20"
          :title="collapsed ? t(item.labelKey) : null"
        />
        <span v-if="!collapsed">{{ t(item.labelKey) }}</span>
      </router-link>
    </nav>

    <button class="collapse-toggle" @click="toggle" :title="collapsed ? t('nav.expand') : t('nav.collapse')">
      <component :is="collapsed ? PanelLeftOpen : PanelLeftClose" :size="18" />
    </button>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { PanelLeftClose, PanelLeftOpen } from '@lucide/vue'
import { navItems } from '../navigation.js'
import { useSidebar } from '../composables/useSidebar'
import { useI18n } from '../composables/useI18n'

const route = useRoute()
const { collapsed, toggle } = useSidebar()
const { t } = useI18n()
</script>

<style scoped>
.app-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  flex-shrink: 0;
  width: var(--sidebar-width, 260px);
  background: var(--color-text, #0f172a);
  display: flex;
  flex-direction: column;
  padding: var(--space-6, 1.5rem) var(--space-4, 1rem);
  transition: width 0.2s ease;
  overflow-x: hidden;
  z-index: 110;
}

.app-sidebar.collapsed {
  width: var(--sidebar-width-collapsed, 72px);
  align-items: center;
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  margin-bottom: var(--space-8, 2rem);
  padding: 0 var(--space-2, 0.5rem);
  white-space: nowrap;
}

.brand-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.025em;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 400;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
  width: 100%;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  color: #94a3b8;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  border-radius: var(--radius-md, 10px);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.app-sidebar.collapsed .nav-item {
  justify-content: center;
  padding: 0.625rem;
}

.nav-item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.nav-item.active {
  color: #ffffff;
  background: rgba(37, 99, 235, 0.25);
}

.collapse-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: var(--space-4, 1rem);
  padding: 0.5rem;
  width: 100%;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md, 10px);
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.2s ease;
}

.collapse-toggle:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}
</style>
