<template>
  <nav class="navbar-modern">
    <div class="navbar-container">
      <!-- Logo Section -->
      <div class="navbar-brand">
        <router-link to="/dashboard" class="brand-link">
          <div class="brand-icon">
            <el-icon><OfficeBuilding /></el-icon>
          </div>
          <span class="brand-text">{{ $t('app.title') }}</span>
        </router-link>
      </div>

      <!-- Navigation Menu -->
      <div class="navbar-menu">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="nav-link"
          active-class="nav-link-active"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ $t(item.label) }}</span>
        </router-link>
      </div>

      <!-- Right Section -->
      <div class="navbar-actions">
        <!-- Language Switcher -->
        <el-dropdown @command="handleLanguageChange" class="language-switcher">
          <div class="language-trigger">
            <span class="flag">{{ currentLanguageInfo.flag }}</span>
            <span class="language-code">{{ currentLanguageInfo.code.toUpperCase() }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item 
                v-for="lang in availableLanguages"
                :key="lang.code"
                :command="lang.code"
                :class="{ 'active': currentLanguage === lang.code }"
              >
                <span class="flag">{{ lang.flag }}</span>
                <span>{{ lang.name }}</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- Theme Toggle -->
        <button @click="toggleDarkMode" class="theme-toggle">
          <el-icon v-if="isDarkMode"><Sunny /></el-icon>
          <el-icon v-else><Moon /></el-icon>
        </button>

        <!-- Notifications -->
        <el-badge :value="notifications.length" class="notification-badge">
          <el-button @click="showNotifications = true" class="notification-btn">
            <el-icon><Bell /></el-icon>
          </el-button>
        </el-badge>

        <!-- User Menu -->
        <el-dropdown @command="handleUserAction" class="user-menu">
          <div class="user-trigger">
            <el-avatar :src="user?.avatar" :size="32">
              {{ user?.name?.charAt(0) }}
            </el-avatar>
            <span class="user-name">{{ user?.name }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                {{ $t('nav.profile') }}
              </el-dropdown-item>
              <el-dropdown-item command="settings">
                <el-icon><Setting /></el-icon>
                {{ $t('nav.settings') }}
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                {{ $t('nav.logout') }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- Notifications Panel -->
    <el-drawer
      v-model="showNotifications"
      :title="$t('nav.notifications')"
      direction="rtl"
      size="400px"
    >
      <div class="notifications-panel">
        <div v-if="notifications.length === 0" class="no-notifications">
          <el-icon><Bell /></el-icon>
          <p>{{ $t('nav.noNotifications') }}</p>
        </div>
        <div v-else class="notifications-list">
          <div 
            v-for="notification in notifications" 
            :key="notification.id"
            class="notification-item"
            :class="{ 'unread': !notification.read }"
          >
            <div class="notification-icon">
              <el-icon><component :is="notification.icon" /></el-icon>
            </div>
            <div class="notification-content">
              <p class="notification-title">{{ notification.title }}</p>
              <p class="notification-message">{{ notification.message }}</p>
              <span class="notification-time">{{ formatTime(notification.time) }}</span>
            </div>
          </div>
        </div>
      </div>
    </el-drawer>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useSettingsStore } from '../../stores/settings'
import { useI18n } from '../../composables/useI18n'
import { ElMessage } from 'element-plus'

export default {
  name: 'NavBar',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const settingsStore = useSettingsStore()
    const { t, currentLanguage } = useI18n()
    
    // User data
    const user = computed(() => authStore.user)
    
    // Language and theme
    const currentLanguageInfo = computed(() => settingsStore.currentLanguageInfo)
    const availableLanguages = computed(() => settingsStore.availableLanguages)
    const isDarkMode = computed(() => settingsStore.isDarkMode)
    
    // Notifications
    const showNotifications = ref(false)
    const notifications = ref([
      {
        id: 1,
        title: 'New Employee Added',
        message: 'A new employee has been added to the system',
        icon: 'User',
        time: '5 minutes ago',
        read: false
      },
      {
        id: 2,
        title: 'Company Updated',
        message: 'Company information has been updated successfully',
        icon: 'OfficeBuilding',
        time: '1 hour ago',
        read: true
      }
    ])
    
    // Dynamic menu items
    const menuItems = computed(() => {
      const baseItems = [
        { path: '/dashboard', label: 'nav.dashboard', icon: 'DataBoard' }
      ]
      
      // Add items based on user role
      if (authStore.userRole === 'admin') {
        baseItems.push(
          { path: '/companies', label: 'nav.companies', icon: 'OfficeBuilding' },
          { path: '/employees', label: 'nav.employees', icon: 'User' }
        )
      } else if (authStore.userRole === 'manager') {
        baseItems.push(
          { path: '/employees', label: 'nav.employees', icon: 'User' }
        )
      }
      
      return baseItems
    })
    
    // Actions
    const handleLanguageChange = (languageCode) => {
      settingsStore.setLanguage(languageCode)
      ElMessage.success(`Language changed to ${languageCode === 'en' ? 'English' : 'العربية'}`)
    }
    
    const toggleDarkMode = () => {
      settingsStore.toggleDarkMode()
    }
    
    const handleUserAction = (command) => {
      switch (command) {
        case 'profile':
          router.push('/profile')
          break
        case 'settings':
          ElMessage.info('Settings page will be added soon')
          break
        case 'logout':
          authStore.logout()
          router.push('/login')
          ElMessage.success('Logged out successfully')
          break
      }
    }
    
    const formatTime = (time) => {
      return time
    }
    
    return {
      // Data
      user,
      notifications,
      showNotifications,
      menuItems,
      
      // Language & Theme
      currentLanguage,
      currentLanguageInfo,
      availableLanguages,
      isDarkMode,
      
      // Actions
      handleLanguageChange,
      toggleDarkMode,
      handleUserAction,
      formatTime,
      
      // i18n
      $t: t
    }
  }
}
</script>

<style scoped>
.navbar-modern {
  background: var(--bg-primary);
  box-shadow: var(--shadow-md);
  height: 80px;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--border-color);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 2rem;
}

/* Brand Section */
.navbar-brand .brand-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.navbar-brand .brand-link:hover {
  transform: translateY(-2px);
}

.brand-icon {
  background: var(--gradient-primary);
  color: white;
  width: 40px;
  height: 40px;
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.brand-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

/* Navigation Menu */
.navbar-menu {
  display: flex;
  gap: 1rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: var(--text-secondary);
  border-radius: var(--border-radius);
  transition: all var(--transition-fast);
  font-weight: 500;
}

.nav-link:hover {
  background: var(--bg-secondary);
  color: var(--primary-color);
  transform: translateY(-2px);
}

.nav-link-active {
  background: var(--gradient-primary);
  color: white;
  box-shadow: var(--shadow-md);
}

/* Right Section */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Language Switcher */
.language-switcher {
  cursor: pointer;
}

.language-trigger {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--border-radius);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.language-trigger:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary-color);
}

.flag {
  font-size: 1.25rem;
}

.language-code {
  font-weight: 600;
  color: var(--text-primary);
}

/* Theme Toggle */
.theme-toggle {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  color: var(--text-primary);
}

.theme-toggle:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary-color);
  transform: scale(1.1);
}

/* Notifications */
.notification-badge {
  margin-right: 0;
}

.notification-btn {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.notification-btn:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary-color);
}

/* User Menu */
.user-menu {
  cursor: pointer;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--border-radius);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.user-trigger:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary-color);
}

.user-name {
  font-weight: 600;
  color: var(--text-primary);
}

/* Notifications Panel */
.notifications-panel {
  padding: 1rem;
}

.no-notifications {
  text-align: center;
  padding: 2rem;
  color: var(--text-muted);
}

.no-notifications .el-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.notification-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-radius: var(--border-radius);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.notification-item:hover {
  background: var(--bg-tertiary);
  transform: translateX(-4px);
}

.notification-item.unread {
  border-left: 4px solid var(--primary-color);
  background: var(--bg-primary);
}

.notification-icon {
  font-size: 1.5rem;
  color: var(--primary-color);
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
}

.notification-title {
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: var(--text-primary);
}

.notification-message {
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.notification-time {
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* Responsive Design */
@media (max-width: 768px) {
  .navbar-container {
    padding: 0 1rem;
  }
  
  .brand-text {
    display: none;
  }
  
  .user-name {
    display: none;
  }
  
  .navbar-menu {
    gap: 0.5rem;
  }
  
  .nav-link span {
    display: none;
  }
  
  .language-code {
    display: none;
  }
}
</style>
