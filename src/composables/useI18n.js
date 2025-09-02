import { computed } from 'vue'
import { useSettingsStore } from '../stores/settings'

const translations = {
  en: {
    app: {
      title: 'Employee Management System',
      subtitle: 'Manage your workforce efficiently'
    },
    companies: {
      management: 'Company Management',
      addCompany: 'Add Company',
      search: 'Search companies...',
      status: 'Status',
      industry: 'Industry',
      industries: {
        IT: 'Information Technology',
        Finance: 'Financial Services',
        Manufacturing: 'Manufacturing',
        Retail: 'Retail',
        Healthcare: 'Healthcare'
      },
      active: 'Active',
      inactive: 'Inactive',
      export: 'Export',
      import: 'Import',
      bulkImport: 'Bulk Import',
      createdFrom: 'Created from',
      createdTo: 'Created to',
      table: {
        name: 'Company Name',
        code: 'Company Code',
        industry: 'Industry',
        employees: 'Employees',
        status: 'Status',
        createdAt: 'Created At',
        actions: 'Actions'
      }
    },
    nav: {
      dashboard: 'Dashboard',
      companies: 'Companies',
      employees: 'Employees',
      departments: 'Departments',
      reports: 'Reports',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      notifications: 'Notifications',
      noNotifications: 'No notifications yet'
    },
    auth: {
      login: 'Login',
      logout: 'Logout',
      email: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      loginButton: 'Sign In',
      demoCredentials: 'Demo Credentials',
      demoEmail: 'admin@company.com',
      demoPassword: 'admin123',
      loginToContinue: 'Login to continue',
      emailRequired: 'Email is required',
      emailFormat: 'Please enter a valid email address',
      passwordRequired: 'Password is required',
      passwordMinLength: 'Password must be at least 6 characters',
      loginSuccess: 'Login successful',
      loginError: 'Login failed',
      sendResetLink: 'Send Reset Link',
      resetLinkSent: 'Reset link sent to your email',
      enterEmail: 'Enter your email'
    },
    dashboard: {
      title: 'Dashboard',
      welcome: 'Welcome back',
      welcomeMessage: 'Welcome {{name}}, here\'s an overview of the system',
      stats: {
        totalEmployees: 'Total Employees',
        totalCompanies: 'Total Companies',
        activeProjects: 'Active Projects',
        totalDepartments: 'Total Departments',
        companies: 'Companies',
        employees: 'Employees',
        departments: 'Departments',
        projects: 'Projects'
      },
      charts: {
        employeeDistribution: 'Employee Distribution by Department',
        companyGrowth: 'Company Growth During the Year',
        pieChartDescription: 'Pie chart for employee distribution',
        lineChartDescription: 'Line chart for company growth'
      },
      quickActions: 'Quick Actions',
      recentActivity: 'Recent Activities',
      actions: {
        addCompany: 'Add New Company',
        addEmployee: 'Add New Employee',
        exportReport: 'Export Report',
        systemSettings: 'System Settings'
      },
      activities: {
        newEmployee: 'New employee added',
        companyUpdated: 'Company data updated',
        newDepartment: 'New department created',
        projectCompleted: 'Project completed',
        employeeAddedToDev: 'Ahmed Mohamed was added to the Development Department',
        companyDataUpdated: 'Advanced Technology Company updated its data',
        aiDepartmentCreated: 'Artificial Intelligence Department was created',
        basicSystemCompleted: 'Basic System Development Project was completed'
      }
    },
    companies: {
      title: 'Companies',
      management: 'Company Management',
      addCompany: 'Add Company',
      editCompany: 'Edit Company',
      viewCompany: 'View Company',
      deleteCompany: 'Delete Company',
      search: 'Search companies...',
      export: 'Export',
      import: 'Import',
      name: 'Company Name',
      code: 'Company Code',
      industry: 'Industry',
      address: 'Address',
      phone: 'Phone Number',
      email: 'Email',
      status: 'Status',
      description: 'Description',
      actions: 'Actions',
      employees: 'Number of Employees',
      createdAt: 'Creation Date',
      active: 'Active',
      inactive: 'Inactive',
      save: 'Save',
      update: 'Update',
      cancel: 'Cancel',
      add: 'Add',
      edit: 'Edit',
      view: 'View',
      delete: 'Delete',
      companyNameRequired: 'Company name is required',
      companyCodeRequired: 'Company code is required',
      industryRequired: 'Industry is required',
      enterCompanyName: 'Enter company name',
      enterCompanyCode: 'Enter company code',
      selectIndustry: 'Select Industry',
      enterCompanyAddress: 'Enter company address',
      enterPhoneNumber: 'Enter phone number',
      enterEmail: 'Enter email',
      enterCompanyDescription: 'Enter company description',
      industries: {
        IT: 'Information Technology',
        Finance: 'Financial Services',
        Manufacturing: 'Manufacturing',
        Retail: 'Retail',
        Healthcare: 'Healthcare'
      },
      nameRequired: 'Company name is required',
      nameMinLength: 'Company name must be at least 2 characters',
      codeRequired: 'Company code is required',
      codeFormat: 'Company code must contain only uppercase letters and numbers',
      industryRequired: 'Industry is required',
      emailRequired: 'Email is required',
      emailFormat: 'Please enter a valid email address',
      deleteConfirm: 'Are you sure you want to delete "{name}"?',
      deleteWarning: 'Delete Company',
      deleteSuccess: 'Company deleted successfully',
      updateSuccess: 'Company updated successfully',
      addSuccess: 'Company added successfully',
      bulkImport: 'Bulk Import',
      dropFileHere: 'Drop file here or',
      clickToUpload: 'click to upload',
      uploadTip: 'Only CSV and Excel files are supported',
      downloadTemplate: 'Download Template',
      processImport: 'Process Import',
      importSuccess: 'Import completed successfully',
      importError: 'Error occurred during import',
      createdFrom: 'Created from',
      createdTo: 'Created to'
    },
    employees: {
      title: 'Employees',
      addEmployee: 'Add Employee',
      editEmployee: 'Edit Employee',
      viewEmployee: 'View Employee',
      deleteEmployee: 'Delete Employee',
      search: 'Search employees...',
      export: 'Export',
      import: 'Import',
      onboarding: 'Onboarding',
      timeline: 'Timeline',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      department: 'Department',
      position: 'Position',
      hireDate: 'Hire Date',
      status: 'Status'
    },
    profile: {
      title: 'Profile',
      subtitle: 'Manage your personal information and settings',
      personalInfo: 'Personal Information',
      changePassword: 'Change Password',
      recentActivity: 'Recent Activity',
      changePhoto: 'Change Photo',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone Number',
      role: 'Role',
      joinDate: 'Join Date',
      saveChanges: 'Save Changes',
      reset: 'Reset',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      changePhotoTitle: 'Change Profile Picture',
      cancel: 'Cancel',
      upload: 'Upload',
      activities: {
        login: 'Logged in from a new device',
        profileUpdate: 'Updated profile information',
        passwordChange: 'Changed password'
      }
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      add: 'Add',
      search: 'Search',
      filter: 'Filter',
      export: 'Export',
      import: 'Import',
      loading: 'Loading...',
      noData: 'No data available',
      confirmDelete: 'Are you sure you want to delete this item?',
      yes: 'Yes',
      no: 'No',
      to: 'to'
    }
  },
  ar: {
    app: {
      title: 'نظام إدارة الموظفين',
      subtitle: 'أدر قوتك العاملة بكفاءة'
    },
    nav: {
      dashboard: 'لوحة التحكم',
      companies: 'الشركات',
      employees: 'الموظفين',
      departments: 'الأقسام',
      reports: 'التقارير',
      profile: 'الملف الشخصي',
      settings: 'الإعدادات',
      logout: 'تسجيل الخروج',
      notifications: 'الإشعارات',
      noNotifications: 'لا توجد إشعارات بعد'
    },
    auth: {
      login: 'تسجيل الدخول',
      logout: 'تسجيل الخروج',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      loginButton: 'دخول',
      demoCredentials: 'بيانات الدخول التجريبية',
      demoEmail: 'admin@company.com',
      demoPassword: 'admin123',
      loginToContinue: 'تسجيل الدخول للمتابعة',
      emailRequired: 'البريد الإلكتروني مطلوب',
      emailFormat: 'يرجى إدخال بريد إلكتروني صحيح',
      passwordRequired: 'كلمة المرور مطلوبة',
      passwordMinLength: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل',
      loginSuccess: 'تم تسجيل الدخول بنجاح',
      loginError: 'فشل في تسجيل الدخول',
      sendResetLink: 'إرسال رابط الاستعادة',
      resetLinkSent: 'تم إرسال رابط الاستعادة إلى بريدك الإلكتروني',
      enterEmail: 'أدخل بريدك الإلكتروني'
    },
    dashboard: {
      title: 'لوحة التحكم',
      welcome: 'مرحباً بعودتك',
      welcomeMessage: 'مرحباً {{name}}، إليك نظرة عامة على النظام',
      stats: {
        totalEmployees: 'إجمالي الموظفين',
        totalCompanies: 'إجمالي الشركات',
        activeProjects: 'المشاريع النشطة',
        totalDepartments: 'إجمالي الأقسام',
        companies: 'الشركات',
        employees: 'الموظفين',
        departments: 'الأقسام',
        projects: 'المشاريع'
      },
      charts: {
        employeeDistribution: 'توزيع الموظفين حسب الأقسام',
        companyGrowth: 'نمو الشركات خلال العام',
        pieChartDescription: 'رسم بياني دائري لتوزيع الموظفين',
        lineChartDescription: 'رسم بياني خطي لنمو الشركات'
      },
      quickActions: 'الإجراءات السريعة',
      recentActivity: 'النشاطات الأخيرة',
      actions: {
        addCompany: 'إضافة شركة جديدة',
        addEmployee: 'إضافة موظف جديد',
        exportReport: 'تصدير التقرير',
        systemSettings: 'إعدادات النظام'
      },
      activities: {
        newEmployee: 'تم إضافة موظف جديد',
        companyUpdated: 'تم تحديث بيانات الشركة',
        newDepartment: 'تم إنشاء قسم جديد',
        projectCompleted: 'تم إكمال المشروع',
        employeeAddedToDev: 'أحمد محمد تم إضافته إلى قسم التطوير',
        companyDataUpdated: 'شركة التقنية المتقدمة تم تحديث بياناتها',
        aiDepartmentCreated: 'قسم الذكاء الاصطناعي تم إنشاؤه',
        basicSystemCompleted: 'مشروع تطوير النظام الأساسي تم إكماله'
      }
    },
    companies: {
      title: 'الشركات',
      management: 'إدارة الشركات',
      addCompany: 'إضافة شركة',
      editCompany: 'تعديل الشركة',
      viewCompany: 'عرض الشركة',
      deleteCompany: 'حذف الشركة',
      search: 'البحث في الشركات...',
      export: 'تصدير',
      import: 'استيراد',
      name: 'اسم الشركة',
      code: 'رمز الشركة',
      industry: 'الصناعة',
      address: 'العنوان',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني',
      status: 'الحالة',
      description: 'الوصف',
      actions: 'الإجراءات',
      employees: 'عدد الموظفين',
      createdAt: 'تاريخ الإنشاء',
      active: 'نشطة',
      inactive: 'غير نشطة',
      save: 'حفظ',
      update: 'تحديث',
      cancel: 'إلغاء',
      add: 'إضافة',
      edit: 'تعديل',
      view: 'عرض',
      delete: 'حذف',
      companyNameRequired: 'اسم الشركة مطلوب',
      companyCodeRequired: 'رمز الشركة مطلوب',
      industryRequired: 'الصناعة مطلوبة',
      enterCompanyName: 'أدخل اسم الشركة',
      enterCompanyCode: 'أدخل رمز الشركة',
      selectIndustry: 'اختر الصناعة',
      enterCompanyAddress: 'أدخل عنوان الشركة',
      enterPhoneNumber: 'أدخل رقم الهاتف',
      enterEmail: 'أدخل البريد الإلكتروني',
      enterCompanyDescription: 'أدخل وصف الشركة',
      industries: {
        IT: 'تقنية المعلومات',
        Finance: 'الخدمات المالية',
        Manufacturing: 'التصنيع',
        Retail: 'التجارة',
        Healthcare: 'الرعاية الصحية'
      },
      nameRequired: 'اسم الشركة مطلوب',
      nameMinLength: 'اسم الشركة يجب أن يكون على الأقل حرفين',
      codeRequired: 'رمز الشركة مطلوب',
      codeFormat: 'رمز الشركة يجب أن يحتوي على أحرف كبيرة وأرقام فقط',
      industryRequired: 'الصناعة مطلوبة',
      emailRequired: 'البريد الإلكتروني مطلوب',
      emailFormat: 'يرجى إدخال بريد إلكتروني صحيح',
      deleteConfirm: 'هل أنت متأكد من حذف "{name}"؟',
      deleteWarning: 'حذف الشركة',
      deleteSuccess: 'تم حذف الشركة بنجاح',
      updateSuccess: 'تم تحديث الشركة بنجاح',
      addSuccess: 'تم إضافة الشركة بنجاح',
      bulkImport: 'استيراد جماعي',
      dropFileHere: 'اسحب الملف هنا أو',
      clickToUpload: 'انقر للرفع',
      uploadTip: 'فقط ملفات CSV و Excel مدعومة',
      downloadTemplate: 'تحميل النموذج',
      processImport: 'معالجة الاستيراد',
      importSuccess: 'تم الاستيراد بنجاح',
      importError: 'حدث خطأ أثناء الاستيراد',
      createdFrom: 'تاريخ الإنشاء من',
      createdTo: 'تاريخ الإنشاء إلى'
    },
    employees: {
      title: 'الموظفين',
      addEmployee: 'إضافة موظف',
      editEmployee: 'تعديل الموظف',
      viewEmployee: 'عرض الموظف',
      deleteEmployee: 'حذف الموظف',
      search: 'البحث في الموظفين...',
      export: 'تصدير',
      import: 'استيراد',
      onboarding: 'التوظيف',
      timeline: 'الجدول الزمني',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      department: 'القسم',
      position: 'المنصب',
      hireDate: 'تاريخ التوظيف',
      status: 'الحالة'
    },
    profile: {
      title: 'الملف الشخصي',
      subtitle: 'إدارة معلوماتك الشخصية والإعدادات',
      personalInfo: 'المعلومات الشخصية',
      changePassword: 'تغيير كلمة المرور',
      recentActivity: 'النشاط الأخير',
      changePhoto: 'تغيير الصورة',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      role: 'الدور',
      joinDate: 'تاريخ الانضمام',
      saveChanges: 'حفظ التغييرات',
      reset: 'إعادة تعيين',
      currentPassword: 'كلمة المرور الحالية',
      newPassword: 'كلمة المرور الجديدة',
      confirmPassword: 'تأكيد كلمة المرور',
      changePhotoTitle: 'تغيير الصورة الشخصية',
      cancel: 'إلغاء',
      upload: 'رفع الصورة',
      activities: {
        login: 'تم تسجيل الدخول من جهاز جديد',
        profileUpdate: 'تم تحديث معلومات الملف الشخصي',
        passwordChange: 'تم تغيير كلمة المرور'
      }
    },
    common: {
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      add: 'إضافة',
      search: 'بحث',
      filter: 'تصفية',
      export: 'تصدير',
      import: 'استيراد',
      loading: 'جاري التحميل...',
      noData: 'لا توجد بيانات متاحة',
      confirmDelete: 'هل أنت متأكد من حذف هذا العنصر؟',
      yes: 'نعم',
      no: 'لا',
      to: 'إلى'
    }
  }
}

export function useI18n() {
  const settingsStore = useSettingsStore()
  
  const t = (key) => {
    const keys = key.split('.')
    let currentLangValue = translations[settingsStore.currentLanguage]
    let englishValue = translations['en']
    
    // Try current language
    for (const k of keys) {
      if (currentLangValue && currentLangValue[k]) {
        currentLangValue = currentLangValue[k]
      } else {
        currentLangValue = null
        break
      }
    }
    
    if (currentLangValue) return currentLangValue
    
    // Try English
    for (const k of keys) {
      if (englishValue && englishValue[k]) {
        englishValue = englishValue[k]
      } else {
        return key
      }
    }
    
    return englishValue || key
  }

  const currentLanguage = computed(() => settingsStore.currentLanguage)
  
  return { t, currentLanguage }
}

