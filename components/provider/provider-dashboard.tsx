"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n/context"
import { healthDataStore } from "@/lib/data-store"
import type { MigrantWorker, HealthRecord, HealthcareProvider } from "@/lib/types"
import {
  Users,
  FileText,
  TrendingUp,
  Calendar,
  Stethoscope,
  Plus,
  Eye,
  Activity,
  Clock,
  BarChart3,
  User,
} from "lucide-react"

interface ProviderDashboardProps {
  onCreateRecord?: (workerId?: string) => void
  onViewRecord?: (record: HealthRecord) => void
}

export function ProviderDashboard({ onCreateRecord, onViewRecord }: ProviderDashboardProps) {
  const { user } = useAuth()
  const { t, language } = useI18n()
  const [metrics, setMetrics] = useState<any>(null)
  const [patients, setPatients] = useState<MigrantWorker[]>([])
  const [recentRecords, setRecentRecords] = useState<HealthRecord[]>([])

  useEffect(() => {
    if (user && user.role === "provider") {
      const providerMetrics = healthDataStore.getProviderMetrics(user.id)
      const providerPatients = healthDataStore.getProviderPatients(user.id)
      const providerRecentRecords = healthDataStore.getProviderRecentRecords(user.id, 5)

      setMetrics(providerMetrics)
      setPatients(providerPatients)
      setRecentRecords(providerRecentRecords)
    }
  }, [user])

  if (!user || user.role !== "provider") {
    return null
  }

  const provider = user as HealthcareProvider

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString(language === "en" ? "en-US" : language === "ml" ? "ml-IN" : "hi-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getPatientById = (workerId: string) => {
    return patients.find((p) => p.id === workerId)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "destructive"
      case "vaccination":
        return "default"
      case "treatment":
        return "secondary"
      case "screening":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6" lang={language}>
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t("providerDashboard")}</h1>
          <p className="text-muted-foreground">
            {t("welcomeProvider")}, {provider.name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={provider.verified ? "default" : "secondary"}>
            {provider.verified ? t("verified") : t("pending")}
          </Badge>
        </div>
      </div>

      {/* Provider Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            {t("providerProfile")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm font-medium">{t("specialization")}</p>
              <p className="text-sm text-muted-foreground">{provider.specialization}</p>
            </div>
            <div>
              <p className="text-sm font-medium">{t("licenseNumber")}</p>
              <p className="text-sm text-muted-foreground">{provider.licenseNumber}</p>
            </div>
            <div>
              <p className="text-sm font-medium">{t("facility")}</p>
              <p className="text-sm text-muted-foreground">{provider.facility}</p>
            </div>
            <div>
              <p className="text-sm font-medium">{t("verificationStatus")}</p>
              <Badge variant={provider.verified ? "default" : "secondary"} className="mt-1">
                {provider.verified ? t("verified") : t("pending")}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("recordsCreated")}</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics?.recordsCreated || 0}</div>
            <p className="text-xs text-muted-foreground">
              {t("thisMonth")}: {metrics?.recordsThisMonth || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("patientsServed")}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics?.patientsServed || 0}</div>
            <p className="text-xs text-muted-foreground">
              {t("totalRecords")}: {metrics?.recordsCreated || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("thisWeek")}</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics?.recordsThisWeek || 0}</div>
            <p className="text-xs text-muted-foreground">
              {t("today")}: {metrics?.recordsToday || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("avgRecordsPerPatient")}</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics?.avgRecordsPerPatient?.toFixed(1) || 0}</div>
            <p className="text-xs text-muted-foreground">Per patient average</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            {t("quickRecordCreation")}
          </CardTitle>
          <CardDescription>Create common types of health records quickly</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 bg-transparent"
              onClick={() => onCreateRecord?.()}
            >
              <Stethoscope className="w-6 h-6" />
              <span>{t("routineCheckup")}</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 border-red-200 hover:bg-red-50 bg-transparent"
              onClick={() => onCreateRecord?.()}
            >
              <Activity className="w-6 h-6 text-red-500" />
              <span>{t("emergencyRecord")}</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 border-green-200 hover:bg-green-50 bg-transparent"
              onClick={() => onCreateRecord?.()}
            >
              <Plus className="w-6 h-6 text-green-500" />
              <span>{t("vaccinationRecord")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="patients" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="patients">{t("myPatients")}</TabsTrigger>
          <TabsTrigger value="recent">{t("recentRecords")}</TabsTrigger>
          <TabsTrigger value="analytics">{t("analytics")}</TabsTrigger>
        </TabsList>

        <TabsContent value="patients" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                {t("assignedPatients")}
              </CardTitle>
              <CardDescription>Patients you have provided care for</CardDescription>
            </CardHeader>
            <CardContent>
              {patients.length > 0 ? (
                <div className="space-y-4">
                  {patients.map((patient) => {
                    const patientRecords = recentRecords.filter((r) => r.workerId === patient.id)
                    const lastRecord = patientRecords[0]

                    return (
                      <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium">{patient.name}</h3>
                            <Badge variant="outline">{patient.workerId}</Badge>
                            <Badge variant="secondary">{patient.language.toUpperCase()}</Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                            <p>{patient.employmentDetails.jobType}</p>
                            <p>
                              {t("totalRecords")}: {patientRecords.length}
                            </p>
                            <p>
                              {t("lastVisit")}: {lastRecord ? formatDate(lastRecord.date) : "Never"}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => onCreateRecord?.(patient.id)}>
                            <Plus className="w-4 h-4 mr-2" />
                            {t("createRecordFor")}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              /* Navigate to patient history */
                            }}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            {t("viewPatientHistory")}
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">{t("noAssignedPatients")}</p>
                  <Button onClick={() => onCreateRecord?.()}>
                    <Plus className="w-4 h-4 mr-2" />
                    {t("createNewRecord")}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {t("recentRecords")}
              </CardTitle>
              <CardDescription>Your most recent patient interactions</CardDescription>
            </CardHeader>
            <CardContent>
              {recentRecords.length > 0 ? (
                <div className="space-y-4">
                  {recentRecords.map((record) => {
                    const patient = getPatientById(record.workerId)

                    return (
                      <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant={getTypeColor(record.type)} className="capitalize">
                              {record.type}
                            </Badge>
                            <span className="font-medium">{patient?.name || "Unknown Patient"}</span>
                            <span className="text-sm text-muted-foreground">{formatDate(record.date)}</span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {record.notes || "No notes available"}
                          </p>
                          {record.diagnosis && (
                            <p className="text-sm text-muted-foreground mt-1">
                              <strong>{t("diagnosis")}:</strong> {record.diagnosis}
                            </p>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => onViewRecord?.(record)}>
                          <Eye className="w-4 h-4 mr-2" />
                          {t("view")}
                        </Button>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">{t("noRecentActivity")}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  {t("recordsByType")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {metrics?.recordsByType && Object.keys(metrics.recordsByType).length > 0 ? (
                  <div className="space-y-3">
                    {Object.entries(metrics.recordsByType).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant={getTypeColor(type)} className="capitalize">
                            {type}
                          </Badge>
                        </div>
                        <span className="font-medium">{count as number}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No data available</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("monthlyTrends")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("thisMonth")}</span>
                    <span className="font-medium">{metrics?.recordsThisMonth || 0} records</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("thisWeek")}</span>
                    <span className="font-medium">{metrics?.recordsThisWeek || 0} records</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("today")}</span>
                    <span className="font-medium">{metrics?.recordsToday || 0} records</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
