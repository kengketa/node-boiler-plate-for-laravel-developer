<template>
  <PageMain v-if="auth.user">

    <!-- Welcome -->
    <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <div>
        <p class="text-xs font-semibold text-primary uppercase tracking-widest mb-1">{{ greeting }}</p>
        <h1 class="text-2xl font-bold text-base-content">Welcome back, {{ firstName }}!</h1>
        <p class="text-base-content/50 text-sm mt-1">Your workspace is up and running. All systems nominal.</p>
      </div>
      <div class="badge badge-success gap-1.5 py-3 px-3 shrink-0">
        <span class="w-1.5 h-1.5 rounded-full bg-current inline-block"></span>
        All systems online
      </div>
    </div>

    <!-- Stats -->
    <div class="stats stats-vertical sm:stats-horizontal shadow bg-base-100 w-full">
      <div class="stat">
        <div class="stat-figure text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <div class="stat-title">Member since</div>
        <div class="stat-value text-primary text-2xl">{{ memberDays }} days</div>
        <div class="stat-desc">Joined {{ memberSince }}</div>
      </div>

      <div class="stat">
        <div class="stat-figure text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </div>
        <div class="stat-title">Account ID</div>
        <div class="stat-value text-secondary text-2xl">#{{ String(auth.user.id).padStart(4, '0') }}</div>
        <div class="stat-desc">{{ auth.user.email }}</div>
      </div>

      <div class="stat">
        <div class="stat-figure text-accent">
          <div class="avatar placeholder">
            <div class="bg-accent text-accent-content rounded-full w-12 text-xl font-bold flex justify-center items-center">
              <span>{{ auth.user.initials }}</span>
            </div>
          </div>
        </div>
        <div class="stat-title">Logged in as</div>
        <div class="stat-value text-accent text-2xl">{{ auth.user.initials }}</div>
        <div class="stat-desc">{{ auth.user.fullName || 'User' }}</div>
      </div>
    </div>

    <!-- Status cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <div
        v-for="(card, i) in statusCards"
        :key="i"
        class="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow"
      >
        <div class="card-body p-5">
          <div class="flex items-start justify-between mb-2">
            <div class="p-2 rounded-lg" :class="card.iconBg">
              <component :is="'svg'" v-html="card.icon"
                xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" :class="card.iconColor"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
              />
            </div>
            <span class="badge badge-success badge-sm">{{ card.badge }}</span>
          </div>
          <h3 class="card-title text-sm font-semibold text-base-content">{{ card.title }}</h3>
          <p class="text-xs text-base-content/50 leading-relaxed">{{ card.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Quick actions -->
    <AppCard title="Quick Actions">
      <div class="flex flex-wrap gap-2">
        <RouterLink to="/profile" class="btn btn-sm btn-outline">View Profile</RouterLink>
        <RouterLink to="/api-keys" class="btn btn-sm btn-outline">API Keys</RouterLink>
        <RouterLink to="/settings" class="btn btn-sm btn-outline">Settings</RouterLink>
      </div>
    </AppCard>

  </PageMain>

  <!-- Loading -->
  <div class="flex-1 flex items-center justify-center" v-else>
    <span class="loading loading-spinner loading-lg text-primary"></span>
  </div>
</template>

<script lang="ts">
import { useAuthStore } from '@/stores/auth'
import PageMain from '@/components/PageMain.vue'
import AppCard from '@/components/AppCard.vue'

export default {
  name: 'DashboardView',
  components: { PageMain, AppCard },
  setup() {
    const auth = useAuthStore()
    if (!auth.user && auth.isAuthenticated) {
      auth.fetchUser()
    }
    return { auth }
  },
  computed: {
    greeting(): string {
      const h = new Date().getHours()
      if (h < 12) return 'Good morning'
      if (h < 17) return 'Good afternoon'
      return 'Good evening'
    },
    firstName(): string {
      if (!this.auth.user) return ''
      return this.auth.user.fullName?.split(' ')[0] ?? this.auth.user.email.split('@')[0]
    },
    memberSince(): string {
      if (!this.auth.user?.createdAt) return ''
      return new Date(this.auth.user.createdAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
      })
    },
    memberDays(): number {
      if (!this.auth.user?.createdAt) return 1
      const ms = Date.now() - new Date(this.auth.user.createdAt).getTime()
      return Math.max(1, Math.floor(ms / 86_400_000))
    },
    statusCards(): { title: string; badge: string; desc: string; iconBg: string; iconColor: string; icon: string }[] {
      return [
        {
          title: 'Authentication',
          badge: 'Active',
          desc: 'JWT token-based auth is active. Your session is secure and valid.',
          iconBg: 'bg-primary/10',
          iconColor: 'text-primary',
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
        {
          title: 'Database',
          badge: 'Connected',
          desc: 'MySQL 8 connected via Docker on port 3306. All migrations applied.',
          iconBg: 'bg-secondary/10',
          iconColor: 'text-secondary',
          icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        },
        {
          title: 'API Server',
          badge: 'Running',
          desc: 'AdonisJS v6 running on localhost:3333. All routes registered.',
          iconBg: 'bg-accent/10',
          iconColor: 'text-accent',
          icon: '<path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>',
        },
      ]
    },
  },
}
</script>
