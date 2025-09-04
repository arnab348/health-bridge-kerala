"use client"

import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BottomNavigation } from "@/components/mobile/bottom-navigation"
import { LanguageSwitcher } from "@/components/language-switcher"
import { User, Settings, LogOut, Shield, Globe, Bell } from "lucide-react"

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { t } = useI18n()

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="px-4 py-4">
          <h1 className="text-lg font-bold text-card-foreground">{t("nav.profile")}</h1>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Profile Info */}
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold text-card-foreground mb-1">{user.name}</h2>
            <p className="text-sm text-muted-foreground capitalize mb-2">{user.role}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </CardContent>
        </Card>

        {/* Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-card-foreground">Settings</h3>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Language
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LanguageSwitcher />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Notifications</span>
                </div>
                <Button variant="ghost" size="sm">
                  Configure
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Privacy & Security</span>
                </div>
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start bg-transparent" onClick={() => {}}>
            <Settings className="w-4 h-4 mr-3" />
            App Settings
          </Button>

          <Button variant="destructive" className="w-full justify-start" onClick={logout}>
            <LogOut className="w-4 h-4 mr-3" />
            {t("signOut")}
          </Button>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}
