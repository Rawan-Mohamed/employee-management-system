<template>
  <div id="app" :class="{ 'dark-mode': isDarkMode }">
    <nav-bar v-if="isAuthenticated" />
    
    <main class="main-content">
      <div class="page-container">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from './stores/auth'
import { useSettingsStore } from './stores/settings'
import NavBar from './components/layout/NavBar.vue'

export default {
  name: 'App',
  components: {
    NavBar
  },
  setup() {
    const authStore = useAuthStore()
    const settingsStore = useSettingsStore()
    
  
    const isAuthenticated = computed(() => authStore.isAuthenticated)
    const isDarkMode = computed(() => settingsStore.isDarkMode)
    
    return {
      isAuthenticated,
      isDarkMode
    }
  }
}
</script>

<style>
/* CSS Variables for Light/Dark Theme */
:root {
  /* Light Theme Colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --text-muted: #94a3b8;
  --border-color: #e2e8f0;
  --primary-color: #6366f1;
  --primary-light: #818cf8;
  --primary-dark: #4f46e5;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  --info-color: #3b82f6;
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  --gradient-success: linear-gradient(135deg, #10b981 0%, #059669 100%);
  --gradient-secondary: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  --gradient-info: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  
  /* Border Radius */
  --border-radius: 12px;
  
  /* Transitions */
  --transition-fast: 0.15s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
  
  /* Spacing */
  --page-padding: 2rem;
  --section-margin: 1.5rem;
  --card-padding: 1.5rem;
}

/* Dark Theme */
.dark-mode {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  --border-color: #475569;
  --primary-color: #818cf8;
  --primary-light: #a5b4fc;
  --primary-dark: #6366f1;
  --success-color: #34d399;
  --warning-color: #fbbf24;
  --danger-color: #f87171;
  --info-color: #60a5fa;
}

/* App-specific styles */
#app {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: all var(--transition-normal);
}

.main-content {
  flex: 1;
  width: 100%;
}

/* Modern Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-tertiary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: var(--primary-color);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary-dark);
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-container {
    padding: 15px !important;
  }
}

.login-container .login-form .el-input__wrapper {
  background: white !important;
  border: 2px solid #e2e8f0 !important;
}

.login-container .login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
}

.login-container .login-form .el-input__inner::placeholder {
  color: #999 !important;
}

.login-container .login-form .el-input__prefix {
  color: #666 !important;
}

.login-container .login-form .el-input__suffix {
  color: #666 !important;
}

.login-form .el-input__wrapper {
  background: white !important;
  border: 2px solid #e2e8f0 !important;
}

.login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
}

.login-form .el-input__inner::placeholder {
  color: #999 !important;
}

.login-form .el-input__prefix {
  color: #666 !important;
}

.login-form .el-input__suffix {
  color: #666 !important;
}

.login-container .login-form .el-input__wrapper {
  background: white !important;
  border: 2px solid #e2e8f0 !important;
}

.login-container .login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
}

.login-container .login-form .el-input__inner::placeholder {
  color: #999 !important;
}

.login-container .login-form .el-input__prefix {
  color: #666 !important;
}

.login-container .login-form .el-input__suffix {
  color: #666 !important;
}

.login-form .el-input__wrapper {
  background: white !important;
  border: 2px solid #e2e8f0 !important;
}

.login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
}

.login-form .el-input__inner::placeholder {
  color: #999 !important;
}

.login-form .el-input__prefix {
  color: #666 !important;
}

.login-form .el-input__suffix {
  color: #666 !important;
}

.el-dialog {
  background: var(--bg-primary) !important;
  border-radius: 20px !important;
  box-shadow: var(--shadow-xl) !important;
}

.el-dialog__header {
  background: var(--bg-secondary) !important;
  border-bottom: 1px solid var(--border-color) !important;
  border-radius: 20px 20px 0 0 !important;
}

.el-dialog__title {
  color: var(--text-primary) !important;
  font-weight: 600 !important;
}

.el-dialog__body {
  background: var(--bg-primary) !important;
  color: var(--text-primary) !important;
}

.el-dialog__footer {
  background: var(--bg-secondary) !important;
  border-top: 1px solid var(--border-color) !important;
  border-radius: 0 0 20px 20px !important;
}

.el-dialog .el-input__wrapper {
  background: var(--bg-primary) !important;
  border: 2px solid var(--border-color) !important;
  border-radius: 12px !important;
  box-shadow: var(--shadow-sm) !important;
}

.el-dialog .el-input__inner {
  background: transparent !important;
  color: var(--text-primary) !important;
}

.el-dialog .el-input__inner::placeholder {
  color: var(--text-muted) !important;
}

.el-dialog .el-form-item__label {
  color: var(--text-primary) !important;
  font-weight: 600 !important;
}

.el-dialog .el-button--default {
  background: transparent !important;
  border: 2px solid var(--border-color) !important;
  color: var(--text-primary) !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  padding: 12px 24px !important;
  transition: all 0.3s ease !important;
}

.el-dialog .el-button--default:hover {
  background: var(--bg-secondary) !important;
  border-color: var(--primary-color) !important;
  transform: translateY(-2px) !important;
  box-shadow: var(--shadow-md) !important;
}

.el-dialog .el-button--primary {
  background: linear-gradient(135deg, #6366f1, #4f46e5) !important;
  border: none !important;
  color: white !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  padding: 12px 24px !important;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3) !important;
  transition: all 0.3s ease !important;
}

.el-dialog .el-button--primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4) !important;
}

/* Dialog styles */
.el-dialog .el-form-item {
  background: transparent !important;
}

.el-dialog .el-form {
  background: transparent !important;
}

.el-dialog input {
  background: var(--bg-primary) !important;
  color: var(--text-primary) !important;
}

.el-dialog input::placeholder {
  color: #999 !important;
}

.el-dialog label {
  color: #333 !important;
}

.el-dialog button {
  border-radius: 12px !important;
}

.el-dialog .el-button {
  border-radius: 12px !important;
  font-weight: 600 !important;
  padding: 12px 24px !important;
  transition: all 0.3s ease !important;
}

.el-dialog .el-button--default {
  background: #f1f5f9 !important;
  border: 2px solid #cbd5e1 !important;
  color: #475569 !important;
}

.el-dialog .el-button--default:hover {
  background: var(--bg-secondary) !important;
  border-color: var(--primary-color) !important;
  transform: translateY(-2px) !important;
  box-shadow: var(--shadow-md) !important;
}

.el-dialog .el-button--primary {
  background: var(--gradient-primary) !important;
  border: none !important;
  color: var(--bg-primary) !important;
  box-shadow: var(--shadow-md) !important;
}

.el-dialog .el-button--primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: var(--shadow-lg) !important;
}

.lang-button {
  background: rgba(255, 255, 255, 0.95) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  border-radius: 25px !important;
  padding: 0.75rem 1.5rem !important;
  color: #333 !important;
  font-weight: 600 !important;
  backdrop-filter: blur(10px) !important;
  transition: all 0.3s ease !important;
}

.lang-button:hover {
  background: rgba(255, 255, 255, 1) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
}
</style>
