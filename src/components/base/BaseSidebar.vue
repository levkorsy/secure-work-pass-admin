<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useDisplay } from 'vuetify'

interface Props {
  modelValue: boolean
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const { t } = useI18n()
const { mobile } = useDisplay()

const menuItems = [
  { title: t('nav.dashboard'), icon: 'mdi-view-dashboard', to: '/' },
  { title: t('nav.users'), icon: 'mdi-account-multiple', to: '/users' },
  { title: t('nav.employees'), icon: 'mdi-badge-account', to: '/employees' },
  { title: t('nav.companies'), icon: 'mdi-office-building', to: '/companies' },
  { title: t('nav.offices'), icon: 'mdi-map-marker', to: '/offices' },
  { title: t('nav.reports'), icon: 'mdi-chart-box', to: '/reports' },
  { title: t('nav.settings'), icon: 'mdi-cog', to: '/settings' },
]
</script>

<template>
  <v-navigation-drawer
    :model-value="modelValue"
    :rail="!mobile && !modelValue"
    :permanent="!mobile"
    :temporary="mobile"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-list density="compact" nav>
      <v-list-item
        v-for="item in menuItems"
        :key="item.to"
        :to="item.to"
        :prepend-icon="item.icon"
        :title="item.title"
        :aria-label="item.title"
      />
    </v-list>
  </v-navigation-drawer>
</template>
