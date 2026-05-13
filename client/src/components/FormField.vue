<template>
  <div class="form-control">
    <label class="label">
      <span class="label-text font-medium">{{ label }}</span>
      <span v-if="hint" class="label-text-alt text-base-content/40">{{ hint }}</span>
    </label>
    <slot />
  </div>
</template>

<script lang="ts">
export default {
  name: 'FormField',
  props: {
    label: { type: String, required: true },
    hint: { type: String, default: '' },
  },
}
</script>
