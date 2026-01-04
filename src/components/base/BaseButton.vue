<script setup lang="ts">
interface Props {
  label?: string
  loading?: boolean
  disabled?: boolean
  color?: string
  variant?: 'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'
  size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
  block?: boolean
  icon?: string
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'elevated',
  size: 'default',
  block: false,
})

</script>

<template>
  <v-btn
    :color="color"
    :variant="variant"
    :size="size"
    :block="block"
    :loading="loading"
    :disabled="disabled"
    :prepend-icon="icon"
    :aria-label="ariaLabel || label"
  >
    {{ label }}
    <slot />
  </v-btn>
</template>
