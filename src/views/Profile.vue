<template>
  <div class="profile-page">
    <div class="profile-header">
      <h1>{{ t('profile.title') }}</h1>
      <p>{{ t('profile.subtitle') }}</p>
    </div>

    <div class="profile-content">
      <el-card class="profile-card">
        <template #header>
          <div class="card-header">
            <el-icon><User /></el-icon>
            <span>{{ t('profile.personalInfo') }}</span>
          </div>
        </template>
        
        <div class="profile-info">
          <div class="avatar-section">
            <el-avatar 
              :src="user?.avatar" 
              :size="100"
              @error="handleAvatarError"
            />
            <el-button 
              type="primary" 
              size="small"
              @click="showAvatarUpload = true"
            >
              {{ t('profile.changePhoto') }}
            </el-button>
          </div>
          
          <div class="info-form">
            <el-form :model="profileForm" label-width="120px">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item :label="t('profile.firstName')">
                    <el-input v-model="profileForm.firstName" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item :label="t('profile.lastName')">
                    <el-input v-model="profileForm.lastName" />
                  </el-form-item>
                </el-col>
              </el-row>
              
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item :label="t('profile.email')">
                    <el-input v-model="profileForm.email" disabled />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item :label="t('profile.phone')">
                    <el-input v-model="profileForm.phone" />
                  </el-form-item>
                </el-col>
              </el-row>
              
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item :label="t('profile.role')">
                    <el-input v-model="profileForm.role" disabled />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item :label="t('profile.joinDate')">
                    <el-input v-model="profileForm.joinDate" disabled />
                  </el-form-item>
                </el-col>
              </el-row>
              
              <el-form-item>
                <el-button type="primary" @click="saveProfile">
                  {{ t('profile.saveChanges') }}
                </el-button>
                <el-button @click="resetForm">{{ t('profile.reset') }}</el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>
      </el-card>

      <el-card class="profile-card">
        <template #header>
          <div class="card-header">
            <el-icon><Lock /></el-icon>
            <span>{{ t('profile.changePassword') }}</span>
          </div>
        </template>
        
        <el-form :model="passwordForm" label-width="120px">
          <el-form-item :label="t('profile.currentPassword')">
            <el-input 
              v-model="passwordForm.currentPassword" 
              type="password" 
              show-password
            />
          </el-form-item>
          
          <el-form-item :label="t('profile.newPassword')">
            <el-input 
              v-model="passwordForm.newPassword" 
              type="password" 
              show-password
            />
          </el-form-item>
          
          <el-form-item :label="t('profile.confirmPassword')">
            <el-input 
              v-model="passwordForm.confirmPassword" 
              type="password" 
              show-password
            />
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="changePassword">
              {{ t('profile.changePassword') }}
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="profile-card">
        <template #header>
          <div class="card-header">
            <el-icon><Clock /></el-icon>
            <span>{{ t('profile.recentActivity') }}</span>
          </div>
        </template>
        
        <el-timeline>
          <el-timeline-item
            v-for="activity in recentActivities"
            :key="activity.id"
            :timestamp="activity.time"
            :type="activity.type"
          >
            {{ activity.description }}
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </div>

    <el-dialog
      v-model="showAvatarUpload"
      :title="t('profile.changePhotoTitle')"
      width="400px"
    >
      <el-upload
        class="avatar-uploader"
        :show-file-list="false"
        :before-upload="beforeAvatarUpload"
        :on-success="handleAvatarSuccess"
        action="#"
        :auto-upload="false"
      >
        <img v-if="avatarUrl" :src="avatarUrl" class="avatar" />
        <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showAvatarUpload = false">{{ t('profile.cancel') }}</el-button>
          <el-button type="primary" @click="uploadAvatar">
            {{ t('profile.upload') }}
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from '@/composables/useI18n'
import { ElMessage } from 'element-plus'

export default {
  name: 'Profile',
  setup() {
    const authStore = useAuthStore()
    const { t } = useI18n()

    const user = computed(() => authStore.user)

    const profileForm = reactive({
      firstName: user.value?.name.split(' ')[0] || '',
      lastName: user.value?.name.split(' ')[1] || '',
      email: user.value?.email || '',
      phone: '+966-50-123-4567', 
      role: user.value?.role || 'employee',
      joinDate: '2023-01-15' 
    })

    const passwordForm = reactive({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })

    const showAvatarUpload = ref(false)
    const avatarUrl = ref(user.value?.avatar || '')

    const recentActivities = ref([
      { id: 1, description: t('profile.activities.login'), time: '5 minutes ago', type: 'success' },
      { id: 2, description: t('profile.activities.profileUpdate'), time: '1 hour ago', type: 'info' },
      { id: 3, description: t('profile.activities.passwordChange'), time: '1 day ago', type: 'warning' }
    ])

    const handleAvatarError = () => {
      avatarUrl.value = 'https://via.placeholder.com/100' // Fallback image
    }

    const beforeAvatarUpload = (file) => {
      const isJPGPNG = file.type === 'image/jpeg' || file.type === 'image/png'
      const isLt2M = file.size / 1024 / 1024 < 2

      if (!isJPGPNG) {
        ElMessage.error('Avatar picture must be JPG/PNG format!')
      }
      if (!isLt2M) {
        ElMessage.error('Avatar picture size can not exceed 2MB!')
      }
      if (isJPGPNG && isLt2M) {
        const reader = new FileReader()
        reader.onload = (e) => {
          avatarUrl.value = e.target.result
        }
        reader.readAsDataURL(file)
      }
      return false // Prevent auto-upload
    }

    const handleAvatarSuccess = (res, file) => {
      ElMessage.success('Avatar uploaded successfully!')
      showAvatarUpload.value = false
    }

    const uploadAvatar = () => {
      if (avatarUrl.value) {
        authStore.updateProfile({ avatar: avatarUrl.value })
        ElMessage.success('Profile picture updated successfully!')
        showAvatarUpload.value = false
      } else {
        ElMessage.warning('Please select an image to upload.')
      }
    }

    const saveProfile = () => {
      authStore.updateProfile({
        name: `${profileForm.firstName} ${profileForm.lastName}`,
        phone: profileForm.phone
      })
      ElMessage.success('Profile updated successfully!')
      recentActivities.value.unshift({
        id: Date.now(),
        description: t('profile.activities.profileUpdate'),
        time: 'Just now',
        type: 'info'
      })
    }

    const resetForm = () => {
      profileForm.firstName = user.value?.name.split(' ')[0] || ''
      profileForm.lastName = user.value?.name.split(' ')[1] || ''
      profileForm.phone = '+966-50-123-4567'
    }

    const changePassword = () => {
      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        ElMessage.error('New password and confirmation do not match!')
        return
      }
      // Simulate password change
      ElMessage.success('Password changed successfully!')
      passwordForm.currentPassword = ''
      passwordForm.newPassword = ''
      passwordForm.confirmPassword = ''
      recentActivities.value.unshift({
        id: Date.now(),
        description: t('profile.activities.passwordChange'),
        time: 'Just now',
        type: 'warning'
      })
    }

    onMounted(() => {
      // Ensure avatar is loaded from store on mount
      avatarUrl.value = user.value?.avatar || ''
    })

    return {
      t,
      user,
      profileForm,
      passwordForm,
      showAvatarUpload,
      avatarUrl,
      recentActivities,
      handleAvatarError,
      beforeAvatarUpload,
      handleAvatarSuccess,
      uploadAvatar,
      saveProfile,
      resetForm,
      changePassword
    }
  }
}
</script>

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 0;
}

.profile-header {
  text-align: center;
  margin-bottom: 2rem;
}

.profile-header h1 {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.profile-header p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.profile-card {
  margin-bottom: 1.5rem;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--primary-color);
}

.profile-info {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.info-form {
  flex-grow: 1;
}

.avatar-uploader .el-upload {
  border: 2px dashed var(--border-color);
  border-radius: var(--border-radius);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--transition-fast);
  width: 120px;
  height: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-uploader .el-upload:hover {
  border-color: var(--primary-color);
}

.avatar-uploader-icon {
  font-size: 28px;
  color: var(--text-muted);
}

.avatar {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: var(--border-radius);
}

.el-timeline {
  padding-left: 0;
}

.el-timeline-item__content {
  color: var(--text-primary);
}

.el-timeline-item__timestamp {
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .profile-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .info-form {
    width: 100%;
  }
  .el-form-item {
    margin-bottom: 1rem;
  }
}
</style>
