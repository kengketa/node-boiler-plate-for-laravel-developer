<template>
  <PageMain max-width="max-w-3xl">

    <!-- Create new key -->
    <AppCard title="Create New Key" desc="Give your key a descriptive name so you can identify it later.">
      <form @submit.prevent="createKey" class="flex flex-col sm:flex-row gap-3">
        <input
          v-model="newKeyName"
          type="text"
          placeholder="e.g. Production, CI Pipeline"
          class="input input-bordered flex-1"
          required
        />
        <button type="submit" class="btn btn-primary shrink-0" :disabled="creating">
          <span v-if="creating" class="loading loading-spinner loading-sm"></span>
          Generate Key
        </button>
      </form>
    </AppCard>

    <!-- Keys list -->
    <AppCard title="Your API Keys">
      <div v-if="keys.length === 0" class="text-center py-10">
        <div class="w-12 h-12 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-base-content/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <p class="text-sm text-base-content/50">No API keys yet. Create one above.</p>
      </div>

      <!-- Mobile card list -->
      <div class="sm:hidden space-y-3">
        <div v-for="key in keys" :key="key.id" class="border border-base-200 rounded-lg p-4 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-medium text-sm text-base-content">{{ key.name }}</span>
            <button class="btn btn-ghost btn-xs text-error" @click="handleRevoke(key.id)">Revoke</button>
          </div>
          <code class="text-xs font-mono text-base-content/60 bg-base-200 px-2 py-0.5 rounded block break-all">
            {{ key.preview }}
          </code>
          <div class="flex gap-4 text-xs text-base-content/40">
            <span>Created: {{ key.createdAt }}</span>
            <span>Last used: {{ key.lastUsed ?? 'Never' }}</span>
          </div>
        </div>
      </div>

      <!-- Desktop table -->
      <div class="hidden sm:block overflow-x-auto">
        <table class="table table-sm">
          <thead>
            <tr class="text-xs text-base-content/50">
              <th>Name</th><th>Key</th><th>Created</th><th>Last used</th><th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="key in keys" :key="key.id" class="hover">
              <td class="font-medium text-base-content text-sm">{{ key.name }}</td>
              <td>
                <code class="text-xs font-mono text-base-content/60 bg-base-200 px-2 py-0.5 rounded">{{ key.preview }}</code>
              </td>
              <td class="text-xs text-base-content/50">{{ key.createdAt }}</td>
              <td class="text-xs text-base-content/50">{{ key.lastUsed ?? 'Never' }}</td>
              <td class="text-right">
                <button class="btn btn-ghost btn-xs text-error" @click="handleRevoke(key.id)">Revoke</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppCard>

    <!-- Usage example -->
    <AppCard title="Usage Example" desc="Include your key in the Authorization header for every request.">
      <div class="mockup-code text-xs sm:text-sm overflow-x-auto">
        <pre data-prefix="$"><code>curl http://localhost:3333/api/v1/account/profile \</code></pre>
        <pre data-prefix=" "><code>  -H "Authorization: Bearer YOUR_API_KEY"</code></pre>
      </div>
    </AppCard>

  </PageMain>
</template>

<script lang="ts">
import { useAlert } from '@/composables/useAlert'
import PageMain from '@/components/PageMain.vue'
import AppCard from '@/components/AppCard.vue'

interface ApiKey {
  id: number
  name: string
  preview: string
  createdAt: string
  lastUsed: string | null
}

export default {
  name: 'ApiKeysView',
  components: { PageMain, AppCard },
  setup() {
    const alert = useAlert()
    return { alert }
  },
  data() {
    return {
      newKeyName: '',
      creating: false,
      keys: [
        { id: 1, name: 'Production', preview: 'sk_live_••••••••••••ABCD', createdAt: 'Jan 15, 2025', lastUsed: '2 hours ago' },
        { id: 2, name: 'CI Pipeline', preview: 'sk_live_••••••••••••XY12', createdAt: 'Mar 3, 2025', lastUsed: 'Yesterday' },
      ] as ApiKey[],
    }
  },
  methods: {
    async createKey() {
      this.creating = true
      try {
        // TODO: call API
        await new Promise((r) => setTimeout(r, 500))
        const token = 'sk_live_' + Math.random().toString(36).slice(2, 18).toUpperCase()
        const preview = token.slice(0, 12) + '••••' + token.slice(-4)
        this.keys.unshift({
          id: Date.now(),
          name: this.newKeyName,
          preview,
          createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          lastUsed: null,
        })
        this.newKeyName = ''
        await this.alert.confirm(
          'API Key Created',
          `Copy your new key now — it won't be shown again:\n\n${token}`,
        )
      } catch {
        this.alert.error('Failed to create key', 'Something went wrong. Please try again.')
      } finally {
        this.creating = false
      }
    },
    async handleRevoke(id: number) {
      const confirmed = await this.alert.deleteConfirm(
        'Revoke Key?',
        'Any application using this key will lose access immediately.',
      )
      if (confirmed) {
        this.keys = this.keys.filter((k) => k.id !== id)
        this.alert.success('Key revoked successfully.')
      }
    },
    copyKey(value: string) {
      navigator.clipboard.writeText(value)
    },
  },
}
</script>
