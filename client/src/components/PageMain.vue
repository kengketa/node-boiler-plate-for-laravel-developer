<template>
  <main class="flex-1 overflow-y-auto p-4 sm:p-8">
    <div class="mx-auto space-y-6" :class="maxWidth">
      <slot />
    </div>
  </main>
</template>

<script lang="ts">
export default {
  name: 'PageMain',
  props: {
    maxWidth: { type: String, default: 'max-w-4xl' },
  },
}
</script>
