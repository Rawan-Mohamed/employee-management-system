<template>
  <div class="login-container">
    <div class="language-switcher">
      <el-dropdown @command="changeLanguage" trigger="click">
        <el-button type="text" class="lang-button">
          <el-icon><Setting /></el-icon>
          {{ currentLanguage === 'en' ? 'EN' : 'AR' }}
          <el-icon><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="en">
              <span class="lang-option">
                <span class="flag">🇺🇸</span>
                English
              </span>
            </el-dropdown-item>
            <el-dropdown-item command="ar">
              <span class="lang-option">
                <span class="flag">🇸🇦</span>
                العربية
              </span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <div class="login-card">
      <div class="login-header">
        <h1>{{ t('app.title') }}</h1>
        <p>{{ t('auth.loginToContinue') }}</p>
      </div>
      
      <el-form 
        ref="loginForm" 
        :model="loginData" 
        :rules="rules"
        class="login-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="email">
          <el-input
            v-model="loginData.email"
            type="email"
            :placeholder="t('auth.email')"
            size="large"
            prefix-icon="Message"
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginData.password"
            type="password"
            :placeholder="t('auth.password')"
            size="large"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="authStore.isLoading"
            class="login-button"
            @click="handleLogin"
          >
            {{ t('auth.loginButton') }}
          </el-button>
        </el-form-item>
        
        <div class="forgot-password">
          <el-link type="primary" @click="showForgotPassword = true">
            {{ t('auth.forgotPassword') }}
          </el-link>
        </div>
      </el-form>
      
      <div class="demo-credentials">
        <h4>{{ t('auth.demoCredentials') }}:</h4>
        <p>{{ t('auth.email') }}: admin@example.com</p>
        <p>{{ t('auth.password') }}: 123456</p>
      </div>
    </div>
    
    <el-dialog
      v-model="showForgotPassword"
      :title="t('auth.forgotPassword')"
      width="400px"
    >
      <el-form>
        <el-form-item :label="t('auth.email')">
          <el-input
            v-model="forgotEmail"
            type="email"
            :placeholder="t('auth.enterEmail')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showForgotPassword = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleForgotPassword">
          {{ t('auth.sendResetLink') }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from '@/composables/useI18n'
import { useSettingsStore } from '@/stores/settings'
import { ElMessage } from 'element-plus'
import { Setting, ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()
const authStore = useAuthStore()
const settingsStore = useSettingsStore()
const { t } = useI18n()

const loginForm = ref(null)
const showForgotPassword = ref(false)
const forgotEmail = ref('')

const loginData = reactive({
  email: 'admin@example.com',
  password: '123456'
})

const currentLanguage = computed(() => settingsStore.currentLanguage)

const rules = computed(() => ({
  email: [
    { required: true, message: t('auth.emailRequired'), trigger: 'blur' },
    { type: 'email', message: t('auth.emailFormat'), trigger: 'blur' }
  ],
  password: [
    { required: true, message: t('auth.passwordRequired'), trigger: 'blur' },
    { min: 6, message: t('auth.passwordMinLength'), trigger: 'blur' }
  ]
}))

const changeLanguage = (lang) => {
  settingsStore.setLanguage(lang)
}

const handleLogin = async () => {
  try {
    await loginForm.value?.validate()
    
    const success = await authStore.login(loginData.email, loginData.password)
    
    if (success) {
      ElMessage.success(t('auth.loginSuccess'))
      router.push('/dashboard')
    } else {
      ElMessage.error(t('auth.loginError'))
    }
  } catch (error) {
    console.error('Login error:', error)
  }
}

const handleForgotPassword = () => {
  ElMessage.success(t('auth.resetLinkSent'))
  showForgotPassword.value = false
  forgotEmail.value = ''
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
  position: relative;
  overflow: hidden;
}

.language-switcher {
  position: absolute;
  top: 2rem;
  right: 2rem;
  z-index: 10;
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

.lang-button .el-icon {
  margin: 0 0.5rem;
}

.lang-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.flag {
  font-size: 1.2rem;
}

.login-card {
  background: white;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  text-align: center;
  position: relative;
  z-index: 5;
}

.login-header {
  margin-bottom: 2rem;
}

.login-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #333;
  margin: 0 0 0.5rem 0;
}

.login-header p {
  font-size: 1rem;
  color: #666;
  margin: 0;
}

.login-form {
  margin-bottom: 2rem;
}

.login-form .el-form-item {
  margin-bottom: 1.5rem;
}

.login-form .el-input {
  --el-input-border-radius: 12px;
  --el-input-bg-color: white !important;
  --el-input-text-color: #333 !important;
  --el-input-border-color: #e2e8f0 !important;
  --el-input-hover-border-color: var(--primary-color) !important;
  --el-input-focus-border-color: var(--primary-color) !important;
}

.login-form .el-input__wrapper {
  background: white !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid #e2e8f0 !important;
  transition: all 0.3s ease;
}

.login-form .el-input__wrapper:hover {
  background: white !important;
  border-color: var(--primary-color) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.login-form .el-input__wrapper.is-focus {
  background: white !important;
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.login-button {
  width: 100%;
  height: 50px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  border: none;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
  transition: all 0.3s ease;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
}

.forgot-password {
  margin-bottom: 2rem;
}

.forgot-password .el-link {
  font-size: 0.9rem;
}

.demo-credentials {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
}

.demo-credentials h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1rem 0;
}

.demo-credentials p {
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 0.5rem 0;
  font-family: 'Courier New', monospace;
}

.demo-credentials p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .login-container {
    padding: 1rem;
  }
  
  .language-switcher {
    top: 1rem;
    right: 1rem;
  }
  
  .login-card {
    padding: 2rem;
    margin-top: 3rem;
  }
  
  .login-header h1 {
    font-size: 1.8rem;
  }
}

@media (max-width: 480px) {
  .login-card {
    padding: 1.5rem;
    margin-top: 4rem;
  }
  
  .login-header h1 {
    font-size: 1.6rem;
  }
  
  .lang-button {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
}

.login-container .login-form .el-input__wrapper {
  background: white !important;
  border: 2px solid #e2e8f0 !important;
}

.login-container .login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
  border: none !important;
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

.login-form .el-input__inner {
  background: white !important;
  color: #333 !important;
  border: none !important;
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
  background: white !important;
  border: 2px solid #e2e8f0 !important;
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
}

.el-dialog .el-input__inner {
  background: white !important;
  color: #333 !important;
}

.el-dialog .el-input__inner::placeholder {
  color: #999 !important;
}

.el-dialog .el-form-item__label {
  color: #333 !important;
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

.el-dialog * {
  background: white !important;
}

.el-dialog .el-form-item {
  background: white !important;
}

.el-dialog .el-form {
  background: white !important;
}

.el-dialog input {
  background: white !important;
  color: #333 !important;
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
  background: #f8fafc !important;
  border: 2px solid #e2e8f0 !important;
  color: #64748b !important;
}

.el-dialog .el-button--default:hover {
  background: #e2e8f0 !important;
  border-color: #94a3b8 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1) !important;
}

.el-dialog .el-button--primary {
  background: var(--gradient-primary) !important;
  border: none !important;
  color: var(--bg-primary) !important;
  box-shadow: var(--shadow-md) !important;
  transition: all 0.3s ease !important;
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
