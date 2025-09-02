<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1>{{ t('dashboard.title') }}</h1>
      <p>{{ welcomeMessage }}</p>
    </div>
    
    <div class="stats-grid">
      <div class="stat-card companies">
        <div class="stat-icon">
          <el-icon><OfficeBuilding /></el-icon>
        </div>
        <div class="stat-content">
          <h3>{{ stats.companies }}</h3>
          <p>{{ t('dashboard.stats.companies') }}</p>
        </div>
      </div>
      
      <div class="stat-card employees">
        <div class="stat-icon">
          <el-icon><User /></el-icon>
        </div>
        <div class="stat-content">
          <h3>{{ stats.employees }}</h3>
          <p>{{ t('dashboard.stats.employees') }}</p>
        </div>
      </div>
      
      <div class="stat-card departments">
        <div class="stat-icon">
          <el-icon><Grid /></el-icon>
        </div>
        <div class="stat-content">
          <h3>{{ stats.departments }}</h3>
          <p>{{ t('dashboard.stats.departments') }}</p>
        </div>
      </div>
      
      <div class="stat-card projects">
        <div class="stat-icon">
          <el-icon><Folder /></el-icon>
        </div>
        <div class="stat-content">
          <h3>{{ stats.projects }}</h3>
          <p>{{ t('dashboard.stats.projects') }}</p>
        </div>
      </div>
    </div>
    
    <div class="charts-section">
      <div class="chart-container">
        <h3>{{ t('dashboard.charts.employeeDistribution') }}</h3>
        <div class="chart-placeholder">
          <el-icon size="60" color="#409eff"><PieChart /></el-icon>
          <p>{{ t('dashboard.charts.pieChartDescription') }}</p>
        </div>
      </div>
      
      <div class="chart-container">
        <h3>{{ t('dashboard.charts.companyGrowth') }}</h3>
        <div class="chart-placeholder">
          <el-icon size="60" color="#67c23a"><TrendCharts /></el-icon>
          <p>{{ t('dashboard.charts.lineChartDescription') }}</p>
        </div>
      </div>
    </div>
    
    <div class="recent-activities">
      <h3>{{ t('dashboard.recentActivity') }}</h3>
      <div class="activities-list">
        <div 
          v-for="activity in recentActivities" 
          :key="activity.id"
          class="activity-item"
        >
          <div class="activity-icon">
            <el-icon :color="activity.color">
              <component :is="activity.icon" />
            </el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">{{ activity.title }}</div>
            <div class="activity-description">{{ activity.description }}</div>
            <div class="activity-time">{{ activity.time }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="quick-actions">
      <h3>{{ t('dashboard.quickActions') }}</h3>
      <div class="actions-grid">
        <el-button 
          type="primary" 
          size="large"
          @click="$router.push('/companies')"
          class="action-button"
        >
          <el-icon><Plus /></el-icon>
          {{ t('dashboard.actions.addCompany') }}
        </el-button>
        
        <el-button 
          type="success" 
          size="large"
          @click="$router.push('/employees')"
          class="action-button"
        >
          <el-icon><User /></el-icon>
          {{ t('dashboard.actions.addEmployee') }}
        </el-button>
        
        <el-button 
          type="warning" 
          size="large"
          class="action-button"
        >
          <el-icon><Download /></el-icon>
          {{ t('dashboard.actions.exportReport') }}
        </el-button>
        
        <el-button 
          type="info" 
          size="large"
          class="action-button"
        >
          <el-icon><Setting /></el-icon>
          {{ t('dashboard.actions.systemSettings') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useAuthStore } from '@/stores/auth'
import { 
  OfficeBuilding, 
  User, 
  Grid, 
  Folder, 
  PieChart, 
  TrendCharts,
  Plus,
  Setting
} from '@element-plus/icons-vue'

const { t } = useI18n()
const authStore = useAuthStore()

const welcomeMessage = computed(() => {
  return t('dashboard.welcomeMessage').replace('{{name}}', authStore.user?.name || '')
})

const stats = ref({
  companies: 25,
  employees: 150,
  departments: 12,
  projects: 8
})

const recentActivities = ref([
  {
    id: 1,
    icon: 'User',
    title: t('dashboard.activities.newEmployee'),
    description: t('dashboard.activities.employeeAddedToDev'),
    time: '5 minutes ago ',
    color: '#67c23a'
  },
  {
    id: 2,
    icon: 'Document',
    title: t('dashboard.activities.companyUpdated'),
    description: t('dashboard.activities.companyDataUpdated'),
    time: 'An hour ago',
    color: '#409eff'
  },
  {
    id: 3,
    icon: 'Grid',
    title: t('dashboard.activities.newDepartment'),
    description: t('dashboard.activities.aiDepartmentCreated'),
    time: '3 hours ago',
    color: '#e6a23c'
  },
  {
    id: 4,
    icon: 'Folder',
    title: t('dashboard.activities.projectCompleted'),
    description: t('dashboard.activities.basicSystemCompleted'),
    time: '1 day ago',
    color: '#f56c6c'
  }
])
</script>

<style scoped>
@import '../styles/dashboard-page.css';
</style>
