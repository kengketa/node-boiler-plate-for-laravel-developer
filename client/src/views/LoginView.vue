<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card bg-base-100 shadow-xl w-full max-w-sm">
      <div class="card-body">
        <h1 class="card-title text-2xl justify-center mb-2">
          {{ isRegister ? 'Create Account' : 'Sign In' }}
        </h1>

        <div v-if="error" class="alert alert-error text-sm">{{ error }}</div>

        <form @submit.prevent="handleSubmit" class="flex flex-col gap-3">
          <div v-if="isRegister" class="form-control">
            <label class="label"><span class="label-text">Full Name</span></label>
            <input
              v-model="form.fullName"
              type="text"
              placeholder="Jane Doe"
              class="input input-bordered"
              required
            />
          </div>

          <div class="form-control">
            <label class="label"><span class="label-text">Email</span></label>
            <input
              v-model="form.email"
              type="email"
              placeholder="you@example.com"
              class="input input-bordered"
              required
            />
          </div>

          <div class="form-control">
            <label class="label"><span class="label-text">Password</span></label>
            <input
              v-model="form.password"
              type="password"
              placeholder="••••••••"
              class="input input-bordered"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary mt-2" :disabled="loading">
            <span v-if="loading" class="loading loading-spinner loading-sm"></span>
            {{ isRegister ? 'Create Account' : 'Sign In' }}
          </button>
        </form>

        <div class="divider text-xs">OR</div>

        <button class="btn btn-ghost btn-sm" @click="isRegister = !isRegister">
          {{ isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

export default {
  name: 'LoginView',
  setup() {
    const auth = useAuthStore()
    const router = useRouter()
    return { auth, router }
  },
  data() {
    return {
      isRegister: false,
      loading: false,
      error: '',
      form: {
        fullName: '',
        email: '',
        password: '',
      },
    }
  },
  methods: {
    async handleSubmit() {
      this.error = ''
      this.loading = true

      try {
        if (this.isRegister) {
          await this.auth.register(this.form.fullName, this.form.email, this.form.password)
        } else {
          await this.auth.login(this.form.email, this.form.password)
        }
        this.router.push('/')
      } catch (err: any) {
        this.error = err.response?.data?.errors?.[0]?.message ?? 'Something went wrong'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>
