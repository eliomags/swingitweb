'use client'

import { useAppStore } from '@/lib/store'
import { LogoMark } from '@/components/logo'
import { DiscoverView } from './discover-view'
import { ChatsView } from './chats-view'
import { TripsView } from './trips-view'
import { ProfileView } from './profile-view'
import { FriendsView } from './friends-view'
import { Compass, MessageCircle, Plane, User, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

export function AppShell() {
  const { activeTab, setActiveTab, chats, currentUser } = useAppStore()
  
  const unreadCount = chats.reduce((acc, chat) => {
    return acc + chat.messages.filter(m => !m.read && m.senderId !== currentUser?.id).length
  }, 0)

  const tabs = [
    { id: 'discover' as const, icon: Compass, label: 'Discover' },
    { id: 'friends' as const, icon: Users, label: 'Friends' },
    { id: 'chats' as const, icon: MessageCircle, label: 'Chats', badge: unreadCount },
    { id: 'trips' as const, icon: Plane, label: 'Trips' },
    { id: 'profile' as const, icon: User, label: 'Profile' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <LogoMark size={32} />
        <h1 className="text-lg font-light tracking-widest uppercase text-foreground">
          {activeTab}
        </h1>
        <div className="w-8" />
      </header>

      {/* Content */}
      <main className="flex-1 overflow-hidden">
        {activeTab === 'discover' && <DiscoverView />}
        {activeTab === 'friends' && <FriendsView />}
        {activeTab === 'chats' && <ChatsView />}
        {activeTab === 'trips' && <TripsView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border/50 px-2 pb-safe">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 py-3 px-4 transition-colors relative",
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-wider">{tab.label}</span>
              {tab.badge && tab.badge > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
