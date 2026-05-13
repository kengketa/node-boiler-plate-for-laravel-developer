<template>
  <PageMain max-width="max-w-2xl">

    <!-- Avatar header -->
    <AppCard>
      <div class="flex flex-col sm:flex-row sm:items-center gap-4">
        <div class="avatar placeholder">
          <div class="bg-primary text-primary-content rounded-2xl w-16 sm:w-20 text-2xl font-bold flex justify-center items-center">
            <span>{{ auth.user?.initials }}</span>
          </div>
        </div>
        <div>
          <h2 class="text-xl font-bold text-base-content">{{ auth.user?.fullName || 'User' }}</h2>
          <p class="text-sm text-base-content/50">{{ auth.user?.email }}</p>
          <div class="mt-2">
            <span class="badge badge-primary badge-sm">Active</span>
          </div>
        </div>
      </div>
    </AppCard>

    <!-- Personal information -->
    <AppCard title="Personal Information">
      <form @submit.prevent="saveProfile" class="space-y-4">
        <FormField label="Full Name">
          <input v-model="profileForm.fullName" type="text" placeholder="Jane Doe" class="input input-bordered" />
        </FormField>
        <FormField label="Email Address" hint="Read only">
          <input :value="auth.user?.email" type="email" class="input input-bordered bg-base-200 cursor-not-allowed" disabled />
        </FormField>
        <div class="pt-2">
          <button type="submit" class="btn btn-primary btn-sm" :disabled="profileLoading">
            <span v-if="profileLoading" class="loading loading-spinner loading-xs"></span>
            Save Changes
          </button>
        </div>
      </form>
    </AppCard>

    <!-- Change password -->
    <AppCard title="Change Password">
      <form @submit.prevent="savePassword" class="space-y-4">
        <FormField label="Current Password">
          <input v-model="passwordForm.current" type="password" placeholder="••••••••" class="input input-bordered" required />
        </FormField>
        <FormField label="New Password">
          <input v-model="passwordForm.next" type="password" placeholder="••••••••" class="input input-bordered" required />
        </FormField>
        <FormField label="Confirm New Password">
          <input v-model="passwordForm.confirm" type="password" placeholder="••••••••" class="input input-bordered" required />
        </FormField>
        <div class="pt-2">
          <button type="submit" class="btn btn-primary btn-sm" :disabled="passwordLoading">
            <span v-if="passwordLoading" class="loading loading-spinner loading-xs"></span>
            Update Password
          </button>
        </div>
      </form>
    </AppCard>

  </PageMain>
</template>

<script lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useAlert } from '@/composables/useAlert'
import PageMain from '@/components/PageMain.vue'
import AppCard from '@/components/AppCard.vue'
import FormField from '@/components/FormField.vue'

export default {
  name: 'ProfileView',
  components: { PageMain, AppCard, FormField },
  setup() {
    const auth = useAuthStore()
    const alert = useAlert()
    if (!auth.user && auth.isAuthenticated) {
      auth.fetchUser()
    }
    return { auth, alert }
  },
  data() {
    return {
      profileForm: { fullName: '' },
      profileLoading: false,
      passwordForm: { current: '', next: '', confirm: '' },
      passwordLoading: false,
    }
  },
  watch: {
    'auth.user': {
      immediate: true,
      handler(user) {
        if (user) this.profileForm.fullName = user.fullName ?? ''
      },
    },
  },
  methods: {
    async saveProfile() {
      this.profileLoading = true
      try {
        await this.auth.updateProfile(this.profileForm.fullName)
        this.alert.success('Profile updated successfully.')
      } catch (err: any) {
        this.alert.error('Update failed', err.response?.data?.errors?.[0]?.message ?? 'Failed to update profile')
      } finally {
        this.profileLoading = false
      }
    },
    async savePassword() {
      if (this.passwordForm.next !== this.passwordForm.confirm) {
        this.alert.error('Passwords do not match', 'New password and confirmation must be identical.')
        return
      }
      this.passwordLoading = true
      try {
        await this.auth.changePassword(this.passwordForm.current, this.passwordForm.next)
        this.alert.success('Password updated successfully.')
        this.passwordForm = { current: '', next: '', confirm: '' }
      } catch (err: any) {
        this.alert.error('Update failed', err.response?.data?.errors?.[0]?.message ?? 'Failed to update password')
      } finally {
        this.passwordLoading = false
      }
    },
  },
}
</script>
