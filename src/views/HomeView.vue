<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>{{ t('nav.dashboard') }}</h1>
        <p>Vuetify + i18n + RTL configured successfully</p>
      </v-col>
    </v-row>
  </v-container>
</template>
