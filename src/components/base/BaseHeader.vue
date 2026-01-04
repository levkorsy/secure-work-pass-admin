<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useTheme } from 'vuetify'
import { useRouter } from 'vue-router'

const { locale } = useI18n()
const theme = useTheme()
const authStore = useAuthStore()
const router = useRouter()

const languages = [
  { value: 'ru', title: 'Русский', flag: '🇷🇺' },
  { value: 'en', title: 'English', flag: '🇬🇧' },
  { value: 'he', title: 'עברית', flag: '🇮🇱' },
  { value: 'ar', title: 'العربية', flag: '🇸🇦' },
]

const changeLanguage = (lang: string) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  const isRtl = lang === 'he' || lang === 'ar'
  theme.global.name.value = theme.global.current.value.dark ? 'dark' : 'light'
  document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr')
  window.location.reload()
}

const toggleTheme = () => {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}

defineEmits<{
  'toggle:drawer': []
}>()
</script>

<template>
  <v-app-bar elevation="1" color="primary">
    <v-app-bar-nav-icon @click="$emit('toggle:drawer')" aria-label="Toggle navigation" />
    <v-toolbar-title>Secure Work Pass</v-toolbar-title>
    <v-spacer />
    <v-menu>
      <template #activator="{ props }">
        <v-btn icon v-bind="props" aria-label="Change language">
          <v-icon>mdi-translate</v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item
          v-for="lang in languages"
          :key="lang.value"
          :active="locale === lang.value"
          @click="changeLanguage(lang.value)"
        >
          <template #prepend>
            <span class="me-2">{{ lang.flag }}</span>
          </template>
          <v-list-item-title>{{ lang.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <v-btn icon @click="toggleTheme" aria-label="Toggle theme">
      <v-icon>mdi-theme-light-dark</v-icon>
    </v-btn>
    <v-menu>
      <template #activator="{ props }">
        <v-btn icon v-bind="props" aria-label="User profile">
          <v-icon>mdi-account-circle</v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item>
          <v-list-item-title>{{ authStore.user?.email }}</v-list-item-title>
          <v-list-item-subtitle>{{ authStore.user?.role }}</v-list-item-subtitle>
        </v-list-item>
        <v-divider />
        <v-list-item @click="handleLogout">
          <template #prepend>
            <v-icon>mdi-logout</v-icon>
          </template>
          <v-list-item-title>Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>
