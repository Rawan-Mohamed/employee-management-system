<template>
  <div class="employees-page">
    <div class="page-header">
      <h1>{{ t('employees.management') }}</h1>
      <el-button type="primary" size="large" @click="showOnboardingWizard = true">
        <el-icon><Plus /></el-icon>
        {{ t('employees.addEmployee') }}
      </el-button>
    </div>
    
    <div class="search-filters">
      <div class="search-section">
        <el-input
          v-model="searchQuery"
          :placeholder="t('employees.search')"
          prefix-icon="Search"
          clearable
          @input="handleSearch"
          style="max-width: 300px;"
        />
      </div>
      
      <div class="filters-section">
        <el-select v-model="departmentFilter" :placeholder="t('employees.department')" clearable>
          <el-option :label="t('employees.departments.development')" value="development" />
          <el-option :label="t('employees.departments.marketing')" value="marketing" />
          <el-option :label="t('employees.departments.hr')" value="hr" />
          <el-option :label="t('employees.departments.finance')" value="finance" />
        </el-select>
        
        <el-select v-model="roleFilter" :placeholder="t('employees.role')" clearable>
          <el-option :label="t('employees.roles.employee')" value="employee" />
          <el-option :label="t('employees.roles.manager')" value="manager" />
          <el-option :label="t('employees.roles.executive')" value="executive" />
        </el-select>
        
        <el-select v-model="statusFilter" :placeholder="t('employees.status')" clearable>
          <el-option :label="t('employees.statuses.active')" value="active" />
          <el-option :label="t('employees.statuses.inactive')" value="inactive" />
          <el-option :label="t('employees.statuses.on_leave')" value="on_leave" />
        </el-select>
        
        <el-date-picker
          v-model="hireDateRange"
          type="daterange"
          range-separator="to"
          :start-placeholder="t('employees.hireDateFrom')"
          :end-placeholder="t('employees.hireDateTo')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
        />
        
        <el-button type="success" @click="exportEmployees">
          <el-icon><Download /></el-icon>
          {{ t('employees.exportExcel') }}
        </el-button>
        
        <el-button type="warning" @click="showBulkImport = true">
          <el-icon><Upload /></el-icon>
          {{ t('employees.bulkImport') }}
        </el-button>
      </div>
    </div>
    
    <el-table
      :data="filteredEmployees"
      style="width: 100%"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      row-key="id"
    >
      <el-table-column type="selection" width="55" />
      
      <el-table-column prop="name" :label="t('employees.table.employee')" min-width="200">
        <template #default="{ row }">
          <div class="employee-info">
            <el-avatar :src="row.avatar" :size="40" />
            <div>
              <div class="employee-name">{{ row.name }}</div>
              <div class="employee-code">{{ row.code }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="email" :label="t('employees.email')" width="200" />
      
      <el-table-column prop="department" :label="t('employees.table.department')" width="120" />
      
      <el-table-column prop="role" :label="t('employees.table.role')" width="120">
        <template #default="{ row }">
          <el-tag :type="getRoleTagType(row.role)">
            {{ getRoleLabel(row.role) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column prop="hireDate" :label="t('employees.table.hireDate')" width="120">
        <template #default="{ row }">
          {{ formatDate(row.hireDate) }}
        </template>
      </el-table-column>
      
      <el-table-column prop="salary" :label="t('employees.table.salary')" width="120" align="right">
        <template #default="{ row }">
          {{ formatSalary(row.salary) }}
        </template>
      </el-table-column>
      
      <el-table-column prop="status" :label="t('employees.table.status')" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusTagType(row.status)">
            {{ getStatusLabel(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column :label="t('employees.table.actions')" width="80" fixed="right">
        <template #default="{ row }">
          <el-dropdown trigger="click" @command="(command) => handleAction(command, row)">
            <el-button type="text" size="small">
              <el-icon><MoreFilled /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="edit">
                  <el-icon><Edit /></el-icon>
                  Edit
                </el-dropdown-item>
                <el-dropdown-item command="view">
                  <el-icon><View /></el-icon>
                  View
                </el-dropdown-item>
                <el-dropdown-item command="timeline">
                  <el-icon><Clock /></el-icon>
                  Timeline
                </el-dropdown-item>
                <el-dropdown-item command="delete" divided>
                  <el-icon><Delete /></el-icon>
                  Delete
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
        :total="totalEmployees"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    
    <el-dialog
      v-model="showOnboardingWizard"
      :title="t('employees.addEmployee')"
      width="800px"
    >
      <el-steps :active="onboardingStep" finish-status="success" align-center>
        <el-step :title="t('employees.personalInfo')" />
        <el-step :title="t('employees.roleDepartment')" />
        <el-step :title="t('employees.permissions')" />
      </el-steps>
      
      <div v-if="onboardingStep === 1" class="onboarding-step">
        <h3>{{ t('employees.personalInfo') }}</h3>
        <el-form :model="employeeForm" label-width="120px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="t('employees.firstName')">
                <el-input v-model="employeeForm.firstName" :placeholder="t('employees.firstName')" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item :label="t('employees.lastName')">
                <el-input v-model="employeeForm.lastName" :placeholder="t('employees.lastName')" />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="t('employees.email')">
                <el-input v-model="employeeForm.email" :placeholder="t('employees.email')" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item :label="t('employees.phone')">
                <el-input v-model="employeeForm.phone" :placeholder="t('employees.phone')" />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-form-item :label="t('employees.avatar')">
            <el-upload
              class="avatar-uploader"
              action="#"
              :show-file-list="false"
              :before-upload="beforeAvatarUpload"
            >
              <img v-if="employeeForm.avatar" :src="employeeForm.avatar" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
          </el-form-item>
          
          <el-form-item :label="t('employees.birthDate')">
            <el-date-picker
              v-model="employeeForm.birthDate"
              type="date"
              :placeholder="t('employees.birthDate')"
              style="width: 100%"
            />
          </el-form-item>
        </el-form>
      </div>
      
      <div v-if="onboardingStep === 2" class="onboarding-step">
        <h3>{{ t('employees.roleDepartment') }}</h3>
        <el-form :model="employeeForm" label-width="120px">
          <el-form-item :label="t('employees.department')">
            <el-select v-model="employeeForm.department" :placeholder="t('employees.department')" style="width: 100%">
              <el-option :label="t('employees.departments.development')" value="development" />
              <el-option :label="t('employees.departments.marketing')" value="marketing" />
              <el-option :label="t('employees.departments.hr')" value="hr" />
              <el-option :label="t('employees.departments.finance')" value="finance" />
            </el-select>
          </el-form-item>
          
          <el-form-item :label="t('employees.role')">
            <el-select v-model="employeeForm.role" :placeholder="t('employees.role')" style="width: 100%">
              <el-option :label="t('employees.roles.employee')" value="employee" />
              <el-option :label="t('employees.roles.manager')" value="manager" />
              <el-option :label="t('employees.roles.executive')" value="executive" />
            </el-select>
          </el-form-item>
          
          <el-form-item :label="t('employees.hireDate')">
            <el-date-picker
              v-model="employeeForm.hireDate"
              type="date"
              :placeholder="t('employees.hireDate')"
              style="width: 100%"
            />
          </el-form-item>
          
          <el-form-item :label="t('employees.salary')">
            <el-input-number
              v-model="employeeForm.salary"
              :min="0"
              :precision="2"
              style="width: 100%"
              :placeholder="t('employees.salary')"
            />
          </el-form-item>
          
          <el-form-item v-if="employeeForm.role === 'manager'" :label="t('employees.directReports')">
            <el-input-number
              v-model="employeeForm.directReports"
              :min="0"
              style="width: 100%"
              :placeholder="t('employees.directReports')"
            />
          </el-form-item>
        </el-form>
      </div>
      
      <div v-if="onboardingStep === 3" class="onboarding-step">
        <h3>{{ t('employees.permissions') }}</h3>
        <div class="permissions-section">
          <div class="permissions-available">
            <h4>{{ t('employees.availablePermissions') }}</h4>
            <div class="permission-cards">
              <div
                v-for="permission in availablePermissions"
                :key="permission.id"
                class="permission-card"
                draggable="true"
                @dragstart="onDragStart($event, permission)"
              >
                <el-icon><component :is="permission.icon" /></el-icon>
                <span>{{ permission.name }}</span>
              </div>
            </div>
          </div>
          
          <div class="permissions-granted">
            <h4>{{ t('employees.grantedPermissions') }}</h4>
            <div
              class="permissions-drop-zone"
              @dragover="onDragOver"
              @drop="onDrop"
            >
              <div
                v-for="permission in grantedPermissions"
                :key="permission.id"
                class="permission-card granted"
              >
                <el-icon><component :is="permission.icon" /></el-icon>
                <span>{{ permission.name }}</span>
                <el-button
                  type="text"
                  size="small"
                  @click="removePermission(permission)"
                >
                  <el-icon><Close /></el-icon>
                </el-button>
              </div>
              <div v-if="grantedPermissions.length === 0" class="drop-zone-placeholder">
                {{ t('employees.dragPermissionsHere') }}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <template #footer>
        <div class="onboarding-footer">
          <el-button v-if="onboardingStep > 1" @click="onboardingStep--">
            {{ t('employees.previous') }}
          </el-button>
          
          <el-button
            v-if="onboardingStep < 3"
            type="primary"
            @click="onboardingStep++"
          >
            {{ t('employees.next') }}
          </el-button>
          
          <el-button
            v-if="onboardingStep === 3"
            type="success"
            @click="saveEmployee"
            :loading="saving"
          >
            {{ t('employees.addEmployee') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
    
    <el-dialog
      v-model="showViewModal"
      :title="t('employees.employeeDetails')"
      width="600px"
    >
      <div v-if="selectedEmployee" class="employee-details">
        <div class="employee-header">
          <el-avatar :src="selectedEmployee.avatar" :size="80" />
          <div>
            <h3>{{ selectedEmployee.name }}</h3>
            <p>{{ selectedEmployee.role }} - {{ selectedEmployee.department }}</p>
          </div>
        </div>
        
        <el-divider />
        
        <el-descriptions :column="2" border>
          <el-descriptions-item label="البريد الإلكتروني">
            {{ selectedEmployee.email }}
          </el-descriptions-item>
          <el-descriptions-item label="رقم الهاتف">
            {{ selectedEmployee.phone }}
          </el-descriptions-item>
          <el-descriptions-item label="تاريخ التعيين">
            {{ formatDate(selectedEmployee.hireDate) }}
          </el-descriptions-item>
          <el-descriptions-item label="الراتب">
            {{ formatSalary(selectedEmployee.salary) }}
          </el-descriptions-item>
          <el-descriptions-item label="الحالة">
            <el-tag :type="getStatusTagType(selectedEmployee.status)">
              {{ getStatusLabel(selectedEmployee.status) }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
    
    <el-dialog
      v-model="showTimelineModal"
      :title="t('employees.employeeTimeline')"
      width="700px"
    >
      <div v-if="selectedEmployee" class="timeline-container">
        <el-timeline>
          <el-timeline-item
            v-for="event in employeeTimeline"
            :key="event.id"
            :timestamp="event.date"
            :type="event.type"
          >
            <h4>{{ event.title }}</h4>
            <p>{{ event.description }}</p>
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-dialog>
    
    <el-dialog
      v-model="showBulkImport"
      :title="t('employees.bulkImport')"
      width="500px"
    >
      <div class="bulk-import">
        <el-upload
          class="upload-demo"
          drag
          action="#"
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".xlsx,.xls,.csv"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">
            {{ t('employees.dragFileHere') }} <em>{{ t('employees.clickToUpload') }}</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">
              {{ t('employees.uploadTip') }}
            </div>
          </template>
        </el-upload>
        
        <div class="import-actions">
          <el-button type="primary" @click="downloadTemplate">
            {{ t('employees.downloadTemplate') }}
          </el-button>
          <el-button type="success" @click="processImport" :disabled="!selectedFile">
            {{ t('employees.processImport') }}
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from '../../composables/i18n'

export default {
  name: 'Employees',
  setup() {
    const { t } = useI18n()
    const employees = ref([])
    const loading = ref(false)
    const saving = ref(false)
    const searchQuery = ref('')
    const departmentFilter = ref('')
    const roleFilter = ref('')
    const statusFilter = ref('')
    const hireDateRange = ref([])
    const selectedEmployees = ref([])
    const currentPage = ref(1)
    const pageSize = ref(10)
    
    const showOnboardingWizard = ref(false)
    const showViewModal = ref(false)
    const showTimelineModal = ref(false)
    const showBulkImport = ref(false)
    const selectedEmployee = ref(null)
    const selectedFile = ref(null)
    
    const onboardingStep = ref(1)
    const employeeForm = reactive({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      avatar: '',
      birthDate: '',
      department: '',
      role: '',
      hireDate: '',
      salary: 0,
      directReports: 0
    })
    
    const availablePermissions = ref([
      { id: 1, name: 'إدارة المستخدمين', icon: 'User' },
      { id: 2, name: 'إدارة الشركات', icon: 'OfficeBuilding' },
      { id: 3, name: 'إدارة التقارير', icon: 'Document' },
      { id: 4, name: 'إدارة النظام', icon: 'Setting' },
      { id: 5, name: 'إدارة الصلاحيات', icon: 'Lock' }
    ])
    
    const grantedPermissions = ref([])
    
    const employeeTimeline = ref([
      {
        id: 1,
        title: 'تم التعيين',
        description: 'تم تعيين الموظف في النظام',
        date: '2023-01-15',
        type: 'primary'
      },
      {
        id: 2,
        title: 'تغيير الدور',
        description: 'تم ترقيته إلى مدير',
        date: '2023-06-20',
        type: 'success'
      }
    ])
    
    const filteredEmployees = computed(() => {
      let filtered = employees.value
      
      if (searchQuery.value) {
        filtered = filtered.filter(employee => 
          employee.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
          employee.email.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
      }
      
      if (departmentFilter.value) {
        filtered = filtered.filter(employee => employee.department === departmentFilter.value)
      }
      
      if (roleFilter.value) {
        filtered = filtered.filter(employee => employee.role === roleFilter.value)
      }
      
      if (statusFilter.value) {
        filtered = filtered.filter(employee => employee.status === statusFilter.value)
      }
      
      if (hireDateRange.value && hireDateRange.value.length === 2) {
        filtered = filtered.filter(employee => {
          const hireDate = new Date(employee.hireDate)
          const startDate = new Date(hireDateRange.value[0])
          const endDate = new Date(hireDateRange.value[1])
          return hireDate >= startDate && hireDate <= endDate
        })
      }
      
      return filtered
    })
    
    const totalEmployees = computed(() => filteredEmployees.value.length)
    
    const dropdownLabels = computed(() => ({
      edit: t('common.edit'),
      view: t('common.view'),
      timeline: t('employees.employeeTimeline'),
      delete: t('common.delete')
    }))
    
    const loadEmployees = () => {
      loading.value = true
      
      setTimeout(() => {
        employees.value = [
          {
            id: 1,
            name: t('employees.management') === 'إدارة الموظفين' ? 'أحمد محمد' : 'Ahmed Mohamed',
            code: 'EMP001',
            email: 'ahmed@company.com',
            phone: '+966-50-123-4567',
            avatar: 'https://via.placeholder.com/150',
            department: 'development',
            role: 'manager',
            hireDate: '2023-01-15',
            salary: 15000,
            status: 'active'
          },
          {
            id: 2,
            name: t('employees.management') === 'إدارة الموظفين' ? 'فاطمة علي' : 'Fatima Ali',
            code: 'EMP002',
            email: 'fatima@company.com',
            phone: '+966-50-987-6543',
            avatar: 'https://via.placeholder.com/150',
            department: 'marketing',
            role: 'employee',
            hireDate: '2023-03-20',
            salary: 8000,
            status: 'active'
          },
          {
            id: 3,
            name: t('employees.management') === 'إدارة الموظفين' ? 'محمد أحمد' : 'Mohammed Ahmed',
            code: 'EMP003',
            email: 'mohammed@company.com',
            phone: '+966-50-456-7890',
            avatar: 'https://via.placeholder.com/150',
            department: 'hr',
            role: 'employee',
            hireDate: '2022-11-10',
            salary: 7000,
            status: 'on_leave'
          }
        ]
        loading.value = false
      }, 1000)
    }
    
    const handleSearch = () => {
      currentPage.value = 1
    }
    
    const handleSelectionChange = (selection) => {
      selectedEmployees.value = selection
    }
    
    const exportEmployees = () => {
      ElMessage.success(t('employees.exportSuccess'))
    }
    
    const handleFileChange = (file) => {
      selectedFile.value = file
    }
    
    const downloadTemplate = () => {
      ElMessage.success(t('employees.templateDownloaded'))
    }
    
    const processImport = () => {
      ElMessage.success(t('employees.importSuccess'))
      showBulkImport.value = false
    }
    
    const beforeAvatarUpload = (file) => {
      const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
      const isLt2M = file.size / 1024 / 1024 < 2
      
      if (!isJPG) {
        ElMessage.error(t('employees.imageFormatError'))
      }
      if (!isLt2M) {
        ElMessage.error(t('employees.imageSizeError'))
      }
      
      if (isJPG && isLt2M) {
        const reader = new FileReader()
        reader.onload = (e) => {
          employeeForm.avatar = e.target.result
        }
        reader.readAsDataURL(file)
      }
      
      return false
    }
    
    const onDragStart = (event, permission) => {
      event.dataTransfer.setData('permission', JSON.stringify(permission))
    }
    
    const onDragOver = (event) => {
      event.preventDefault()
    }
    
    const onDrop = (event) => {
      event.preventDefault()
      const permission = JSON.parse(event.dataTransfer.getData('permission'))
      
      if (!grantedPermissions.value.find(p => p.id === permission.id)) {
        grantedPermissions.value.push(permission)
      }
    }
    
    const removePermission = (permission) => {
      const index = grantedPermissions.value.findIndex(p => p.id === permission.id)
      if (index > -1) {
        grantedPermissions.value.splice(index, 1)
      }
    }
    
    const handleAction = (command, row) => {
      switch (command) {
        case 'edit':
          editEmployee(row)
          break
        case 'view':
          viewEmployee(row)
          break
        case 'timeline':
          showTimeline(row)
          break
        case 'delete':
          deleteEmployee(row)
          break
      }
    }
    
    const editEmployee = (employee) => {
      ElMessage.info('Edit functionality will be implemented')
    }
    
    const viewEmployee = (employee) => {
      selectedEmployee.value = employee
      showViewModal.value = true
    }
    
    const showTimeline = (employee) => {
      selectedEmployee.value = employee
      showTimelineModal.value = true
    }
    
    const deleteEmployee = async (employee) => {
      try {
        await ElMessageBox.confirm(
          t('employees.deleteConfirm', { name: employee.name }),
          t('employees.deleteWarning'),
          {
            confirmButtonText: t('common.delete'),
            cancelButtonText: t('common.cancel'),
            type: 'warning'
          }
        )
        
        employees.value = employees.value.filter(e => e.id !== employee.id)
        ElMessage.success(t('employees.deleteSuccess'))
      } catch {
      }
    }
    
    const saveEmployee = async () => {
      try {
        saving.value = true
        
        const newEmployee = {
          id: Date.now(),
          name: `${employeeForm.firstName} ${employeeForm.lastName}`,
          email: employeeForm.email,
          phone: employeeForm.phone,
          avatar: employeeForm.avatar || 'https://via.placeholder.com/150',
          department: employeeForm.department,
          role: employeeForm.role,
          hireDate: employeeForm.hireDate,
          salary: employeeForm.salary,
          status: 'active'
        }
        
        employees.value.unshift(newEmployee)
        ElMessage.success(t('employees.addSuccess'))
        
        Object.keys(employeeForm).forEach(key => {
          employeeForm[key] = key === 'salary' ? 0 : ''
        })
        grantedPermissions.value = []
        onboardingStep.value = 1
        showOnboardingWizard.value = false
      } catch (error) {
        ElMessage.error(t('employees.saveError'))
      } finally {
        saving.value = false
      }
    }
    
    const handleSizeChange = (size) => {
      pageSize.value = size
      currentPage.value = 1
    }
    
    const handleCurrentChange = (page) => {
      currentPage.value = page
    }
    
    const formatDate = (dateString) => {
      const locale = t('employees.management') === 'إدارة الموظفين' ? 'ar-SA' : 'en-US'
      return new Date(dateString).toLocaleDateString(locale)
    }
    
    const formatSalary = (salary) => {
  const isArabic = t('employees.management') === 'إدارة الموظفين'
  const locale = isArabic ? 'ar-EG' : 'en-GB'
  const currency = isArabic ? 'EGP' : 'GBP'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency
  }).format(salary)
}
    
    const getRoleTagType = (role) => {
      const types = {
        employee: 'info',
        manager: 'warning',
        executive: 'danger'
      }
      return types[role] || 'info'
    }
    
    const getRoleLabel = (role) => {
      const labels = {
        employee: t('employees.roles.employee'),
        manager: t('employees.roles.manager'),
        executive: t('employees.roles.executive')
      }
      return labels[role] || role
    }
    
    const getStatusTagType = (status) => {
      const types = {
        active: 'success',
        inactive: 'danger',
        on_leave: 'warning'
      }
      return types[status] || 'info'
    }
    
    const getStatusLabel = (status) => {
      const labels = {
        active: t('employees.statuses.active'),
        inactive: t('employees.statuses.inactive'),
        on_leave: t('employees.statuses.on_leave')
      }
      return labels[status] || status
    }
    
    onMounted(() => {
      loadEmployees()
    })
    
    return {
      employees,
      loading,
      saving,
      searchQuery,
      departmentFilter,
      roleFilter,
      statusFilter,
      hireDateRange,
      selectedEmployees,
      currentPage,
      pageSize,
      
     
      showOnboardingWizard,
      showViewModal,
      showTimelineModal,
      showBulkImport,
      selectedEmployee,
      selectedFile,
      
      onboardingStep,
      employeeForm,
      availablePermissions,
      grantedPermissions,
      employeeTimeline,
      
      filteredEmployees,
      totalEmployees,
      dropdownLabels,
      
      handleSearch,
      handleSelectionChange,
      exportEmployees,
      handleFileChange,
      downloadTemplate,
      processImport,
      beforeAvatarUpload,
      onDragStart,
      onDragOver,
      onDrop,
      removePermission,
      handleAction,
      editEmployee,
      viewEmployee,
      showTimeline,
      deleteEmployee,
      saveEmployee,
      handleSizeChange,
      handleCurrentChange,
      formatDate,
      formatSalary,
      getRoleTagType,
      getRoleLabel,
      getStatusTagType,
      getStatusLabel,
      
      t
    }
  }
}
</script>

<style scoped>
@import '../../styles/employees-page.css';
</style>
