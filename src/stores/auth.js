import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const isLoading = ref(false)

  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || 'employee')

  
  const login = async (email, password) => {
    try {
      isLoading.value = true
      
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const userData = {
        id: 1,
        name: 'Ahmed Mohamed',
        email: email,
        role: 'admin',
        avatar: 'https://via.placeholder.com/150'
      }
      
      const userToken = 'fake-jwt-token-' + Date.now()
      
      user.value = userData
      token.value = userToken
      localStorage.setItem('token', userToken)
      localStorage.setItem('user', JSON.stringify(userData))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const updateProfile = (profileData) => {
    if (user.value) {
      user.value = { ...user.value, ...profileData }
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  const checkAuth = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser && token.value) {
      user.value = JSON.parse(savedUser)
    }
  }

  checkAuth()

  return {

    user,
    token,
    isLoading,
    
 
    isAuthenticated,
    userRole,
    

    login,
    logout,
    updateProfile,
    checkAuth
  }
})
