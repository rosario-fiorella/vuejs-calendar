import { createI18n } from 'vue-i18n'

const appTitle = import.meta.env.VITE_APP_TITLE || 'Calendar'

const messages = {
  en: {
    app: {
      title: appTitle,
    },
    auth: {
      loginTitle: 'Sign in to {app}',
      loginSubtitle: 'Enter your credentials to continue',
      username: 'Username',
      password: 'Password',
      submit: 'Sign in',
      logout: 'Sign out',
      invalidCredentials: 'Invalid credentials. Please try again.',
    },
    validation: {
      required: 'Field is required',
    },
    search: {
      title: 'Availability search',
      keyword: 'Keyword',
      dateStart: 'Start date',
      dateEnd: 'End date',
      submit: 'Search',
    },
  },
}

export default createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages,
})
