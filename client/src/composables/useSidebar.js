import { ref } from 'vue'

// Shared sidebar collapse state (singleton pattern, same as useFilters.js)
const collapsed = ref(false)

const mql = window.matchMedia('(max-width: 1024px)')
if (mql.matches) collapsed.value = true
mql.addEventListener('change', (e) => {
  if (e.matches) collapsed.value = true
  // when e.matches is false (window widened back past 1024px), leave
  // `collapsed` as-is rather than forcing it open — this is what lets a
  // manual expand/collapse choice persist instead of fighting the listener
})

export function useSidebar() {
  const toggle = () => {
    collapsed.value = !collapsed.value
  }

  return {
    collapsed,
    toggle
  }
}
