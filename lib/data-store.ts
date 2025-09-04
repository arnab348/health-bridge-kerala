import type { User, MigrantWorker, HealthcareProvider, HealthRecord, HealthMetrics } from "./types"

class HealthDataStore {
  private storageKey = "health-records-data"

  private getData(): {
    users: User[]
    workers: MigrantWorker[]
    providers: HealthcareProvider[]
    records: HealthRecord[]
  } {
    if (typeof window === "undefined") {
      return { users: [], workers: [], providers: [], records: [] }
    }

    const data = localStorage.getItem(this.storageKey)
    return data ? JSON.parse(data) : { users: [], workers: [], providers: [], records: [] }
  }

  private saveData(data: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.storageKey, JSON.stringify(data))
    }
  }

  // User management
  createUser(user: Omit<User, "id" | "createdAt" | "updatedAt">): User {
    const data = this.getData()
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    data.users.push(newUser)
    this.saveData(data)
    return newUser
  }

  getUsers(): User[] {
    return this.getData().users
  }

  getUserById(id: string): User | undefined {
    return this.getData().users.find((user) => user.id === id)
  }

  // Worker management
  createWorker(worker: Omit<MigrantWorker, "id" | "createdAt" | "updatedAt">): MigrantWorker {
    const data = this.getData()
    const newWorker: MigrantWorker = {
      ...worker,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    data.workers.push(newWorker)
    data.users.push(newWorker)
    this.saveData(data)
    return newWorker
  }

  getWorkers(): MigrantWorker[] {
    return this.getData().workers
  }

  // Provider management
  createProvider(provider: Omit<HealthcareProvider, "id" | "createdAt" | "updatedAt">): HealthcareProvider {
    const data = this.getData()
    const newProvider: HealthcareProvider = {
      ...provider,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    data.providers.push(newProvider)
    data.users.push(newProvider)
    this.saveData(data)
    return newProvider
  }

  getProviders(): HealthcareProvider[] {
    return this.getData().providers
  }

  // Health record management
  createHealthRecord(record: Omit<HealthRecord, "id" | "createdAt" | "updatedAt">): HealthRecord {
    const data = this.getData()
    const newRecord: HealthRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    data.records.push(newRecord)
    this.saveData(data)
    return newRecord
  }

  getHealthRecords(): HealthRecord[] {
    return this.getData().records
  }

  getRecordsByWorkerId(workerId: string): HealthRecord[] {
    return this.getData().records.filter((record) => record.workerId === workerId)
  }

  // Analytics and metrics
  getHealthMetrics(): HealthMetrics {
    const data = this.getData()
    const totalWorkers = data.workers.length
    const activeRecords = data.records.length

    // Calculate vaccination rate
    const vaccinationRecords = data.records.filter((r) => r.type === "vaccination")
    const vaccinationRate = totalWorkers > 0 ? (vaccinationRecords.length / totalWorkers) * 100 : 0

    // Calculate screening compliance
    const screeningRecords = data.records.filter((r) => r.type === "screening")
    const screeningCompliance = totalWorkers > 0 ? (screeningRecords.length / totalWorkers) * 100 : 0

    // Count emergency visits
    const emergencyVisits = data.records.filter((r) => r.type === "emergency").length

    // Calculate SDG progress
    const sdgProgress: { [key: number]: number } = {}
    data.records.forEach((record) => {
      record.sdgAlignment.forEach((sdg) => {
        sdgProgress[sdg.goal] = (sdgProgress[sdg.goal] || 0) + 1
      })
    })

    return {
      totalWorkers,
      activeRecords,
      vaccinationRate,
      screeningCompliance,
      emergencyVisits,
      sdgProgress,
    }
  }

  // Provider-specific analytics
  getProviderMetrics(providerId: string): {
    recordsCreated: number
    patientsServed: number
    recordsThisMonth: number
    recordsThisWeek: number
    recordsToday: number
    avgRecordsPerPatient: number
    recordsByType: { [key: string]: number }
  } {
    const data = this.getData()
    const providerRecords = data.records.filter((r) => r.providerId === providerId)

    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const recordsThisMonth = providerRecords.filter((r) => new Date(r.createdAt) >= startOfMonth).length
    const recordsThisWeek = providerRecords.filter((r) => new Date(r.createdAt) >= startOfWeek).length
    const recordsToday = providerRecords.filter((r) => new Date(r.createdAt) >= startOfDay).length

    const uniquePatients = new Set(providerRecords.map((r) => r.workerId)).size
    const avgRecordsPerPatient = uniquePatients > 0 ? providerRecords.length / uniquePatients : 0

    const recordsByType: { [key: string]: number } = {}
    providerRecords.forEach((record) => {
      recordsByType[record.type] = (recordsByType[record.type] || 0) + 1
    })

    return {
      recordsCreated: providerRecords.length,
      patientsServed: uniquePatients,
      recordsThisMonth,
      recordsThisWeek,
      recordsToday,
      avgRecordsPerPatient,
      recordsByType,
    }
  }

  // Get patients assigned to a provider (based on records)
  getProviderPatients(providerId: string): MigrantWorker[] {
    const data = this.getData()
    const providerRecords = data.records.filter((r) => r.providerId === providerId)
    const patientIds = [...new Set(providerRecords.map((r) => r.workerId))]

    return data.workers.filter((worker) => patientIds.includes(worker.id))
  }

  // Get recent records for a provider
  getProviderRecentRecords(providerId: string, limit = 10): HealthRecord[] {
    const data = this.getData()
    return data.records
      .filter((r) => r.providerId === providerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  // Initialize with sample data
  initializeSampleData(): void {
    const data = this.getData()
    if (data.users.length === 0) {
      // Create sample migrant worker
      this.createWorker({
        name: "രാജേഷ് കുമാർ",
        email: "rajesh@example.com",
        phone: "+91 9876543210",
        role: "worker",
        language: "ml",
        workerId: "MW001",
        dateOfBirth: new Date("1985-06-15"),
        gender: "male",
        nationality: "Indian",
        currentAddress: "Kochi, Kerala",
        emergencyContact: {
          name: "സുനിത കുമാർ",
          phone: "+91 9876543211",
          relationship: "Wife",
        },
        employmentDetails: {
          employer: "Kerala Construction Ltd",
          jobType: "Construction Worker",
          workLocation: "Ernakulam",
          startDate: new Date("2023-01-15"),
        },
      })

      // Create sample healthcare provider
      this.createProvider({
        name: "Dr. Priya Nair",
        email: "priya.nair@hospital.com",
        phone: "+91 9876543212",
        role: "provider",
        language: "en",
        providerId: "HP001",
        specialization: "General Medicine",
        licenseNumber: "KL12345",
        facility: "Government General Hospital, Kochi",
        verified: true,
      })
    }
  }
}

export const healthDataStore = new HealthDataStore()
