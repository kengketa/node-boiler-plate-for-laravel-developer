<template>
  <div class="card bg-base-100 shadow-sm border" :class="danger ? 'border-error/30' : 'border-base-200'">
    <div class="card-body p-5 sm:p-6">
      <template v-if="title">
        <h3 class="font-semibold mb-1" :class="danger ? 'text-error' : 'text-base-content'">{{ title }}</h3>
        <p v-if="desc" class="text-xs text-base-content/50 mb-4">{{ desc }}</p>
      </template>
      <slot />
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'AppCard',
  props: {
    title: { type: String, default: '' },
    desc: { type: String, default: '' },
    danger: { type: Boolean, default: false },
  },
}
</script>
