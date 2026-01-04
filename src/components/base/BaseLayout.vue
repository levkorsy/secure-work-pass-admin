<script setup lang="ts">
import { ref } from 'vue'
import BaseHeader from './BaseHeader.vue'
import BaseSidebar from './BaseSidebar.vue'

const drawer = ref(true)

const toggleDrawer = () => {
  drawer.value = !drawer.value
}
</script>

<template>
  <v-app>
    <BaseHeader @toggle:drawer="toggleDrawer" />
    <BaseSidebar v-model="drawer" />
    <v-main>
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>
