"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n/context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BottomNavigation } from "@/components/mobile/bottom-navigation"
import { healthDataStore } from "@/lib/data-store"
import type { HealthMetrics, MigrantWorker, HealthRecord } from "@/lib/types"
import { Heart, FileText, Globe, Users, Activity, Shield, TrendingUp, MessageCircle, Plus } from "lucide-react"

export default function Dashboard() {
  const { user, isLoading } = useAuth()
  const { t, language } = useI18n()
  const router = useRouter()
  const [metrics, setMetrics] = useState<HealthMetrics | null>(null)
  const [workers, setWorkers] = useState<MigrantWorker[]>([])
  const [records, setRecords] = useState<HealthRecord[]>([])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth")
      return
    }

    if (user) {
      healthDataStore.initializeSampleData()
      setMetrics(healthDataStore.getHealthMetrics())
      setWorkers(healthDataStore.getWorkers())
      setRecords(healthDataStore.getHealthRecords())
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <Heart className="w-16 h-16 text-primary mx-auto animate-pulse" />
            <div className="absolute inset-0 w-16 h-16 border-4 border-primary/20 rounded-full animate-ping mx-auto"></div>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">Health Bridge Kerala</h2>
            <p className="text-muted-foreground">{t("loading")}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background pb-16" lang={language}>
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-xl">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-card-foreground">{t("appTitle")}</h1>
                <p className="text-xs text-muted-foreground">{user.name}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => router.push("/chat")} className="rounded-full">
              <MessageCircle className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6" />
              <h2 className="text-lg font-bold">Digital Health Excellence</h2>
            </div>
            <p className="text-primary-foreground/90 text-sm mb-4">
              Empowering migrant workers in Kerala with comprehensive healthcare management
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics?.totalWorkers || 0}</div>
                <div className="text-xs text-primary-foreground/80">Workers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics?.activeRecords || 0}</div>
                <div className="text-xs text-primary-foreground/80">Records</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics?.vaccinationRate.toFixed(0) || 0}%</div>
                <div className="text-xs text-primary-foreground/80">Vaccinated</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-card-foreground">{t("quickActions")}</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="cursor-pointer hover:bg-card/80 transition-colors" onClick={() => router.push("/records")}>
              <CardContent className="p-4 text-center">
                <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-card-foreground">{t("records")}</p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:bg-card/80 transition-colors" onClick={() => router.push("/chat")}>
              <CardContent className="p-4 text-center">
                <MessageCircle className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="text-sm font-medium text-card-foreground">AI Assistant</p>
              </CardContent>
            </Card>
            {user.role === "provider" && (
              <>
                <Card
                  className="cursor-pointer hover:bg-card/80 transition-colors"
                  onClick={() => router.push("/provider")}
                >
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                    <p className="text-sm font-medium text-card-foreground">Patients</p>
                  </CardContent>
                </Card>
                <Card className="cursor-pointer hover:bg-card/80 transition-colors">
                  <CardContent className="p-4 text-center">
                    <Plus className="w-8 h-8 text-chart-1 mx-auto mb-2" />
                    <p className="text-sm font-medium text-card-foreground">New Record</p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              SDG Alignment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { number: 3, title: "Good Health", progress: 85, color: "bg-emerald-500" },
              { number: 10, title: "Reduced Inequalities", progress: 68, color: "bg-violet-500" },
            ].map((goal) => (
              <div key={goal.number} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 ${goal.color} rounded text-white text-xs font-bold flex items-center justify-center`}
                    >
                      {goal.number}
                    </div>
                    <span className="text-sm font-medium text-card-foreground">{goal.title}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 ${goal.color} rounded-full transition-all duration-300`}
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => router.push("/sdg")} className="w-full mt-3">
              <TrendingUp className="w-4 h-4 mr-2" />
              View Full SDG Dashboard
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-5 h-5 text-secondary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {records.slice(0, 3).map((record) => (
              <div key={record.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground truncate">
                    {record.type} - {record.workerId}
                  </p>
                  <p className="text-xs text-muted-foreground">{new Date(record.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>

      <BottomNavigation />
    </div>
  )
}
