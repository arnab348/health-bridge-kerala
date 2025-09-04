"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Heart, Target, TrendingUp, Globe, Award } from "lucide-react"
import { useLanguage } from "@/lib/i18n/context"
import { healthDataStore } from "@/lib/data-store"
import { useMemo } from "react"

const SDG_COLORS = {
  3: "#4C9F38", // Good Health and Well-being
  10: "#DD1367", // Reduced Inequalities
  1: "#E5243B", // No Poverty
  8: "#A21942", // Decent Work and Economic Growth
  16: "#00689D", // Peace, Justice and Strong Institutions
}

const SDG_GOALS = {
  1: { title: "No Poverty", description: "End poverty in all its forms everywhere" },
  3: { title: "Good Health and Well-being", description: "Ensure healthy lives and promote well-being for all" },
  8: { title: "Decent Work and Economic Growth", description: "Promote sustained, inclusive economic growth" },
  10: { title: "Reduced Inequalities", description: "Reduce inequality within and among countries" },
  16: { title: "Peace, Justice and Strong Institutions", description: "Promote peaceful and inclusive societies" },
}

export function SDGDashboard() {
  const { t } = useLanguage()

  const metrics = useMemo(() => healthDataStore.getHealthMetrics(), [])
  const records = useMemo(() => healthDataStore.getHealthRecords(), [])

  // Calculate SDG impact metrics
  const sdgImpactData = useMemo(() => {
    const impact = Object.entries(metrics.sdgProgress).map(([goal, count]) => ({
      goal: `SDG ${goal}`,
      count,
      title: SDG_GOALS[Number.parseInt(goal) as keyof typeof SDG_GOALS]?.title || `Goal ${goal}`,
      color: SDG_COLORS[Number.parseInt(goal) as keyof typeof SDG_COLORS] || "#666666",
    }))
    return impact.sort((a, b) => b.count - a.count)
  }, [metrics.sdgProgress])

  // Calculate health equity metrics
  const equityMetrics = useMemo(() => {
    const workers = healthDataStore.getWorkers()
    const totalWorkers = workers.length
    const workersWithRecords = new Set(records.map((r) => r.workerId)).size
    const coverageRate = totalWorkers > 0 ? (workersWithRecords / totalWorkers) * 100 : 0

    // Calculate access to preventive care
    const preventiveRecords = records.filter((r) => r.type === "screening" || r.type === "vaccination")
    const preventiveCoverage = totalWorkers > 0 ? (preventiveRecords.length / totalWorkers) * 100 : 0

    return {
      coverageRate,
      preventiveCoverage,
      totalWorkers,
      workersWithRecords,
    }
  }, [records])

  // Monthly SDG progress data
  const monthlyProgress = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    return months.map((month, index) => ({
      month,
      sdg3: Math.floor(Math.random() * 50) + 20 + index * 5,
      sdg10: Math.floor(Math.random() * 30) + 15 + index * 3,
    }))
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Globe className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t("sdg.dashboard.title")}</h1>
          <p className="text-gray-600">{t("sdg.dashboard.subtitle")}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("sdg.metrics.healthCoverage")}</CardTitle>
            <Heart className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{equityMetrics.coverageRate.toFixed(1)}%</div>
            <p className="text-xs text-gray-600">
              {equityMetrics.workersWithRecords} of {equityMetrics.totalWorkers} workers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("sdg.metrics.preventiveCare")}</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{equityMetrics.preventiveCoverage.toFixed(1)}%</div>
            <p className="text-xs text-gray-600">{t("sdg.metrics.preventiveCareDesc")}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("sdg.metrics.totalImpact")}</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {Object.values(metrics.sdgProgress).reduce((a, b) => a + b, 0)}
            </div>
            <p className="text-xs text-gray-600">{t("sdg.metrics.totalImpactDesc")}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("sdg.metrics.activeGoals")}</CardTitle>
            <Award className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{Object.keys(metrics.sdgProgress).length}</div>
            <p className="text-xs text-gray-600">{t("sdg.metrics.activeGoalsDesc")}</p>
          </CardContent>
        </Card>
      </div>

      {/* SDG Progress Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">{t("sdg.tabs.overview")}</TabsTrigger>
          <TabsTrigger value="goals">{t("sdg.tabs.goals")}</TabsTrigger>
          <TabsTrigger value="equity">{t("sdg.tabs.equity")}</TabsTrigger>
          <TabsTrigger value="trends">{t("sdg.tabs.trends")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("sdg.charts.impactByGoal")}</CardTitle>
                <CardDescription>{t("sdg.charts.impactByGoalDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sdgImpactData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="goal" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("sdg.charts.goalDistribution")}</CardTitle>
                <CardDescription>{t("sdg.charts.goalDistributionDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={sdgImpactData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                      label={({ goal, count }) => `${goal}: ${count}`}
                    >
                      {sdgImpactData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(SDG_GOALS).map(([goalNum, goal]) => {
              const progress = metrics.sdgProgress[Number.parseInt(goalNum)] || 0
              const maxProgress = Math.max(...Object.values(metrics.sdgProgress), 1)
              const percentage = (progress / maxProgress) * 100

              return (
                <Card key={goalNum}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        style={{
                          backgroundColor: SDG_COLORS[Number.parseInt(goalNum) as keyof typeof SDG_COLORS],
                          color: "white",
                          borderColor: SDG_COLORS[Number.parseInt(goalNum) as keyof typeof SDG_COLORS],
                        }}
                      >
                        SDG {goalNum}
                      </Badge>
                      <div>
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                        <CardDescription className="text-sm">{goal.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t("sdg.progress.impact")}</span>
                        <span className="font-medium">
                          {progress} {t("sdg.progress.actions")}
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="equity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("sdg.equity.title")}</CardTitle>
              <CardDescription>{t("sdg.equity.description")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t("sdg.equity.healthcareAccess")}</span>
                    <span className="font-medium">{equityMetrics.coverageRate.toFixed(1)}%</span>
                  </div>
                  <Progress value={equityMetrics.coverageRate} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t("sdg.equity.preventiveCare")}</span>
                    <span className="font-medium">{equityMetrics.preventiveCoverage.toFixed(1)}%</span>
                  </div>
                  <Progress value={equityMetrics.preventiveCoverage} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t("sdg.equity.vaccinationRate")}</span>
                    <span className="font-medium">{metrics.vaccinationRate.toFixed(1)}%</span>
                  </div>
                  <Progress value={metrics.vaccinationRate} className="h-3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{equityMetrics.workersWithRecords}</div>
                  <div className="text-sm text-gray-600">{t("sdg.equity.workersServed")}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{metrics.emergencyVisits}</div>
                  <div className="text-sm text-gray-600">{t("sdg.equity.emergencyVisits")}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("sdg.trends.title")}</CardTitle>
              <CardDescription>{t("sdg.trends.description")}</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyProgress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sdg3" fill="#4C9F38" name="SDG 3: Health" />
                  <Bar dataKey="sdg10" fill="#DD1367" name="SDG 10: Equality" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
