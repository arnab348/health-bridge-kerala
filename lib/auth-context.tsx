"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { healthDataStore } from "./data-store"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (userData: RegisterData) => Promise<boolean>
  isLoading: boolean
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  role: "worker" | "provider"
  language: "en" | "ml" | "hi"
  // Worker-specific fields
  dateOfBirth?: Date
  gender?: "male" | "female" | "other"
  nationality?: string
  currentAddress?: string
  emergencyContact?: {
    name: string
    phone: string
    relationship: string
  }
  employmentDetails?: {
    employer: string
    jobType: string
    workLocation: string
    startDate: Date
  }
  // Provider-specific fields
  specialization?: string
  licenseNumber?: string
  facility?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("health-records-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate authentication - in real app, this would validate against backend
    const users = healthDataStore.getUsers()
    const foundUser = users.find((u) => u.email === email)

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("health-records-user", JSON.stringify(foundUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("health-records-user")
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true)

    try {
      if (userData.role === "worker") {
        const worker = healthDataStore.createWorker({
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          role: "worker",
          language: userData.language,
          workerId: `MW${Date.now().toString().slice(-6)}`,
          dateOfBirth: userData.dateOfBirth!,
          gender: userData.gender!,
          nationality: userData.nationality!,
          currentAddress: userData.currentAddress!,
          emergencyContact: userData.emergencyContact!,
          employmentDetails: userData.employmentDetails!,
        })
        setUser(worker)
        localStorage.setItem("health-records-user", JSON.stringify(worker))
      } else if (userData.role === "provider") {
        const provider = healthDataStore.createProvider({
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          role: "provider",
          language: userData.language,
          providerId: `HP${Date.now().toString().slice(-6)}`,
          specialization: userData.specialization!,
          licenseNumber: userData.licenseNumber!,
          facility: userData.facility!,
          verified: false,
        })
        setUser(provider)
        localStorage.setItem("health-records-user", JSON.stringify(provider))
      }

      setIsLoading(false)
      return true
    } catch (error) {
      setIsLoading(false)
      return false
    }
  }

  return <AuthContext.Provider value={{ user, login, logout, register, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
