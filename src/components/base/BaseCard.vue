<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
  loading?: boolean
  elevation?: number | string
  variant?: 'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  elevation: 2,
  variant: 'elevated',
})
</script>

<template>
  <v-card :elevation="elevation" :variant="variant" :loading="loading" :aria-label="ariaLabel || title">
    <v-card-title v-if="title">{{ title }}</v-card-title>
    <v-card-subtitle v-if="subtitle">{{ subtitle }}</v-card-subtitle>
    <v-card-text>
      <slot />
    </v-card-text>
    <v-card-actions v-if="$slots.actions">
      <slot name="actions" />
    </v-card-actions>
  </v-card>
</template>
