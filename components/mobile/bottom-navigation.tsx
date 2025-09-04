"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n/context"

const navigationItems = [
  { href: "/dashboard", icon: "🏠", labelKey: "nav.home" },
  { href: "/records", icon: "📋", labelKey: "nav.records" },
  { href: "/chat", icon: "💬", labelKey: "nav.chat" },
  { href: "/profile", icon: "👤", labelKey: "nav.profile" },
]

export function BottomNavigation() {
  const pathname = usePathname()
  const { t } = useI18n()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1",
                isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="text-xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium truncate">{t(item.labelKey)}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
