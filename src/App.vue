<template>
  <v-app>
    <v-app-bar
      v-if="authStore.isAuthenticated"
      color="primary"
      density="comfortable"
    >
      <v-app-bar-title>{{ $t('app.title') }}</v-app-bar-title>

      <v-spacer />

      <span
        v-if="authStore.userDisplayName"
        class="text-body-2 mr-4"
      >
        {{ authStore.userDisplayName }}
      </span>

      <v-btn
        :prepend-icon="mdiLogout"
        variant="text"
        @click="handleLogout"
      >
        {{ $t('auth.logout') }}
      </v-btn>
    </v-app-bar>

    <v-main class="position-relative">
      <v-img
        class="position-fixed top-0 left-0 w-100 h-100"
        cover
        gradient="to bottom, rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.35)"
        src="/bg.jpg"
      />

      <div class="position-relative fill-height">
        <router-view />
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
  import { mdiLogout } from '@mdi/js'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'

  const router = useRouter()
  const authStore = useAuthStore()

  function handleLogout () {
    authStore.logout()
    router.push({ name: 'login' })
  }
</script>
