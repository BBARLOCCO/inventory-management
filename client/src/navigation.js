import { LayoutDashboard, Package, ShoppingCart, DollarSign, TrendingUp, BarChart3 } from '@lucide/vue'

export const navItems = [
  { to: '/', icon: LayoutDashboard, labelKey: 'nav.overview' },
  { to: '/inventory', icon: Package, labelKey: 'nav.inventory' },
  { to: '/orders', icon: ShoppingCart, labelKey: 'nav.orders' },
  { to: '/spending', icon: DollarSign, labelKey: 'nav.finance' },
  { to: '/demand', icon: TrendingUp, labelKey: 'nav.demandForecast' },
  { to: '/reports', icon: BarChart3, labelKey: 'nav.reports' }
]
