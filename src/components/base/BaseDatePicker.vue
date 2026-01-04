<script setup lang="ts">
interface Props {
  modelValue?: string | Date
  label?: string
  disabled?: boolean
  required?: boolean
  rules?: Array<(v: any) => boolean | string>
  variant?: 'filled' | 'outlined' | 'plain' | 'underlined' | 'solo'
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'outlined',
})

defineEmits<{
  'update:modelValue': [value: string | Date]
}>()
</script>

<template>
  <v-text-field
    :model-value="modelValue"
    :label="label"
    :disabled="disabled"
    :required="required"
    :rules="rules"
    :variant="variant"
    :aria-label="ariaLabel || label"
    type="date"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>
