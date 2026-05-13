import { defineStore } from 'pinia'
import api from '@/services/api'

interface User {
  id: number
  fullName: string | null
  email: string
  initials: string
  createdAt: string
  updatedAt: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') as string | null,
    user: null as User | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(email: string, password: string) {
      const { data } = await api.post('/auth/login', { email, password })
      this.token = data.token
      this.user = data.user
      localStorage.setItem('token', data.token)
    },

    async register(fullName: string, email: string, password: string) {
      const { data } = await api.post('/auth/signup', { fullName, email, password })
      this.token = data.token
      this.user = data.user
      localStorage.setItem('token', data.token)
    },

    async fetchUser() {
      const { data } = await api.get('/account/profile')
      this.user = data
    },

    async logout() {
      try {
        await api.post('/account/logout')
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('token')
      }
    },

    async updateProfile(fullName: string) {
      const { data } = await api.put('/account/profile', { fullName })
      this.user = data
    },

    async changePassword(currentPassword: string, newPassword: string) {
      await api.put('/account/password', { currentPassword, newPassword })
    },
  },
})
