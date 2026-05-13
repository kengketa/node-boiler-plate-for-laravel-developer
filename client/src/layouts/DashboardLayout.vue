<template>
  <div class="flex h-screen overflow-hidden bg-base-200">

    <!-- Mobile overlay -->
    <Transition name="fade">
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 bg-black/30 z-20 lg:hidden"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- Sidebar -->
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <!-- Main column -->
    <div class="flex-1 flex flex-col overflow-hidden min-w-0">

      <!-- Topbar -->
      <header class="bg-base-100 border-b border-base-200 px-4 sm:px-8 h-14 flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3">
          <!-- Hamburger — mobile only -->
          <button
            class="btn btn-ghost btn-sm btn-square lg:hidden"
            @click="sidebarOpen = !sidebarOpen"
            aria-label="Toggle sidebar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div class="flex items-center gap-2 text-sm">
            <span class="font-medium text-base-content">{{ pageTitle }}</span>
          </div>
        </div>
        <div class="text-xs text-base-content/40 hidden sm:block">{{ currentDate }}</div>
      </header>

      <!-- Routed content -->
      <RouterView />
    </div>
  </div>
</template>

<script lang="ts">
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'

const TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  profile: 'Profile',
  settings: 'Settings',
  'api-keys': 'API Keys',
}

export default {
  name: 'DashboardLayout',
  components: { AppSidebar },
  setup() {
    const route = useRoute()
    return { route }
  },
  data() {
    return { sidebarOpen: false }
  },
  computed: {
    pageTitle(): string {
      return TITLES[String(this.route.name)] ?? 'Dashboard'
    },
    currentDate(): string {
      return new Date().toLocaleDateString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
      })
    },
  },
  watch: {
    $route() {
      this.sidebarOpen = false
    },
  },
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
