"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { ProviderDashboard } from "@/components/provider/provider-dashboard"
import { CreateRecordForm } from "@/components/health-records/create-record-form"
import { RecordDetails } from "@/components/health-records/record-details"
import { healthDataStore } from "@/lib/data-store"
import type { HealthRecord } from "@/lib/types"

type ViewMode = "dashboard" | "create" | "details"

export default function ProviderPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [viewMode, setViewMode] = useState<ViewMode>("dashboard")
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null)
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | undefined>()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!user) {
    router.push("/auth")
    return null
  }

  if (user.role !== "provider") {
    router.push("/")
    return null
  }

  const handleCreateRecord = (workerId?: string) => {
    setSelectedWorkerId(workerId)
    setViewMode("create")
  }

  const handleViewRecord = (record: HealthRecord) => {
    setSelectedRecord(record)
    setViewMode("details")
  }

  const handleRecordCreated = (record: HealthRecord) => {
    setSelectedRecord(record)
    setViewMode("details")
  }

  const handleBackToDashboard = () => {
    setViewMode("dashboard")
    setSelectedRecord(null)
    setSelectedWorkerId(undefined)
  }

  const getWorkerById = (workerId: string) => {
    return healthDataStore.getWorkers().find((w) => w.id === workerId)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {viewMode === "dashboard" && (
          <ProviderDashboard onCreateRecord={handleCreateRecord} onViewRecord={handleViewRecord} />
        )}

        {viewMode === "create" && (
          <CreateRecordForm
            workerId={selectedWorkerId}
            onSuccess={handleRecordCreated}
            onCancel={handleBackToDashboard}
          />
        )}

        {viewMode === "details" && selectedRecord && (
          <RecordDetails
            record={selectedRecord}
            worker={getWorkerById(selectedRecord.workerId)!}
            onBack={handleBackToDashboard}
          />
        )}
      </div>
    </div>
  )
}
