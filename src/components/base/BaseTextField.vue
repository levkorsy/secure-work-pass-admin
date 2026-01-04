<script setup lang="ts">
interface Props {
  modelValue?: string | number
  label?: string
  type?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  rules?: Array<(v: string) => boolean | string>
  hint?: string
  persistentHint?: boolean
  clearable?: boolean
  density?: 'default' | 'comfortable' | 'compact'
  variant?: 'filled' | 'outlined' | 'plain' | 'underlined' | 'solo'
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  density: 'default',
  variant: 'outlined',
})

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <v-text-field
    :model-value="modelValue"
    :label="label"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :rules="rules"
    :hint="hint"
    :persistent-hint="persistentHint"
    :clearable="clearable"
    :density="density"
    :variant="variant"
    :aria-label="ariaLabel || label"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>
