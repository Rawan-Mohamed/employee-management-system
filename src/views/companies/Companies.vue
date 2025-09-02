<template>
  <div class="companies-page">
    <div class="page-header">
      <h1>{{ t('companies.management') }}</h1>
      <el-button type="primary" size="large" @click="showAddModal = true">
        <el-icon><Plus /></el-icon>
        {{ t('companies.addCompany') }}
      </el-button>
    </div>
    
    <div class="search-filters">
      <div class="search-section">
        <el-input
          v-model="searchQuery"
          :placeholder="t('companies.search')"
          prefix-icon="Search"
          clearable
          @input="handleSearch"
          style="max-width: 300px;"
        />
      </div>
      
      <div class="filters-section">
        <el-select v-model="statusFilter" :placeholder="t('companies.status')" clearable>
          <el-option :label="t('companies.active')" value="active" />
          <el-option :label="t('companies.inactive')" value="inactive" />
        </el-select>
        
        <el-select v-model="industryFilter" :placeholder="t('companies.industry')" clearable>
          <el-option :label="t('companies.industries.IT')" value="IT" />
          <el-option :label="t('companies.industries.Finance')" value="Finance" />
          <el-option :label="t('companies.industries.Manufacturing')" value="Manufacturing" />
          <el-option :label="t('companies.industries.Retail')" value="Retail" />
          <el-option :label="t('companies.industries.Healthcare')" value="Healthcare" />
        </el-select>
        
        <el-date-picker
          v-model="createdDateRange"
          type="daterange"
          :range-separator="t('common.to')"
          :start-placeholder="t('companies.createdFrom')"
          :end-placeholder="t('companies.createdTo')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
        />
        
        <el-button type="success" @click="exportCompanies">
          <el-icon><Download /></el-icon>
          {{ t('companies.export') }} CSV
        </el-button>
        
        <el-button type="warning" @click="showBulkImport = true">
          <el-icon><Upload /></el-icon>
          {{ t('companies.bulkImport') }}
        </el-button>
      </div>
    </div>
    
    <el-table
      :data="filteredCompanies"
      style="width: 100%"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      row-key="id"
    >
      <el-table-column type="selection" width="55" />
      
      <el-table-column :prop="'name'" :label="t('companies.table.name')" min-width="200">
        <template #default="{ row }">
          <div class="company-info">
            <el-avatar :src="row.logo" :size="40" />
            <div>
              <div class="company-name">{{ row.name }}</div>
              <div class="company-code">{{ row.code }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column :prop="'industry'" :label="t('companies.table.industry')" width="150" />
      
      <el-table-column :prop="'employees'" :label="t('companies.table.employees')" width="120" align="center" />
      
      <el-table-column :prop="'status'" :label="t('companies.table.status')" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
            {{ row.status === 'active' ? t('companies.active') : t('companies.inactive') }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column :prop="'createdAt'" :label="t('companies.table.createdAt')" width="150">
        <template #default="{ row }">
          {{ formatDate(row.createdAt) }}
        </template>
      </el-table-column>
      
      <el-table-column :label="t('companies.table.actions')" width="120" fixed="right">
        <template #default="{ row }">
          <el-dropdown @command="(command) => handleAction(command, row)" trigger="click">
            <el-button type="text" size="small">
              <el-icon size="18"><MoreFilled /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="view">
                  <el-icon><View /></el-icon>
                  {{ t('companies.view') }}
                </el-dropdown-item>
                <el-dropdown-item command="edit">
                  <el-icon><Edit /></el-icon>
                  {{ t('companies.edit') }}
                </el-dropdown-item>
                <el-dropdown-item command="delete" divided>
                  <el-icon><Delete /></el-icon>
                  {{ t('companies.delete') }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="totalCompanies"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    
    <el-dialog
      v-model="showAddModal"
      :title="isEditing ? t('companies.editCompany') : t('companies.addCompany')"
      width="600px"
      class="company-form-dialog"
    >
      <el-form
        ref="companyFormRef"
        :model="companyForm"
        :rules="companyRules"
        label-width="120px"
      >
        <el-form-item :label="t('companies.name')" prop="name">
          <el-input v-model="companyForm.name" :placeholder="t('companies.enterCompanyName')" />
        </el-form-item>
        
        <el-form-item :label="t('companies.code')" prop="code">
          <el-input v-model="companyForm.code" :placeholder="t('companies.enterCompanyCode')" />
        </el-form-item>
        
        <el-form-item :label="t('companies.industry')" prop="industry">
          <el-select v-model="companyForm.industry" :placeholder="t('companies.selectIndustry')" style="width: 100%">
            <el-option :label="t('companies.industries.IT')" value="IT" />
            <el-option :label="t('companies.industries.Finance')" value="Finance" />
            <el-option :label="t('companies.industries.Manufacturing')" value="Manufacturing" />
            <el-option :label="t('companies.industries.Retail')" value="Retail" />
            <el-option :label="t('companies.industries.Healthcare')" value="Healthcare" />
          </el-select>
        </el-form-item>
        
        <el-form-item :label="t('companies.address')" prop="address">
          <el-input v-model="companyForm.address" :placeholder="t('companies.enterCompanyAddress')" />
        </el-form-item>
        
        <el-form-item :label="t('companies.phone')" prop="phone">
          <el-input v-model="companyForm.phone" :placeholder="t('companies.enterPhoneNumber')" />
        </el-form-item>
        
        <el-form-item :label="t('companies.email')" prop="email">
          <el-input v-model="companyForm.email" :placeholder="t('companies.enterEmail')" />
        </el-form-item>
        
        <el-form-item :label="t('companies.status')" prop="status">
          <el-radio-group v-model="companyForm.status">
            <el-radio label="active">{{ t('companies.active') }}</el-radio>
            <el-radio label="inactive">{{ t('companies.inactive') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item :label="t('companies.description')" prop="description">
          <el-input
            v-model="companyForm.description"
            type="textarea"
            :rows="3"
            :placeholder="t('companies.enterCompanyDescription')"
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showAddModal = false">{{ t('companies.cancel') }}</el-button>
        <el-button type="primary" @click="saveCompany" :loading="saving">
          {{ isEditing ? t('companies.update') : t('companies.add') }}
        </el-button>
      </template>
    </el-dialog>
    
    <el-dialog
      v-model="showViewModal"
      :title="t('companies.viewCompany')"
      width="500px"
    >
      <div v-if="selectedCompany" class="company-details">
        <div class="detail-item">
          <strong>{{ t('companies.name') }}:</strong> {{ selectedCompany.name }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.code') }}:</strong> {{ selectedCompany.code }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.industry') }}:</strong> {{ selectedCompany.industry }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.address') }}:</strong> {{ selectedCompany.address }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.phone') }}:</strong> {{ selectedCompany.phone }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.email') }}:</strong> {{ selectedCompany.email }}
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.status') }}:</strong> 
          <el-tag :type="selectedCompany.status === 'active' ? 'success' : 'danger'">
            {{ selectedCompany.status === 'active' ? t('companies.active') : t('companies.inactive') }}
          </el-tag>
        </div>
        <div class="detail-item">
          <strong>{{ t('companies.description') }}:</strong> {{ selectedCompany.description }}
        </div>
      </div>
    </el-dialog>

    <el-dialog
      v-model="showBulkImport"
      :title="t('companies.bulkImport')"
      width="500px"
    >
      <div class="bulk-import">
        <el-upload
          class="upload-demo"
          drag
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".csv,.xlsx"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">
            {{ t('companies.dropFileHere') }} <em>{{ t('companies.clickToUpload') }}</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">
              {{ t('companies.uploadTip') }}
            </div>
          </template>
        </el-upload>
        
        <div class="import-actions">
          <el-button @click="downloadTemplate" type="info">
            {{ t('companies.downloadTemplate') }}
          </el-button>
          <el-button 
            type="primary" 
            @click="processImport" 
            :disabled="!selectedFile"
            :loading="importing"
          >
            {{ t('companies.processImport') }}
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, Upload, MoreFilled, View, Edit, Delete, UploadFilled } from '@element-plus/icons-vue'
import { useI18n } from '../../composables/i18n'
import { useSettingsStore } from '../../stores/settings'

const { t } = useI18n()
const settingsStore = useSettingsStore()

const companies = ref([
  {
    id: 1,
    name: 'Advanced Technology Co.',
    code: 'TECH001',
    industry: 'IT',
    employees: 150,
    status: 'active',
    address: 'King Fahd Road, Riyadh',
    phone: '+966-11-123-4567',
    email: 'info@techcompany.com',
    description: 'Leading company in software development and technical solutions',
    logo: 'https://via.placeholder.com/40',
    createdAt: '2023-01-15'
  },
  {
    id: 2,
    name: 'Global Financial Corp.',
    code: 'FIN001',
    industry: 'Finance',
    employees: 300,
    status: 'active',
    address: 'Tahlia Street, Jeddah',
    phone: '+966-12-987-6543',
    email: 'contact@finance.com',
    description: 'Financial institution specialized in investments and banking services',
    logo: 'https://via.placeholder.com/40',
    createdAt: '2023-02-20'
  },
  {
    id: 3,
    name: 'Modern Manufacturing Group',
    code: 'MFG001',
    industry: 'Manufacturing',
    employees: 500,
    status: 'inactive',
    address: 'Industrial Area, Dammam',
    phone: '+966-13-555-1234',
    email: 'info@manufacturing.com',
    description: 'Industrial group specialized in consumer product manufacturing',
    logo: 'https://via.placeholder.com/40',
    createdAt: '2023-03-10'
  }
])

const loading = ref(false)
const saving = ref(false)
const importing = ref(false)
const searchQuery = ref('')
const statusFilter = ref('')
const industryFilter = ref('')
const createdDateRange = ref([])
const selectedCompanies = ref([])
const currentPage = ref(1)
const pageSize = ref(10)

const showAddModal = ref(false)
const showViewModal = ref(false)
const showBulkImport = ref(false)
const selectedCompany = ref(null)
const selectedFile = ref(null)
const isEditing = ref(false)

const companyForm = ref({
  name: '',
  code: '',
  industry: '',
  address: '',
  phone: '',
  email: '',
  status: 'active',
  description: ''
})

const companyFormRef = ref(null)

const companyRules = computed(() => ({
  name: [
    { required: true, message: t('companies.nameRequired'), trigger: 'blur' },
    { min: 2, message: t('companies.nameMinLength'), trigger: 'blur' }
  ],
  code: [
    { required: true, message: t('companies.codeRequired'), trigger: 'blur' },
    { pattern: /^[A-Za-z0-9]+$/, message: t('companies.codeFormat'), trigger: 'blur' }
  ],
  industry: [
    { required: true, message: t('companies.industryRequired'), trigger: 'change' }
  ],
  email: [
    { required: true, message: t('companies.emailRequired'), trigger: 'blur' },
    { type: 'email', message: t('companies.emailFormat'), trigger: 'blur' }
  ]
}))

const filteredCompanies = computed(() => {
  let filtered = companies.value

  if (searchQuery.value) {
    filtered = filtered.filter(company =>
      company.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      company.code.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  if (statusFilter.value) {
    filtered = filtered.filter(company => company.status === statusFilter.value)
  }

  if (industryFilter.value) {
    filtered = filtered.filter(company => company.industry === industryFilter.value)
  }

  if (createdDateRange.value && createdDateRange.value.length === 2) {
    filtered = filtered.filter(company => {
      const createdDate = new Date(company.createdAt)
      const startDate = new Date(createdDateRange.value[0])
      const endDate = new Date(createdDateRange.value[1])
      return createdDate >= startDate && createdDate <= endDate
    })
  }

  return filtered
})

const totalCompanies = computed(() => filteredCompanies.value.length)

const handleSearch = () => {
  currentPage.value = 1
}

const handleSelectionChange = (selection) => {
  selectedCompanies.value = selection
}

const handleAction = (command, company) => {
  switch (command) {
    case 'view':
      viewCompany(company)
      break
    case 'edit':
      editCompany(company)
      break
    case 'delete':
      deleteCompany(company)
      break
  }
}

const viewCompany = (company) => {
  selectedCompany.value = company
  showViewModal.value = true
}

const editCompany = (company) => {
  companyForm.value = { ...company }
  isEditing.value = true
  showAddModal.value = true
}

const deleteCompany = async (company) => {
  try {
    await ElMessageBox.confirm(
      t('companies.deleteConfirm', { name: company.name }),
      t('companies.deleteWarning'),
      {
        confirmButtonText: t('common.delete'),
        cancelButtonText: t('common.cancel'),
        type: 'warning'
      }
    )
    
    const index = companies.value.findIndex(c => c.id === company.id)
    if (index > -1) {
      companies.value.splice(index, 1)
      ElMessage.success(t('companies.deleteSuccess'))
    }
  } catch {
  }
}

const saveCompany = async () => {
  try {
    await companyFormRef.value?.validate()
    
    saving.value = true
    
    if (isEditing.value) {
      const index = companies.value.findIndex(c => c.id === companyForm.value.id)
      if (index > -1) {
        companies.value[index] = { ...companyForm.value }
        ElMessage.success(t('companies.updateSuccess'))
      }
    } else {
      const newCompany = {
        ...companyForm.value,
        id: Date.now(),
        employees: 0,
        logo: 'https://via.placeholder.com/40',
        createdAt: new Date().toISOString().split('T')[0]
      }
      companies.value.unshift(newCompany)
      ElMessage.success(t('companies.addSuccess'))
    }
    
    showAddModal.value = false
    resetForm()
  } catch (error) {
    console.error('Validation error:', error)
  } finally {
    saving.value = false
  }
}

const resetForm = () => {
  companyForm.value = {
    name: '',
    code: '',
    industry: '',
    address: '',
    phone: '',
    email: '',
    status: 'active',
    description: ''
  }
  isEditing.value = false
  companyFormRef.value?.clearValidate()
}

const exportCompanies = () => {
  const csvContent = generateCSV(filteredCompanies.value)
  downloadCSV(csvContent, 'companies.csv')
}

const generateCSV = (data) => {
  const headers = ['Name', 'Code', 'Industry', 'Employees', 'Status', 'Address', 'Phone', 'Email', 'Created At']
  const csvRows = [headers.join(',')]
  
  data.forEach(company => {
    const row = [
      company.name,
      company.code,
      company.industry,
      company.employees,
      company.status,
      company.address,
      company.phone,
      company.email,
      company.createdAt
    ].map(field => `"${field}"`).join(',')
    csvRows.push(row)
  })
  
  return csvRows.join('\n')
}

const downloadCSV = (content, filename) => {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const handleFileChange = (file) => {
  selectedFile.value = file
}

const downloadTemplate = () => {
  const template = 'Name,Code,Industry,Address,Phone,Email,Status,Description\nشركة نموذجية,COMP001,IT,العنوان,الهاتف,البريد الإلكتروني,active,وصف الشركة'
  downloadCSV(template, 'companies_template.csv')
}

const processImport = async () => {
  if (!selectedFile.value) return
  
  importing.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 2000)) 
    ElMessage.success(t('companies.importSuccess'))
    showBulkImport.value = false
    selectedFile.value = null
  } catch (error) {
    ElMessage.error(t('companies.importError'))
  } finally {
    importing.value = false
  }
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

const handleCurrentChange = (page) => {
  currentPage.value = page
}

const formatDate = (date) => {
  const currentLang = settingsStore.currentLanguage
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }
  
  if (currentLang === 'ar') {
    return new Date(date).toLocaleDateString('ar-SA', options)
  } else {
    return new Date(date).toLocaleDateString('en-US', options)
  }
}


</script>

<style scoped>
@import '../../styles/companies-page.css';
</style>
