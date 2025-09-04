"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { CreateRecordForm } from "@/components/health-records/create-record-form"
import { RecordDetails } from "@/components/health-records/record-details"
import { RecordsList } from "@/components/health-records/records-list"
import { healthDataStore } from "@/lib/data-store"
import type { HealthRecord } from "@/lib/types"

type ViewMode = "list" | "create" | "details"

export default function RecordsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null)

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

  // Only healthcare providers and admins can access this page
  if (user.role === "worker") {
    router.push("/")
    return null
  }

  const handleCreateRecord = () => {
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

  const handleBackToList = () => {
    setViewMode("list")
    setSelectedRecord(null)
  }

  const getWorkerById = (workerId: string) => {
    return healthDataStore.getWorkers().find((w) => w.id === workerId)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {viewMode === "list" && <RecordsList onCreateRecord={handleCreateRecord} onViewRecord={handleViewRecord} />}

        {viewMode === "create" && <CreateRecordForm onSuccess={handleRecordCreated} onCancel={handleBackToList} />}

        {viewMode === "details" && selectedRecord && (
          <RecordDetails
            record={selectedRecord}
            worker={getWorkerById(selectedRecord.workerId)!}
            onBack={handleBackToList}
          />
        )}
      </div>
    </div>
  )
}
