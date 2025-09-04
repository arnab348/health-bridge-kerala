"use client"

import { useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useLanguage } from "@/lib/i18n/context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LanguageSwitcher } from "@/components/language-switcher"
import {
  Heart,
  Globe,
  Users,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Languages,
  Lock,
  Smartphone,
  BarChart3,
  Star,
} from "lucide-react"

export default function LandingPage() {
  const { user, isLoading } = useAuth()
  const { t, language } = useLanguage()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <Heart className="w-16 h-16 text-primary mx-auto animate-pulse" />
            <div className="absolute inset-0 w-16 h-16 border-4 border-primary/20 rounded-full animate-ping mx-auto"></div>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">HealthBridge Kerala</h2>
            <p className="text-muted-foreground">{t("loading")}</p>
          </div>
        </div>
      </div>
    )
  }

  if (user) {
    return null
  }

  const features = [
    {
      icon: Languages,
      title: "Multi-Language Support",
      description: "Available in English, Malayalam, and Hindi for better accessibility",
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-950/50",
    },
    {
      icon: Lock,
      title: "Secure & Private",
      description: "Advanced encryption and privacy protection for sensitive health data",
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-950/50",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Optimized for smartphones and tablets with offline capabilities",
      color: "text-violet-600",
      bg: "bg-violet-50 dark:bg-violet-950/50",
    },
    {
      icon: BarChart3,
      title: "SDG Aligned",
      description: "Tracks progress towards UN Sustainable Development Goals",
      color: "text-rose-600",
      bg: "bg-rose-50 dark:bg-rose-950/50",
    },
  ]

  const benefits = [
    "Comprehensive health record management",
    "Emergency contact integration",
    "Vaccination tracking and reminders",
    "Regular health screening schedules",
    "Occupational health monitoring",
    "Multi-provider coordination",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5" lang={language}>
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl shadow-lg">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  HealthBridge Kerala
                </h1>
                <p className="text-xs text-muted-foreground font-medium">Digital Health Records</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Button variant="outline" onClick={() => router.push("/auth")}>
                Sign In
              </Button>
              <Button onClick={() => router.push("/auth")}>
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="gap-2 bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 text-emerald-700 border-emerald-200">
                    <Globe className="w-3 h-3" />
                    UN SDG Aligned Healthcare
                  </Badge>
                  <h1 className="text-4xl lg:text-6xl font-bold text-balance">
                    Digital Health Records for{" "}
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Migrant Workers
                    </span>
                  </h1>
                  <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                    Empowering migrant workers in Kerala with comprehensive healthcare management, multi-language
                    support, and alignment with UN Sustainable Development Goals for health equity.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" onClick={() => router.push("/auth")} className="shadow-lg">
                    <Heart className="w-5 h-5 mr-2" />
                    Start Your Health Journey
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => router.push("/auth")}>
                    Healthcare Provider Access
                  </Button>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Workers Protected</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">95%</div>
                    <div className="text-sm text-muted-foreground">Vaccination Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">3</div>
                    <div className="text-sm text-muted-foreground">Languages</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="relative z-10 bg-gradient-to-br from-card to-card/80 rounded-2xl p-8 shadow-2xl border">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Health Record System</h3>
                        <p className="text-sm text-muted-foreground">Secure & Comprehensive</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {benefits.slice(0, 3).map((benefit, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">System Status</span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-emerald-600 font-medium">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl transform rotate-6"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold">Comprehensive Healthcare Features</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built specifically for migrant workers with accessibility, security, and cultural sensitivity in mind
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className={`border-0 shadow-lg ${feature.bg} hover:shadow-xl transition-all duration-300`}
                >
                  <CardHeader className="pb-4">
                    <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-bold">
                    Healthcare That Understands Your{" "}
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Journey
                    </span>
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Designed specifically for migrant workers in Kerala, our platform bridges language barriers and
                    ensures equitable access to quality healthcare services.
                  </p>
                </div>
                <div className="grid gap-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Globe className="w-6 h-6 text-primary" />
                      SDG Alignment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">SDG 3: Good Health</span>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="h-2 bg-emerald-500 rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">SDG 10: Reduced Inequalities</span>
                        <span className="text-sm font-medium">72%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="h-2 bg-violet-500 rounded-full" style={{ width: "72%" }}></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Star className="w-6 h-6 text-yellow-500" />
                      Impact Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">500+</div>
                        <div className="text-sm text-muted-foreground">Lives Improved</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">95%</div>
                        <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="space-y-8 max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold">Ready to Transform Healthcare Access?</h2>
              <p className="text-xl text-primary-foreground/90">
                Join thousands of migrant workers and healthcare providers who trust HealthBridge Kerala for
                comprehensive, culturally-sensitive healthcare management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" onClick={() => router.push("/auth")} className="shadow-lg">
                  <Users className="w-5 h-5 mr-2" />
                  Register as Worker
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => router.push("/auth")}
                  className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Stethoscope className="w-5 h-5 mr-2" />
                  Healthcare Provider Portal
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold">HealthBridge Kerala</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering migrant workers with accessible, comprehensive healthcare management aligned with UN
                Sustainable Development Goals.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Multi-language Support</li>
                <li>Secure Health Records</li>
                <li>Emergency Contacts</li>
                <li>Vaccination Tracking</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">SDG Alignment</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>SDG 3: Good Health and Well-being</li>
                <li>SDG 8: Decent Work</li>
                <li>SDG 10: Reduced Inequalities</li>
                <li>SDG 16: Peace and Justice</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 HealthBridge Kerala. Built for migrant worker healthcare equity.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
