export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: "worker" | "provider" | "admin"
  language: "en" | "ml" | "hi"
  createdAt: Date
  updatedAt: Date
}

export interface MigrantWorker extends User {
  role: "worker"
  workerId: string
  dateOfBirth: Date
  gender: "male" | "female" | "other"
  nationality: string
  currentAddress: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  employmentDetails: {
    employer: string
    jobType: string
    workLocation: string
    startDate: Date
  }
}

export interface HealthcareProvider extends User {
  role: "provider"
  providerId: string
  specialization: string
  licenseNumber: string
  facility: string
  verified: boolean
}

export interface HealthRecord {
  id: string
  workerId: string
  providerId?: string
  type: "checkup" | "vaccination" | "treatment" | "emergency" | "screening"
  date: Date
  diagnosis?: string
  symptoms: string[]
  medications: Medication[]
  vitals: {
    bloodPressure?: string
    temperature?: number
    heartRate?: number
    weight?: number
    height?: number
  }
  notes: string
  followUpRequired: boolean
  followUpDate?: Date
  attachments: string[]
  sdgAlignment: SDGAlignment[]
  createdAt: Date
  updatedAt: Date
}

export interface Medication {
  name: string
  dosage: string
  frequency: string
  duration: string
  prescribedBy: string
}

export interface SDGAlignment {
  goal: number
  target: string
  indicator: string
  description: string
}

export interface HealthMetrics {
  totalWorkers: number
  activeRecords: number
  vaccinationRate: number
  screeningCompliance: number
  emergencyVisits: number
  sdgProgress: {
    [key: number]: number
  }
}
