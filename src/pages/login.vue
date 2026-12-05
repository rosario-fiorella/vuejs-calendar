<template>
  <v-container class="fill-height">
    <v-row
      align="center"
      justify="center"
    >
      <v-col
        cols="12"
        lg="4"
        md="6"
        sm="8"
      >
        <v-card
          class="pa-4"
          elevation="4"
        >
          <v-card-title class="text-h5 text-center pb-2">
            {{ $t('auth.loginTitle', { app: $t('app.title') }) }}
          </v-card-title>

          <v-card-subtitle class="text-center pb-4">
            {{ $t('auth.loginSubtitle') }}
          </v-card-subtitle>

          <v-card-text>
            <v-alert
              v-if="errorMessage"
              class="mb-4"
              closable
              density="compact"
              type="error"
              variant="tonal"
              @click:close="errorMessage = ''"
            >
              {{ errorMessage }}
            </v-alert>

            <v-form
              ref="formRef"
              v-model="isFormValid"
              @submit.prevent="handleSubmit"
            >
              <v-text-field
                v-model="username"
                autocomplete="username"
                class="mb-2"
                :disabled="loading"
                :label="$t('auth.username')"
                :prepend-inner-icon="mdiAccount"
                required
                :rules="[rules.required]"
                variant="outlined"
              />

              <v-text-field
                v-model="password"
                :append-inner-icon="showPassword ? mdiEyeOff : mdiEye"
                autocomplete="current-password"
                class="mb-4"
                :disabled="loading"
                :label="$t('auth.password')"
                :prepend-inner-icon="mdiLock"
                required
                :rules="[rules.required]"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                @click:append-inner="showPassword = !showPassword"
              />

              <v-btn
                block
                color="primary"
                :disabled="!isFormValid"
                :loading="loading"
                size="large"
                type="submit"
              >
                {{ $t('auth.submit') }}
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { mdiAccount, mdiEye, mdiEyeOff, mdiLock } from '@mdi/js'
  import { ref } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useRoute, useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'

  const { t } = useI18n()
  const router = useRouter()
  const route = useRoute()
  const authStore = useAuthStore()

  const formRef = ref(null)
  const isFormValid = ref(false)
  const username = ref('')
  const password = ref('')
  const showPassword = ref(false)
  const loading = ref(false)
  const errorMessage = ref('')

  const rules = {
    required: value => Boolean(value && value.trim()) || t('validation.required'),
  }

  async function handleSubmit () {
    const { valid } = await formRef.value.validate()
    if (!valid) {
      return
    }

    loading.value = true
    errorMessage.value = ''

    try {
      await authStore.login({
        username: username.value.trim(),
        password: password.value,
      })

      const redirectPath = typeof route.query.redirect === 'string'
        ? route.query.redirect
        : '/'

      router.push(redirectPath)
    } catch (error) {
      errorMessage.value = error.message || t('auth.invalidCredentials')
    } finally {
      loading.value = false
    }
  }
</script>
