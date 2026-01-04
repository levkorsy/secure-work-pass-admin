<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import BaseTextField from '@/components/base/BaseTextField.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseAlert from '@/components/base/BaseAlert.vue'

const router = useRouter()
const { t } = useI18n()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const emailRules = [
  (v: string) => !!v || t('auth.required'),
  (v: string) => /.+@.+\..+/.test(v) || t('auth.invalidEmail'),
]

const passwordRules = [(v: string) => !!v || t('auth.required')]

const handleLogin = async () => {
  const success = await authStore.login({
    email: email.value,
    password: password.value,
  })

  if (success) {
    router.push('/')
  }
}
</script>

<template>
  <v-app>
    <v-main>
      <v-container fluid class="fill-height">
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" lg="4">
            <v-card elevation="8">
              <v-card-title class="text-h5 text-center pa-6">
                {{ t('auth.loginTitle') }}
              </v-card-title>
              <v-card-text>
                <BaseAlert
                  v-if="authStore.error"
                  type="error"
                  :text="authStore.error"
                  closable
                  class="mb-4"
                  @close="authStore.error = null"
                />
                <v-form @submit.prevent="handleLogin">
                  <BaseTextField
                    v-model="email"
                    :label="t('auth.email')"
                    type="email"
                    :rules="emailRules"
                    prepend-inner-icon="mdi-email"
                    class="mb-4"
                  />
                  <BaseTextField
                    v-model="password"
                    :label="t('auth.password')"
                    :type="showPassword ? 'text' : 'password'"
                    :rules="passwordRules"
                    prepend-inner-icon="mdi-lock"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showPassword = !showPassword"
                    class="mb-6"
                  />
                  <BaseButton
                    :label="t('auth.loginButton')"
                    color="primary"
                    block
                    size="large"
                    type="submit"
                    :loading="authStore.loading"
                  />
                </v-form>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
