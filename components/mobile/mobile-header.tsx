"use client"

import { BackButton } from "./back-button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { usePathname } from "next/navigation"

export function MobileHeader() {
  const pathname = usePathname()

  // Don't show back button on main pages
  const hideBackButton = ["/", "/dashboard", "/auth"].includes(pathname)

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between p-4 max-w-md mx-auto">
        <div className="flex items-center gap-2">{!hideBackButton && <BackButton />}</div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  )
}
