"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"

export function BackButton() {
  const router = useRouter()
  const { t } = useI18n()

  const handleBack = () => {
    console.log("[v0] Back button clicked")
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back()
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleBack}
      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
    >
      <span>←</span>
      <span className="text-sm font-medium">{t("nav.back")}</span>
    </Button>
  )
}
