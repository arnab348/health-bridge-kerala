export type Language = "en" | "ml" | "hi"

export const translations = {
  en: {
    // Common
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    view: "View",
    create: "Create",
    search: "Search",
    filter: "Filter",
    back: "Back",
    next: "Next",
    previous: "Previous",
    yes: "Yes",
    no: "No",

    nav: {
      home: "Home",
      records: "Records",
      chat: "Chat",
      profile: "Profile",
    },

    chat: {
      welcome: "Hello! I'm your health assistant. How can I help you today?",
      aiAssistant: "AI Health Assistant",
      subtitle: "Ask me about your health records or general health questions",
      placeholder: "Type your health question...",
    },

    // Navigation
    dashboard: "Dashboard",
    overview: "Overview",
    workers: "Workers",
    records: "Health Records",
    providers: "Providers",

    // Authentication
    signIn: "Sign In",
    signOut: "Sign Out",
    register: "Register",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    language: "Preferred Language",
    noAccount: "Don't have an account?",
    registerHere: "Register here",
    authError: "Invalid email or password",
    signingIn: "Signing in...",
    creatingAccount: "Creating Account...",

    // App Header
    appTitle: "Health Bridge Kerala",
    appSubtitle: "Digital Health Records for Migrant Workers",
    sdgAligned: "SDG Aligned",
    secureAccess: "Secure Access",

    // Dashboard
    totalWorkers: "Total Workers",
    healthRecords: "Health Records",
    vaccinationRate: "Vaccination Rate",
    screeningRate: "Screening Rate",
    registeredWorkers: "Registered migrant workers",
    activeRecords: "Active health records",
    workersVaccinated: "Workers vaccinated",
    screeningsCompleted: "Health screenings completed",

    // SDG
    sdgAlignment: "Sustainable Development Goals Alignment",
    sdgDescription: "Our health record system contributes to multiple UN SDGs for migrant worker welfare",
    recordsAligned: "records aligned",

    // Health Records
    createRecord: "Create Health Record",
    newRecord: "New Record",
    recordDetails: "Health Record Details",
    recordType: "Record Type",
    diagnosis: "Diagnosis",
    symptoms: "Symptoms",
    vitalSigns: "Vital Signs",
    medications: "Medications",
    clinicalNotes: "Clinical Notes",
    followUpRequired: "Follow-up required",
    followUpDate: "Follow-up Date",

    // Record Types
    checkup: "Regular Checkup",
    vaccination: "Vaccination",
    treatment: "Treatment",
    emergency: "Emergency",
    screening: "Health Screening",

    // Vitals
    bloodPressure: "Blood Pressure",
    temperature: "Temperature (°C)",
    heartRate: "Heart Rate (bpm)",
    weight: "Weight (kg)",
    height: "Height (cm)",

    // Worker Information
    workerInfo: "Worker Information",
    workerId: "Worker ID",
    fullName: "Full Name",
    dateOfBirth: "Date of Birth",
    gender: "Gender",
    nationality: "Nationality",
    currentAddress: "Current Address",
    emergencyContact: "Emergency Contact",
    employmentDetails: "Employment Details",

    // System Features
    keyFeatures: "Key Features",
    healthcareServices: "Healthcare Services",
    multiLanguageSupport: "Multi-language support (English, Malayalam, Hindi)",
    secureRecordManagement: "Secure health record management",
    sdgAlignedTracking: "SDG-aligned healthcare tracking",
    mobileFirstDesign: "Mobile-first accessible design",
    emergencyContactIntegration: "Emergency contact integration",
    regularScreenings: "Regular health screenings",
    vaccinationTracking: "Vaccination tracking",
    emergencyRecords: "Emergency medical records",
    occupationalHealth: "Occupational health monitoring",
    preventiveCare: "Preventive care programs",

    // Quick Actions
    quickActions: "Quick Actions",
    createNewRecord: "Create New Record",
    viewAllRecords: "View All Records",
    manageRecords: "Manage Records",

    // Messages
    noWorkersRegistered: "No workers registered yet",
    noRecordsAvailable: "No health records available",
    createFirstRecord: "Create First Record",
    noRecordsMatch: "No records match your search criteria",
    noRecordsFound: "No health records found",
    noAssignedPatients: "No patients assigned yet",
    noRecentActivity: "No recent activity",
    welcomeProvider: "Welcome to your provider dashboard",

    // Form Labels
    selectWorker: "Select worker",
    selectType: "Select type",
    addSymptom: "Add symptom",
    medicationName: "Medication name",
    dosage: "Dosage",
    frequency: "Frequency",
    duration: "Duration",
    additionalNotes: "Additional notes about the visit...",

    // Errors and Success
    creatingRecord: "Creating Record...",
    createHealthRecord: "Create Health Record",
    recordCreated: "Health record created successfully",
    errorCreatingRecord: "Failed to create health record",

    // Provider Dashboard
    providerDashboard: "Provider Dashboard",
    myPatients: "My Patients",
    recentRecords: "Recent Records",
    todaysAppointments: "Today's Appointments",
    patientOverview: "Patient Overview",
    recordsCreated: "Records Created",
    patientsServed: "Patients Served",
    avgRecordsPerPatient: "Avg Records/Patient",
    thisMonth: "This Month",
    thisWeek: "This Week",
    today: "Today",

    // Provider Profile
    providerProfile: "Provider Profile",
    specialization: "Specialization",
    licenseNumber: "License Number",
    facility: "Healthcare Facility",
    verificationStatus: "Verification Status",
    verified: "Verified",
    pending: "Pending Verification",

    // Patient Management
    patientManagement: "Patient Management",
    assignedPatients: "Assigned Patients",
    searchPatients: "Search patients...",
    viewPatientHistory: "View Patient History",
    createRecordFor: "Create Record for",
    lastVisit: "Last Visit",
    totalRecords: "Total Records",

    // Analytics
    analytics: "Analytics",
    recordsByType: "Records by Type",
    monthlyTrends: "Monthly Trends",
    patientDistribution: "Patient Distribution",

    // Quick Actions
    quickRecordCreation: "Quick Record Creation",
    emergencyRecord: "Emergency Record",
    routineCheckup: "Routine Checkup",
    vaccinationRecord: "Vaccination Record",

    // SDG Dashboard
    sdg: {
      dashboard: {
        title: "SDG Impact Dashboard",
        subtitle: "Tracking Sustainable Development Goals alignment for migrant worker healthcare",
      },
      metrics: {
        healthCoverage: "Health Coverage",
        preventiveCare: "Preventive Care Access",
        totalImpact: "Total SDG Impact",
        activeGoals: "Active SDG Goals",
        preventiveCareDesc: "Access to preventive healthcare services",
        totalImpactDesc: "Total healthcare actions aligned with SDGs",
        activeGoalsDesc: "SDG goals being actively addressed",
      },
      tabs: {
        overview: "Overview",
        goals: "SDG Goals",
        equity: "Health Equity",
        trends: "Trends",
      },
      charts: {
        impactByGoal: "Impact by SDG Goal",
        impactByGoalDesc: "Healthcare actions contributing to each Sustainable Development Goal",
        goalDistribution: "SDG Goal Distribution",
        goalDistributionDesc: "Distribution of healthcare activities across SDG goals",
      },
      progress: {
        impact: "Impact",
        actions: "actions",
      },
      equity: {
        title: "Health Equity Metrics",
        description: "Measuring equitable access to healthcare services for migrant workers",
        healthcareAccess: "Healthcare Access Coverage",
        preventiveCare: "Preventive Care Access",
        vaccinationRate: "Vaccination Coverage",
        workersServed: "Workers Served",
        emergencyVisits: "Emergency Visits",
      },
      trends: {
        title: "SDG Progress Trends",
        description: "Monthly progress tracking for key Sustainable Development Goals",
      },
    },
  },

  ml: {
    // Common
    loading: "ലോഡ് ചെയ്യുന്നു...",
    save: "സേവ് ചെയ്യുക",
    cancel: "റദ്ദാക്കുക",
    edit: "എഡിറ്റ് ചെയ്യുക",
    delete: "ഇല്ലാതാക്കുക",
    view: "കാണുക",
    create: "സൃഷ്ടിക്കുക",
    search: "തിരയുക",
    filter: "ഫിൽട്ടർ",
    back: "തിരികെ",
    next: "അടുത്തത്",
    previous: "മുമ്പത്തെ",
    yes: "അതെ",
    no: "ഇല്ല",

    nav: {
      home: "ഹോം",
      records: "രേഖകൾ",
      chat: "ചാറ്റ്",
      profile: "പ്രൊഫൈൽ",
    },

    chat: {
      welcome: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ആരോഗ്യ സഹായിയാണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?",
      aiAssistant: "AI ആരോഗ്യ സഹായി",
      subtitle: "നിങ്ങളുടെ ആരോഗ്യ രേഖകളെക്കുറിച്ചോ പൊതുവായ ആരോഗ്യ ചോദ്യങ്ങളെക്കുറിച്ചോ എന്നോട് ചോദിക്കുക",
      placeholder: "നിങ്ങളുടെ ആരോഗ്യ ചോദ്യം ടൈപ്പ് ചെയ്യുക...",
    },

    // Navigation
    dashboard: "ഡാഷ്ബോർഡ്",
    overview: "അവലോകനം",
    workers: "തൊഴിലാളികൾ",
    records: "ആരോഗ്യ രേഖകൾ",
    providers: "ആരോഗ്യ പ്രദാതാക്കൾ",

    // Authentication
    signIn: "സൈൻ ഇൻ",
    signOut: "സൈൻ ഔട്ട്",
    register: "രജിസ്റ്റർ",
    email: "ഇമെയിൽ വിലാസം",
    password: "പാസ്‌വേഡ്",
    confirmPassword: "പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക",
    language: "ഇഷ്ടപ്പെട്ട ഭാഷ",
    noAccount: "അക്കൗണ്ട് ഇല്ലേ?",
    registerHere: "ഇവിടെ രജിസ്റ്റർ ചെയ്യുക",
    authError: "തെറ്റായ ഇമെയിൽ അല്ലെങ്കിൽ പാസ്‌വേഡ്",
    signingIn: "സൈൻ ഇൻ ചെയ്യുന്നു...",
    creatingAccount: "അക്കൗണ്ട് സൃഷ്ടിക്കുന്നു...",

    // App Header
    appTitle: "ഹെൽത്ത്ബ്രിജ്ജ് കേരളം",
    appSubtitle: "കുടിയേറ്റ തൊഴിലാളികൾക്കുള്ള ഡിജിറ്റൽ ആരോഗ്യ രേഖകൾ",
    sdgAligned: "SDG അനുയോജ്യം",
    secureAccess: "സുരക്ഷിത പ്രവേശനം",

    // Dashboard
    totalWorkers: "മൊത്തം തൊഴിലാളികൾ",
    healthRecords: "ആരോഗ്യ രേഖകൾ",
    vaccinationRate: "വാക്സിനേഷൻ നിരക്ക്",
    screeningRate: "സ്ക്രീനിംഗ് നിരക്ക്",
    registeredWorkers: "രജിസ്റ്റർ ചെയ്ത കുടിയേറ്റ തൊഴിലാളികൾ",
    activeRecords: "സജീവ ആരോഗ്യ രേഖകൾ",
    workersVaccinated: "വാക്സിനേഷൻ എടുത്ത തൊഴിലാളികൾ",
    screeningsCompleted: "പൂർത്തിയാക്കിയ ആരോഗ്യ പരിശോധനകൾ",

    // SDG
    sdgAlignment: "സുസ്ഥിര വികസന ലക്ഷ്യങ്ങളുമായുള്ള പൊരുത്തം",
    sdgDescription: "കുടിയേറ്റ തൊഴിലാളികളുടെ ക്ഷേമത്തിനായി ഞങ്ങളുടെ ആരോഗ്യ രേഖാ സംവിധാനം ഒന്നിലധികം UN SDG-കളിലേക്ക് സംഭാവന ചെയ്യുന്നു",
    recordsAligned: "രേഖകൾ പൊരുത്തപ്പെടുത്തി",

    // Health Records
    createRecord: "ആരോഗ്യ രേഖ സൃഷ്ടിക്കുക",
    newRecord: "പുതിയ രേഖ",
    recordDetails: "ആരോഗ്യ രേഖയുടെ വിശദാംശങ്ങൾ",
    recordType: "രേഖയുടെ തരം",
    diagnosis: "രോഗനിർണയം",
    symptoms: "ലക്ഷണങ്ങൾ",
    vitalSigns: "ജീവന്റെ അടയാളങ്ങൾ",
    medications: "മരുന്നുകൾ",
    clinicalNotes: "ക്ലിനിക്കൽ കുറിപ്പുകൾ",
    followUpRequired: "ഫോളോ-അപ്പ് ആവശ്യം",
    followUpDate: "ഫോളോ-അപ്പ് തീയതി",

    // Record Types
    checkup: "പതിവ് പരിശോധന",
    vaccination: "വാക്സിനേഷൻ",
    treatment: "ചികിത്സ",
    emergency: "അടിയന്തിരം",
    screening: "ആരോഗ്യ പരിശോധന",

    // Vitals
    bloodPressure: "രക്തസമ്മർദ്ദം",
    temperature: "താപനില (°C)",
    heartRate: "ഹൃദയമിടിപ്പ് (bpm)",
    weight: "ഭാരം (kg)",
    height: "ഉയരം (cm)",

    // Worker Information
    workerInfo: "തൊഴിലാളിയുടെ വിവരങ്ങൾ",
    workerId: "തൊഴിലാളി ID",
    fullName: "പൂർണ്ണ നാമം",
    dateOfBirth: "ജനനത്തീയതി",
    gender: "ലിംഗം",
    nationality: "ദേശീയത",
    currentAddress: "നിലവിലെ വിലാസം",
    emergencyContact: "അടിയന്തിര ബന്ധം",
    employmentDetails: "തൊഴിൽ വിശദാംശങ്ങൾ",

    // System Features
    keyFeatures: "പ്രധാന സവിശേഷതകൾ",
    healthcareServices: "ആരോഗ്യസേവനങ്ങൾ",
    multiLanguageSupport: "ബഹുഭാഷാ പിന്തുണ (ഇംഗ്ലീഷ്, മലയാളം, ഹിന്ദി)",
    secureRecordManagement: "സുരക്ഷിത ആരോഗ്യ രേഖാ മാനേജ്മെന്റ്",
    sdgAlignedTracking: "SDG-അനുയോജ്യമായ ആരോഗ്യസേവന ട്രാക്കിംഗ്",
    mobileFirstDesign: "മൊബൈൽ-ഫസ്റ്റ് ആക്സസ് ചെയ്യാവുന്ന ഡിസൈൻ",
    emergencyContactIntegration: "അടിയന്തിര ബന്ധ സംയോജനം",
    regularScreenings: "പതിവ് ആരോഗ്യ പരിശോധനകൾ",
    vaccinationTracking: "വാക്സിനേഷൻ ട്രാക്കിംഗ്",
    emergencyRecords: "അടിയന്തിര മെഡിക്കൽ രേഖകൾ",
    occupationalHealth: "തൊഴിൽപരമായ ആരോഗ്യ നിരീക്ഷണം",
    preventiveCare: "പ്രതിരോധ പരിചരണ പരിപാടികൾ",

    // Quick Actions
    quickActions: "പെട്ടെന്നുള്ള പ്രവർത്തനങ്ങൾ",
    createNewRecord: "പുതിയ രേഖ സൃഷ്ടിക്കുക",
    viewAllRecords: "എല്ലാ രേഖകളും കാണുക",
    manageRecords: "രേഖകൾ മാനേജ് ചെയ്യുക",

    // Messages
    noWorkersRegistered: "ഇതുവരെ തൊഴിലാളികൾ രജിസ്റ്റർ ചെയ്തിട്ടില്ല",
    noRecordsAvailable: "ആരോഗ്യ രേഖകൾ ലഭ്യമല്ല",
    createFirstRecord: "ആദ്യ രേഖ സൃഷ്ടിക്കുക",
    noRecordsMatch: "നിങ്ങളുടെ തിരയൽ മാനദണ്ഡങ്ങളുമായി പൊരുത്തപ്പെടുന്ന രേഖകളൊന്നുമില്ല",
    noRecordsFound: "ആരോഗ്യ രേഖകളൊന്നും കണ്ടെത്തിയില്ല",
    noAssignedPatients: "ഇതുവരെ രോഗികളെ നിയോഗിച്ചിട്ടില്ല",
    noRecentActivity: "സമീപകാല പ്രവർത്തനങ്ങളൊന്നുമില്ല",
    welcomeProvider: "നിങ്ങളുടെ പ്രൊവൈഡർ ഡാഷ്ബോർഡിലേക്ക് സ്വാഗതം",

    // Form Labels
    selectWorker: "തൊഴിലാളിയെ തിരഞ്ഞെടുക്കുക",
    selectType: "തരം തിരഞ്ഞെടുക്കുക",
    addSymptom: "ലക്ഷണം ചേർക്കുക",
    medicationName: "മരുന്നിന്റെ പേര്",
    dosage: "ഡോസേജ്",
    frequency: "ആവൃത്തി",
    duration: "കാലാവധി",
    additionalNotes: "സന്ദർശനത്തെക്കുറിച്ചുള്ള അധിക കുറിപ്പുകൾ...",

    // Errors and Success
    creatingRecord: "രേഖ സൃഷ്ടിക്കുന്നു...",
    createHealthRecord: "ആരോഗ്യ രേഖ സൃഷ്ടിക്കുക",
    recordCreated: "ആരോഗ്യ രേഖ വിജയകരമായി സൃഷ്ടിച്ചു",
    errorCreatingRecord: "ആരോഗ്യ രേഖ സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു",

    // Provider Dashboard
    providerDashboard: "പ്രൊവൈഡർ ഡാഷ്ബോർഡ്",
    myPatients: "എന്റെ രോഗികൾ",
    recentRecords: "സമീപകാല രേഖകൾ",
    todaysAppointments: "ഇന്നത്തെ അപ്പോയിന്റ്മെന്റുകൾ",
    patientOverview: "രോഗിയുടെ അവലോകനം",
    recordsCreated: "സൃഷ്ടിച്ച രേഖകൾ",
    patientsServed: "സേവനം നൽകിയ രോഗികൾ",
    avgRecordsPerPatient: "ശരാശരി രേഖകൾ/രോഗി",
    thisMonth: "ഈ മാസം",
    thisWeek: "ഈ ആഴ്ച",
    today: "ഇന്ന്",

    // Provider Profile
    providerProfile: "പ്രൊവൈഡർ പ്രൊഫൈൽ",
    specialization: "സ്പെഷ്യലൈസേഷൻ",
    licenseNumber: "ലൈസൻസ് നമ്പർ",
    facility: "ആരോഗ്യ സൗകര്യം",
    verificationStatus: "സ്ഥിരീകരണ നില",
    verified: "സ്ഥിരീകരിച്ചു",
    pending: "സ്ഥിരീകരണം കാത്തിരിക്കുന്നു",

    // Patient Management
    patientManagement: "രോഗി മാനേജ്മെന്റ്",
    assignedPatients: "നിയുക്ത രോഗികൾ",
    searchPatients: "രോഗികളെ തിരയുക...",
    viewPatientHistory: "രോഗിയുടെ ചരിത്രം കാണുക",
    createRecordFor: "രേഖ സൃഷ്ടിക്കുക",
    lastVisit: "അവസാന സന്ദർശനം",
    totalRecords: "മൊത്തം രേഖകൾ",

    // Analytics
    analytics: "അനലിറ്റിക്സ്",
    recordsByType: "തരം അനുസരിച്ച് രേഖകൾ",
    monthlyTrends: "മാസിക ട്രെൻഡുകൾ",
    patientDistribution: "രോഗി വിതരണം",

    // Quick Actions
    quickRecordCreation: "പെട്ടെന്നുള്ള രേഖ സൃഷ്ടിക്കൽ",
    emergencyRecord: "അടിയന്തിര രേഖ",
    routineCheckup: "പതിവ് പരിശോധന",
    vaccinationRecord: "വാക്സിനേഷൻ രേഖ",

    // SDG Dashboard
    sdg: {
      dashboard: {
        title: "SDG ആഘാത ഡാഷ്ബോർഡ്",
        subtitle: "കുടിയേറ്റ തൊഴിലാളികളുടെ ആരോഗ്യസേവനത്തിനായി സുസ്ഥിര വികസന ലക്ഷ്യങ്ങളുടെ പൊരുത്തം ട്രാക്ക് ചെയ്യുന്നു",
      },
      metrics: {
        healthCoverage: "ആരോഗ്യ കവറേജ്",
        preventiveCare: "പ്രതിരോധ പരിചരണ പ്രവേശനം",
        totalImpact: "മൊത്തം SDG ആഘാതം",
        activeGoals: "സജീവ SDG ലക്ഷ്യങ്ങൾ",
        preventiveCareDesc: "പ്രതിരോധ ആരോഗ്യസേവനങ്ങളിലേക്കുള്ള പ്രവേശനം",
        totalImpactDesc: "SDG-കളുമായി പൊരുത്തപ്പെടുന്ന മൊത്തം ആരോഗ്യ പ്രവർത്തനങ്ങൾ",
        activeGoalsDesc: "സജീവമായി അഭിസംബോധന ചെയ്യുന്ന SDG ലക്ഷ്യങ്ങൾ",
      },
      tabs: {
        overview: "അവലോകനം",
        goals: "SDG ലക്ഷ്യങ്ങൾ",
        equity: "ആരോഗ്യ സമത്വം",
        trends: "ട്രെൻഡുകൾ",
      },
      charts: {
        impactByGoal: "SDG ലക്ഷ്യം അനുസരിച്ച് ആഘാതം",
        impactByGoalDesc: "ഓരോ സുസ്ഥിര വികസന ലക്ഷ്യത്തിലും സംഭാവന ചെയ്യുന്ന ആരോഗ്യ പ്രവർത്തനങ്ങൾ",
        goalDistribution: "SDG ലക്ഷ്യ വിതരണം",
        goalDistributionDesc: "SDG ലക്ഷ്യങ്ങളിലുടനീളം ആരോഗ്യ പ്രവർത്തനങ്ങളുടെ വിതരണം",
      },
      progress: {
        impact: "ആഘാതം",
        actions: "പ്രവർത്തനങ്ങൾ",
      },
      equity: {
        title: "ആരോഗ്യ സമത്വ മെട്രിക്സ്",
        description: "കുടിയേറ്റ തൊഴിലാളികൾക്കുള്ള ആരോഗ്യസേവനങ്ങളിലേക്കുള്ള തുല്യ പ്രവേശനം അളക്കുന്നു",
        healthcareAccess: "ആരോഗ്യസേവന പ്രവേശന കവറേജ്",
        preventiveCare: "പ്രതിരോധ പരിചരണ പ്രവേശനം",
        vaccinationRate: "വാക്സിനേഷൻ കവറേജ്",
        workersServed: "സേവനം നൽകിയ തൊഴിലാളികൾ",
        emergencyVisits: "അടിയന്തിര സന്ദർശനങ്ങൾ",
      },
      trends: {
        title: "SDG പുരോഗതി ട്രെൻഡുകൾ",
        description: "പ്രധാന സുസ്ഥിര വികസന ലക്ഷ്യങ്ങൾക്കുള്ള മാസിക പുരോഗതി ട്രാക്കിംഗ്",
      },
    },
  },

  hi: {
    // Common
    loading: "लोड हो रहा है...",
    save: "सेव करें",
    cancel: "रद्द करें",
    edit: "संपादित करें",
    delete: "हटाएं",
    view: "देखें",
    create: "बनाएं",
    search: "खोजें",
    filter: "फिल्टर",
    back: "वापस",
    next: "अगला",
    previous: "पिछला",
    yes: "हां",
    no: "नहीं",

    nav: {
      home: "होम",
      records: "रिकॉर्ड",
      chat: "चैट",
      profile: "प्रोफ़ाइल",
    },

    chat: {
      welcome: "नमस्ते! मैं आपका स्वास्थ्य सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
      aiAssistant: "AI स्वास्थ्य सहायक",
      subtitle: "अपने स्वास्थ्य रिकॉर्ड या सामान्य स्वास्थ्य प्रश्नों के बारे में मुझसे पूछें",
      placeholder: "अपना स्वास्थ्य प्रश्न टाइप करें...",
    },

    // Navigation
    dashboard: "डैशबोर्ड",
    overview: "अवलोकन",
    workers: "श्रमिक",
    records: "स्वास्थ्य रिकॉर्ड",
    providers: "स्वास्थ्य प्रदाता",

    // Authentication
    signIn: "साइन इन",
    signOut: "साइन आउट",
    register: "रजिस्टर",
    email: "ईमेल पता",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    language: "पसंदीदा भाषा",
    noAccount: "खाता नहीं है?",
    registerHere: "यहाँ रजिस्टर करें",
    authError: "गलत ईमेल या पासवर्ड",
    signingIn: "साइन इन हो रहा है...",
    creatingAccount: "खाता बनाया जा रहा है...",

    // App Header
    appTitle: "हेल्थब्रिज केरल",
    appSubtitle: "प्रवासी श्रमिकों के लिए डिजिटल स्वास्थ्य रिकॉर्ड",
    sdgAligned: "SDG संरेखित",
    secureAccess: "सुरक्षित पहुंच",

    // Dashboard
    totalWorkers: "कुल श्रमिक",
    healthRecords: "स्वास्थ्य रिकॉर्ड",
    vaccinationRate: "टीकाकरण दर",
    screeningRate: "स्क्रीनिंग दर",
    registeredWorkers: "पंजीकृत प्रवासी श्रमिक",
    activeRecords: "सक्रिय स्वास्थ्य रिकॉर्ड",
    workersVaccinated: "टीकाकरण प्राप्त श्रमिक",
    screeningsCompleted: "पूर्ण स्वास्थ्य जांच",

    // SDG
    sdgAlignment: "सतत विकास लक्ष्य संरेखण",
    sdgDescription: "हमारा स्वास्थ्य रिकॉर्ड सिस्टम प्रवासी श्रमिकों के कल्याण के लिए कई UN SDG में योगदान देता है",
    recordsAligned: "रिकॉर्ड संरेखित",

    // Health Records
    createRecord: "स्वास्थ्य रिकॉर्ड बनाएं",
    newRecord: "नया रिकॉर्ड",
    recordDetails: "स्वास्थ्य रिकॉर्ड विवरण",
    recordType: "रिकॉर्ड प्रकार",
    diagnosis: "निदान",
    symptoms: "लक्षण",
    vitalSigns: "जीवन संकेत",
    medications: "दवाएं",
    clinicalNotes: "क्लिनिकल नोट्स",
    followUpRequired: "फॉलो-अप आवश्यक",
    followUpDate: "फॉलो-अप तारीख",

    // Record Types
    checkup: "नियमित जांच",
    vaccination: "टीकाकरण",
    treatment: "उपचार",
    emergency: "आपातकाल",
    screening: "स्वास्थ्य जांच",

    // Vitals
    bloodPressure: "रक्तचाप",
    temperature: "तापमान (°C)",
    heartRate: "हृदय गति (bpm)",
    weight: "वजन (kg)",
    height: "ऊंचाई (cm)",

    // Worker Information
    workerInfo: "श्रमिक जानकारी",
    workerId: "श्रमिक ID",
    fullName: "पूरा नाम",
    dateOfBirth: "जन्म तिथि",
    gender: "लिंग",
    nationality: "राष्ट्रीयता",
    currentAddress: "वर्तमान पता",
    emergencyContact: "आपातकालीन संपर्क",
    employmentDetails: "रोजगार विवरण",

    // System Features
    keyFeatures: "मुख्य विशेषताएं",
    healthcareServices: "स्वास्थ्य सेवाएं",
    multiLanguageSupport: "बहु-भाषा समर्थन (अंग्रेजी, मलयालम, हिंदी)",
    secureRecordManagement: "सुरक्षित स्वास्थ्य रिकॉर्ड प्रबंधन",
    sdgAlignedTracking: "SDG-संरेखित स्वास्थ्य सेवा ट्रैकिंग",
    mobileFirstDesign: "मोबाइल-फर्स्ट सुलभ डिज़ाइन",
    emergencyContactIntegration: "आपातकालीन संपर्क एकीकरण",
    regularScreenings: "नियमित स्वास्थ्य जांच",
    vaccinationTracking: "टीकाकरण ट्रैकिंग",
    emergencyRecords: "आपातकालीन चिकित्सा रिकॉर्ड",
    occupationalHealth: "व्यावसायिक स्वास्थ्य निगरानी",
    preventiveCare: "निवारक देखभाल कार्यक्रम",

    // Quick Actions
    quickActions: "त्वरित कार्य",
    createNewRecord: "नया रिकॉर्ड बनाएं",
    viewAllRecords: "सभी रिकॉर्ड देखें",
    manageRecords: "रिकॉर्ड प्रबंधित करें",

    // Messages
    noWorkersRegistered: "अभी तक कोई श्रमिक पंजीकृत नहीं",
    noRecordsAvailable: "कोई स्वास्थ्य रिकॉर्ड उपलब्ध नहीं",
    createFirstRecord: "पहला रिकॉर्ड बनाएं",
    noRecordsMatch: "आपके खोज मानदंड से कोई रिकॉर्ड मेल नहीं खाता",
    noRecordsFound: "कोई स्वास्थ्य रिकॉर्ड नहीं मिला",
    noAssignedPatients: "अभी तक कोई मरीज़ नियुक्त नहीं",
    noRecentActivity: "कोई हाल की गतिविधि नहीं",
    welcomeProvider: "आपके प्रदाता डैशबोर्ड में आपका स्वागत है",

    // Form Labels
    selectWorker: "श्रमिक चुनें",
    selectType: "प्रकार चुनें",
    addSymptom: "लक्षण जोड़ें",
    medicationName: "दवा का नाम",
    dosage: "खुराक",
    frequency: "आवृत्ति",
    duration: "अवधि",
    additionalNotes: "यात्रा के बारे में अतिरिक्त नोट्स...",

    // Errors and Success
    creatingRecord: "रिकॉर्ड बनाया जा रहा है...",
    createHealthRecord: "स्वास्थ्य रिकॉर्ड बनाएं",
    recordCreated: "स्वास्थ्य रिकॉर्ड सफलतापूर्वक बनाया गया",
    errorCreatingRecord: "स्वास्थ्य रिकॉर्ड बनाने में विफल",

    // Provider Dashboard
    providerDashboard: "प्रदाता डैशबोर्ड",
    myPatients: "मेरे मरीज़",
    recentRecords: "हाल के रिकॉर्ड",
    todaysAppointments: "आज की अपॉइंटमेंट्स",
    patientOverview: "मरीज़ अवलोकन",
    recordsCreated: "बनाए गए रिकॉर्ड",
    patientsServed: "सेवा प्रदान किए गए मरीज़",
    avgRecordsPerPatient: "औसत रिकॉर्ड/मरीज़",
    thisMonth: "इस महीने",
    thisWeek: "इस सप्ताह",
    today: "आज",

    // Provider Profile
    providerProfile: "प्रदाता प्रोफ़ाइल",
    specialization: "विशेषज्ञता",
    licenseNumber: "लाइसेंस नंबर",
    facility: "स्वास्थ्य सुविधा",
    verificationStatus: "सत्यापन स्थिति",
    verified: "सत्यापित",
    pending: "सत्यापन लंबित",

    // Patient Management
    patientManagement: "मरीज़ प्रबंधन",
    assignedPatients: "नियुक्त मरीज़",
    searchPatients: "मरीज़ खोजें...",
    viewPatientHistory: "मरीज़ का इतिहास देखें",
    createRecordFor: "रिकॉर्ड बनाएं",
    lastVisit: "अंतिम यात्रा",
    totalRecords: "कुल रिकॉर्ड",

    // Analytics
    analytics: "एनालिटिक्स",
    recordsByType: "प्रकार के अनुसार रिकॉर्ड",
    monthlyTrends: "मासिक रुझान",
    patientDistribution: "मरीज़ वितरण",

    // Quick Actions
    quickRecordCreation: "त्वरित रिकॉर्ड निर्माण",
    emergencyRecord: "आपातकालीन रिकॉर्ड",
    routineCheckup: "नियमित जांच",
    vaccinationRecord: "टीकाकरण रिकॉर्ड",

    // SDG Dashboard
    sdg: {
      dashboard: {
        title: "SDG प्रभाव डैशबोर्ड",
        subtitle: "प्रवासी श्रमिकों के स्वास्थ्य सेवा के लिए सतत विकास लक्ष्यों के संरेखण को ट्रैक करना",
      },
      metrics: {
        healthCoverage: "स्वास्थ्य कवरेज",
        preventiveCare: "निवारक देखभाल पहुंच",
        totalImpact: "कुल SDG प्रभाव",
        activeGoals: "सक्रिय SDG लक्ष्य",
        preventiveCareDesc: "निवारक स्वास्थ्य सेवाओं तक पहुंच",
        totalImpactDesc: "SDG के साथ संरेखित कुल स्वास्थ्य कार्य",
        activeGoalsDesc: "सक्रिय रूप से संबोधित किए जा रहे SDG लक्ष्य",
      },
      tabs: {
        overview: "अवलोकन",
        goals: "SDG लक्ष्य",
        equity: "स्वास्थ्य समानता",
        trends: "रुझान",
      },
      charts: {
        impactByGoal: "SDG लक्ष्य के अनुसार प्रभाव",
        impactByGoalDesc: "प्रत्येक सतत विकास लक्ष्य में योगदान देने वाली स्वास्थ्य गतिविधियां",
        goalDistribution: "SDG लक्ष्य वितरण",
        goalDistributionDesc: "SDG लक्ष्यों में स्वास्थ्य गतिविधियों का वितरण",
      },
      progress: {
        impact: "प्रभाव",
        actions: "कार्य",
      },
      equity: {
        title: "स्वास्थ्य समानता मेट्रिक्स",
        description: "प्रवासी श्रमिकों के लिए स्वास्थ्य सेवाओं तक समान पहुंच को मापना",
        healthcareAccess: "स्वास्थ्य सेवा पहुंच कवरेज",
        preventiveCare: "निवारक देखभाल पहुंच",
        vaccinationRate: "टीकाकरण कवरेज",
        workersServed: "सेवा प्रदान किए गए श्रमिक",
        emergencyVisits: "आपातकालीन यात्राएं",
      },
      trends: {
        title: "SDG प्रगति रुझान",
        description: "मुख्य सतत विकास लक्ष्यों के लिए मासिक प्रगति ट्रैकिंग",
      },
    },
  },
}

export type TranslationKey = keyof typeof translations.en
