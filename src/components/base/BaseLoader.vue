<script setup lang="ts">
interface Props {
  size?: string | number
  color?: string
  indeterminate?: boolean
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  size: 64,
  color: 'primary',
  indeterminate: true,
  ariaLabel: 'Loading',
})
</script>

<template>
  <div class="d-flex justify-center align-center pa-4" role="status" aria-live="polite" :aria-busy="indeterminate">
    <v-progress-circular :size="size" :color="color" :indeterminate="indeterminate" :aria-label="ariaLabel" />
  </div>
</template>
