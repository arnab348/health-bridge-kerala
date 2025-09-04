"use client"

import { SimpleChat } from "@/components/simple-chat"

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="flex-1">
        <SimpleChat />
      </div>

      {/* Simple Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
          <a href="/dashboard" className="flex flex-col items-center p-2 text-muted-foreground hover:text-foreground">
            <span className="text-lg mb-1">🏠</span>
            <span className="text-xs">Home</span>
          </a>
          <a href="/records" className="flex flex-col items-center p-2 text-muted-foreground hover:text-foreground">
            <span className="text-lg mb-1">📋</span>
            <span className="text-xs">Records</span>
          </a>
          <a href="/chat" className="flex flex-col items-center p-2 text-primary">
            <span className="text-lg mb-1">💬</span>
            <span className="text-xs">Chat</span>
          </a>
          <a href="/profile" className="flex flex-col items-center p-2 text-muted-foreground hover:text-foreground">
            <span className="text-lg mb-1">👤</span>
            <span className="text-xs">Profile</span>
          </a>
        </div>
      </div>
    </div>
  )
}
