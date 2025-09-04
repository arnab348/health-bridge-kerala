"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { Heart, Loader2 } from "lucide-react"

interface LoginFormProps {
  onSuccess?: () => void
}

const translations = {
  en: {
    title: "Sign In",
    description: "Access your health records securely",
    email: "Email Address",
    password: "Password",
    language: "Preferred Language",
    signIn: "Sign In",
    noAccount: "Don't have an account?",
    register: "Register here",
    error: "Invalid email or password",
    loading: "Signing in...",
  },
  ml: {
    title: "സൈൻ ഇൻ",
    description: "നിങ്ങളുടെ ആരോഗ്യ രേഖകൾ സുരക്ഷിതമായി ആക്സസ് ചെയ്യുക",
    email: "ഇമെയിൽ വിലാസം",
    password: "പാസ്‌വേഡ്",
    language: "ഇഷ്ടപ്പെട്ട ഭാഷ",
    signIn: "സൈൻ ഇൻ",
    noAccount: "അക്കൗണ്ട് ഇല്ലേ?",
    register: "ഇവിടെ രജിസ്റ്റർ ചെയ്യുക",
    error: "തെറ്റായ ഇമെയിൽ അല്ലെങ്കിൽ പാസ്‌വേഡ്",
    loading: "സൈൻ ഇൻ ചെയ്യുന്നു...",
  },
  hi: {
    title: "साइन इन",
    description: "अपने स्वास्थ्य रिकॉर्ड सुरक्षित रूप से एक्सेस करें",
    email: "ईमेल पता",
    password: "पासवर्ड",
    language: "पसंदीदा भाषा",
    signIn: "साइन इन",
    noAccount: "खाता नहीं है?",
    register: "यहाँ रजिस्टर करें",
    error: "गलत ईमेल या पासवर्ड",
    loading: "साइन इन हो रहा है...",
  },
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [language, setLanguage] = useState<"en" | "ml" | "hi">("en")
  const [error, setError] = useState("")
  const { login, isLoading } = useAuth()

  const t = translations[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = await login(email, password)
    if (success) {
      onSuccess?.()
    } else {
      setError(t.error)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-lg mx-auto mb-4">
          <Heart className="w-6 h-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl">{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="language">{t.language}</Label>
            <Select value={language} onValueChange={(value: "en" | "ml" | "hi") => setLanguage(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ml">മലയാളം</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t.email}</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="example@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t.password}</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t.loading}
              </>
            ) : (
              t.signIn
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">{t.noAccount} </span>
          <Button variant="link" className="p-0 h-auto font-normal">
            {t.register}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
