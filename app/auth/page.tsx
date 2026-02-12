"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const router = useRouter()

  const handleAuthSuccess = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Health Bridge Kerala</h1>
          <p className="text-muted-foreground">Digital Health Records for Migrant Workers</p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="flex bg-muted rounded-lg p-1">
            <Button variant={isLogin ? "default" : "ghost"} onClick={() => setIsLogin(true)} className="rounded-md">
              Sign In
            </Button>
            <Button variant={!isLogin ? "default" : "ghost"} onClick={() => setIsLogin(false)} className="rounded-md">
              Register
            </Button>
          </div>
        </div>

        {isLogin ? <LoginForm onSuccess={handleAuthSuccess} /> : <RegisterForm onSuccess={handleAuthSuccess} />}
      </div>
    </div>
  )
}
