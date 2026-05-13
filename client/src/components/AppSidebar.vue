<template>
  <aside
    class="fixed inset-y-0 left-0 z-30 w-64 bg-base-100 border-r border-base-200 flex flex-col
           transition-transform duration-200 ease-in-out
           lg:relative lg:z-auto lg:shrink-0 lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <!-- Logo -->
    <div class="px-5 py-4 border-b border-base-200 flex items-center gap-3">
      <div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-primary-content">
          <rect x="1" y="1" width="6" height="6" fill="currentColor"/>
          <rect x="9" y="1" width="6" height="6" fill="currentColor" opacity="0.4"/>
          <rect x="1" y="9" width="6" height="6" fill="currentColor" opacity="0.4"/>
          <rect x="9" y="9" width="6" height="6" fill="currentColor"/>
        </svg>
      </div>
      <span class="font-bold text-sm tracking-wide text-base-content">Boilerplate</span>
      <!-- Close button — mobile only -->
      <button class="btn btn-ghost btn-xs btn-square ml-auto lg:hidden" @click="$emit('close')">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- Navigation -->
    <ul class="menu menu-md flex-1 py-3 px-2 gap-0.5">
      <li class="menu-title text-xs">Menu</li>
      <li>
        <RouterLink to="/" exact-active-class="active" class="flex items-center gap-2.5 font-medium" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          </svg>
          Dashboard
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/profile" active-class="active" class="flex items-center gap-2.5 font-medium" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
          Profile
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/settings" active-class="active" class="flex items-center gap-2.5 font-medium" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          Settings
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/api-keys" active-class="active" class="flex items-center gap-2.5 font-medium" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          API Keys
        </RouterLink>
      </li>
    </ul>

    <!-- User -->
    <div v-if="auth.user" class="border-t border-base-200 p-3 flex items-center gap-2.5">
      <div class="avatar placeholder shrink-0">
        <div class="bg-primary text-primary-content rounded-lg w-9 text-sm font-bold">
          <span>{{ auth.user.initials }}</span>
        </div>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium truncate text-base-content">{{ auth.user.fullName || 'User' }}</p>
        <p class="text-xs text-base-content/50 truncate">{{ auth.user.email }}</p>
      </div>
      <button class="btn btn-ghost btn-xs text-base-content/50 hover:text-error" @click="handleLogout">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
      </button>
    </div>
  </aside>
</template>

<script lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

export default {
  name: 'AppSidebar',
  props: {
    open: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup() {
    const auth = useAuthStore()
    const router = useRouter()

    async function handleLogout() {
      await auth.logout()
      router.push('/login')
    }

    return { auth, handleLogout }
  },
}
</script>
