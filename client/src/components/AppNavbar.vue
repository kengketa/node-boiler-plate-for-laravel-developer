<template>
  <div class="navbar bg-base-100 shadow-sm border-b border-base-200">
    <div class="navbar-start">
      <RouterLink to="/" class="btn btn-ghost text-xl font-bold">Boilerplate</RouterLink>
    </div>
    <div class="navbar-end">
      <div v-if="auth.user" class="flex items-center gap-3">
        <div class="avatar placeholder">
          <div class="bg-neutral text-neutral-content rounded-full w-9">
            <span class="text-sm">{{ auth.user.initials }}</span>
          </div>
        </div>
        <span class="text-sm hidden sm:block">{{ auth.user.email }}</span>
        <button class="btn btn-ghost btn-sm" @click="handleLogout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

export default {
  name: 'AppNavbar',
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
