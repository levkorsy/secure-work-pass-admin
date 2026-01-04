<script setup lang="ts">
interface Props {
  modelValue?: any
  items: Array<any>
  label?: string
  itemTitle?: string
  itemValue?: string
  disabled?: boolean
  required?: boolean
  rules?: Array<(v: any) => boolean | string>
  clearable?: boolean
  multiple?: boolean
  chips?: boolean
  density?: 'default' | 'comfortable' | 'compact'
  variant?: 'filled' | 'outlined' | 'plain' | 'underlined' | 'solo'
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  itemTitle: 'title',
  itemValue: 'value',
  density: 'default',
  variant: 'outlined',
})

defineEmits<{
  'update:modelValue': [value: any]
}>()
</script>

<template>
  <v-select
    :model-value="modelValue"
    :items="items"
    :label="label"
    :item-title="itemTitle"
    :item-value="itemValue"
    :disabled="disabled"
    :required="required"
    :rules="rules"
    :clearable="clearable"
    :multiple="multiple"
    :chips="chips"
    :density="density"
    :variant="variant"
    :aria-label="ariaLabel || label"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>
