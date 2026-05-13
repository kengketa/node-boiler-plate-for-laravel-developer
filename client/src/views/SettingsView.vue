<template>
  <PageMain max-width="max-w-2xl">

    <!-- Notifications -->
    <AppCard title="Notifications" desc="Choose what alerts you want to receive.">
      <div class="space-y-3">
        <div
          v-for="item in notifications"
          :key="item.key"
          class="flex items-start justify-between gap-4 py-2 border-b border-base-200 last:border-0"
        >
          <div>
            <p class="text-sm font-medium text-base-content">{{ item.label }}</p>
            <p class="text-xs text-base-content/50">{{ item.desc }}</p>
          </div>
          <input type="checkbox" class="toggle toggle-primary toggle-sm mt-0.5 shrink-0" v-model="notifState[item.key]" />
        </div>
      </div>
      <div class="pt-4">
        <button class="btn btn-primary btn-sm" @click="saveNotifications">Save Preferences</button>
      </div>
    </AppCard>

    <!-- Security -->
    <AppCard title="Security" desc="Manage your account security options.">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-base-200">
        <div>
          <p class="text-sm font-medium text-base-content">Two-Factor Authentication</p>
          <p class="text-xs text-base-content/50">Add an extra layer of security to your account.</p>
        </div>
        <span class="badge badge-warning badge-sm shrink-0">Coming soon</span>
      </div>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3">
        <div>
          <p class="text-sm font-medium text-base-content">Active Sessions</p>
          <p class="text-xs text-base-content/50">View and manage your active login sessions.</p>
        </div>
        <span class="badge badge-warning badge-sm shrink-0">Coming soon</span>
      </div>
    </AppCard>

    <!-- Danger zone -->
    <AppCard title="Danger Zone" desc="Irreversible actions. Proceed with caution." danger>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p class="text-sm font-medium text-base-content">Delete Account</p>
          <p class="text-xs text-base-content/50">Permanently delete your account and all associated data.</p>
        </div>
        <button class="btn btn-error btn-outline btn-sm shrink-0" @click="handleDeleteAccount">
          Delete Account
        </button>
      </div>
    </AppCard>

  </PageMain>
</template>

<script lang="ts">
import { useAlert } from '@/composables/useAlert'
import PageMain from '@/components/PageMain.vue'
import AppCard from '@/components/AppCard.vue'

export default {
  name: 'SettingsView',
  components: { PageMain, AppCard },
  setup() {
    const alert = useAlert()
    return { alert }
  },
  data() {
    return {
      notifState: {
        security: true,
        updates: false,
        newsletter: false,
      } as Record<string, boolean>,
      notifications: [
        {
          key: 'security',
          label: 'Security Alerts',
          desc: 'Get notified about logins, password changes, and suspicious activity.',
        },
        {
          key: 'updates',
          label: 'Product Updates',
          desc: 'Receive emails about new features and improvements.',
        },
        {
          key: 'newsletter',
          label: 'Newsletter',
          desc: 'Monthly digest with tips and community highlights.',
        },
      ],
    }
  },
  methods: {
    async saveNotifications() {
      // TODO: persist to API
      this.alert.success('Preferences saved.')
    },
    async handleDeleteAccount() {
      const confirmed = await this.alert.deleteConfirm(
        'Delete Account?',
        'This action cannot be undone. All your data will be permanently deleted.',
      )
      if (confirmed) {
        // TODO: call delete API then logout
        this.alert.success('Account deleted.')
      }
    },
  },
}
</script>
