import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  // Language settings
  const currentLanguage = ref('en')
  localStorage.setItem('language', 'en')
  const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '' }
  ]

  // Theme settings
  const isDarkMode = ref(localStorage.getItem('darkMode') === 'true')
  const primaryColor = ref(localStorage.getItem('primaryColor') || '#409eff')

  // Computed
  const currentLanguageInfo = computed(() => 
    availableLanguages.find(lang => lang.code === currentLanguage.value)
  )

  // Actions
  const setLanguage = (languageCode) => {
    currentLanguage.value = languageCode
    localStorage.setItem('language', languageCode)
    document.documentElement.lang = languageCode
    document.documentElement.dir = languageCode === 'ar' ? 'rtl' : 'ltr'
  }

  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('darkMode', isDarkMode.value.toString())
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
  }

  const setPrimaryColor = (color) => {
    primaryColor.value = color
    localStorage.setItem('primaryColor', color)
    document.documentElement.style.setProperty('--primary-color', color)
  }

  // Initialize
  const initializeSettings = () => {
    // Force English language
    setLanguage('en')
    // Apply dark mode if enabled
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
    setPrimaryColor(primaryColor.value)
  }

  // Initialize on store creation
  initializeSettings()

  return {
    currentLanguage,
    availableLanguages,
    currentLanguageInfo,
    isDarkMode,
    primaryColor,
    setLanguage,
    toggleDarkMode,
    setPrimaryColor,
    initializeSettings
  }
})

