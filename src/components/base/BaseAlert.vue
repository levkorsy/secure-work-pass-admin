<script setup lang="ts">
interface Props {
  type?: 'success' | 'info' | 'warning' | 'error'
  title?: string
  text?: string
  closable?: boolean
  variant?: 'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'
  prominent?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'info',
  variant: 'tonal',
  closable: false,
  prominent: false,
})

defineEmits<{
  close: []
}>()
</script>

<template>
  <v-alert
    :type="type"
    :title="title"
    :text="text"
    :closable="closable"
    :variant="variant"
    :prominent="prominent"
    role="alert"
    aria-live="polite"
    @click:close="$emit('close')"
  >
    <slot />
  </v-alert>
</template>
