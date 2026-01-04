<script setup lang="ts">
interface Props {
  modelValue: boolean
  title?: string
  maxWidth?: string | number
  persistent?: boolean
  scrollable?: boolean
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  maxWidth: 600,
  persistent: false,
  scrollable: true,
})

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    :max-width="maxWidth"
    :persistent="persistent"
    :scrollable="scrollable"
    :aria-label="ariaLabel || title"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card>
      <v-card-title v-if="title">{{ title }}</v-card-title>
      <v-card-text>
        <slot />
      </v-card-text>
      <v-card-actions v-if="$slots.actions">
        <v-spacer />
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
