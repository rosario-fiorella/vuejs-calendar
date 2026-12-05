<template>
  <v-container class="py-6">
    <v-card elevation="2">
      <v-card-title class="text-h6">
        {{ $t('search.title') }}
      </v-card-title>

      <v-card-text>
        <v-form @submit.prevent="handleSearch">
          <v-row align="center">
            <v-col
              cols="12"
              md="4"
            >
              <v-text-field
                v-model="searchQuery"
                clearable
                density="comfortable"
                hide-details="auto"
                :label="$t('search.keyword')"
                :prepend-inner-icon="mdiMagnify"
                variant="outlined"
              />
            </v-col>

            <v-col
              cols="12"
              md="3"
            >
              <v-text-field
                v-model="dateStart"
                density="comfortable"
                hide-details="auto"
                :label="$t('search.dateStart')"
                type="date"
                variant="outlined"
              />
            </v-col>

            <v-col
              cols="12"
              md="3"
            >
              <v-text-field
                v-model="dateEnd"
                density="comfortable"
                hide-details="auto"
                :label="$t('search.dateEnd')"
                type="date"
                variant="outlined"
              />
            </v-col>

            <v-col
              cols="12"
              md="2"
            >
              <v-btn
                block
                color="primary"
                :prepend-icon="mdiMagnify"
                size="large"
                type="submit"
              >
                {{ $t('search.submit') }}
              </v-btn>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
  import { mdiMagnify } from '@mdi/js'
  import { ref } from 'vue'

  const searchQuery = ref('')
  const dateStart = ref('')
  const dateEnd = ref('')

  function handleSearch () {
    console.log({
      query: searchQuery.value,
      start: dateStart.value,
      end: dateEnd.value,
    })
  }
</script>
