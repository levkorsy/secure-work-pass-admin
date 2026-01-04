<script setup lang="ts">
interface Props {
  items: Array<any>
  headers: Array<{ key: string; title: string; sortable?: boolean }>
  loading?: boolean
  itemsPerPage?: number
  search?: string
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  itemsPerPage: 10,
  ariaLabel: 'Data table',
})

defineEmits<{
  'click:row': [item: any]
}>()
</script>

<template>
  <v-data-table
    :items="items"
    :headers="headers"
    :loading="loading"
    :items-per-page="itemsPerPage"
    :search="search"
    :aria-label="ariaLabel"
    @click:row="(_, { item }) => $emit('click:row', item)"
  >
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </v-data-table>
</template>
