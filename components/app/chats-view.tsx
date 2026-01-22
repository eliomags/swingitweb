'use client'

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { useAppStore } from '@/lib/store'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronLeft, Send, MessageCircle, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Chat, CoupleProfile } from '@/lib/types'
import { demoCouple1, demoCouple2, demoCouple3 } from '@/lib/demo-data'

// All demo couples for lookup
const demoCouples = [demoCouple1, demoCouple2, demoCouple3]

export function ChatsView() {
  const { chats, currentUser, couples, pendingChatId, clearPendingChat } = useAppStore()
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const allCouples = useMemo(() => {
    const result: CoupleProfile[] = [...demoCouples, ...couples]
    if (currentUser) {
      result.push(currentUser)
    }
    return result
  }, [currentUser, couples])
  
  // Auto-select pending chat when navigated from another screen
  useEffect(() => {
    if (pendingChatId) {
      const chat = chats.find(c => c.id === pendingChatId)
      if (chat) {
        setSelectedChat(chat)
      }
      clearPendingChat()
    }
  }, [pendingChatId, chats, clearPendingChat])
  
  const getOtherCouples = useCallback((chat: Chat): CoupleProfile[] => {
    const otherIds = chat.participants.filter(p => p !== currentUser?.id)
    return otherIds.map(id => allCouples.find(c => c.id === id)).filter(Boolean) as CoupleProfile[]
  }, [currentUser?.id, allCouples])

  const getChatName = (chat: Chat): string => {
    const others = getOtherCouples(chat)
    if (others.length === 0) return 'Unknown'
    if (chat.isGroup && others.length > 1) {
      return others.map(c => `${c.partner1.name} & ${c.partner2.name}`).join(', ')
    }
    return `${others[0].partner1.name} & ${others[0].partner2.name}`
  }

  if (selectedChat) {
    const otherCouples = getOtherCouples(selectedChat)
    return (
<ChatConversation
        chat={selectedChat}
        otherCouples={otherCouples}
        allCouples={allCouples}
        onBack={() => setSelectedChat(null)}
      />
    )
  }

  // Sort chats by most recent message
  const sortedChats = [...chats].sort((a, b) => {
    const aTime = a.lastMessage?.timestamp || a.createdAt
    const bTime = b.lastMessage?.timestamp || b.createdAt
    return new Date(bTime).getTime() - new Date(aTime).getTime()
  })

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-4">
      <div className="max-w-md mx-auto">
        {chats.length === 0 ? (
          <div className="text-center py-16">
            <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground font-light">No conversations yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start chatting by messaging a couple from Discover
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {sortedChats.map((chat) => {
              const otherCouples = getOtherCouples(chat)
              if (otherCouples.length === 0) return null
              
              const unread = chat.messages.filter(
                m => !m.read && m.senderId !== currentUser?.id
              ).length
              
              const isGroup = chat.isGroup || otherCouples.length > 1
              
              return (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors text-left"
                >
                  {/* Avatar(s) */}
                  <div className="relative flex -space-x-3">
                    {isGroup ? (
                      // Group chat avatars - show up to 3
                      <>
                        {otherCouples.slice(0, 2).map((couple, i) => (
                          <Avatar key={couple.id} className="w-10 h-10 border-2 border-background">
                            <AvatarImage src={couple.partner1.images[0] || "/placeholder.svg"} />
                            <AvatarFallback>{couple.partner1.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                        {otherCouples.length > 2 && (
                          <div className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-medium text-muted-foreground">
                            +{otherCouples.length - 2}
                          </div>
                        )}
                      </>
                    ) : (
                      // Direct chat avatars
                      <>
                        <Avatar className="w-12 h-12 border-2 border-background">
                          <AvatarImage src={otherCouples[0].partner1.images[0] || "/placeholder.svg"} />
                          <AvatarFallback>{otherCouples[0].partner1.name[0]}</AvatarFallback>
                        </Avatar>
                        <Avatar className="w-12 h-12 border-2 border-background">
                          <AvatarImage src={otherCouples[0].partner2.images[0] || "/placeholder.svg"} />
                          <AvatarFallback>{otherCouples[0].partner2.name[0]}</AvatarFallback>
                        </Avatar>
                      </>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        {isGroup && <Users className="w-4 h-4 text-primary shrink-0" />}
                        <p className="font-medium truncate">
                          {isGroup 
                            ? `Trip Planning (${otherCouples.length + 1} couples)`
                            : getChatName(chat)
                          }
                        </p>
                      </div>
                      {chat.lastMessage && (
                        <span className="text-xs text-muted-foreground shrink-0 ml-2">
                          {formatTime(chat.lastMessage.timestamp)}
                        </span>
                      )}
                    </div>
                    <p className={cn(
                      "text-sm truncate",
                      unread > 0 ? "text-foreground font-medium" : "text-muted-foreground"
                    )}>
                      {chat.lastMessage ? (
                        isGroup ? (
                          <>
                            <span className="font-medium">
                              {getSenderName(chat.lastMessage.senderId, currentUser?.id, allCouples)}:
                            </span>{' '}
                            {chat.lastMessage.content}
                          </>
                        ) : (
                          chat.lastMessage.content
                        )
                      ) : (
                        'Start a conversation'
                      )}
                    </p>
                  </div>
                  
                  {unread > 0 && (
                    <span className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center shrink-0">
                      {unread}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function getSenderName(senderId: string, currentUserId?: string, allCouples: CoupleProfile[]): string {
  if (senderId === currentUserId) return 'You'
  const couple = allCouples.find(c => c.id === senderId)
  if (couple) return couple.partner1.name
  return 'Unknown'
}

function ChatConversation({ 
  chat, 
  otherCouples,
  allCouples, 
  onBack 
}: { 
  chat: Chat
  otherCouples: CoupleProfile[]
  allCouples: CoupleProfile[]
  onBack: () => void
}) {
  const { sendMessage, markAsRead, currentUser } = useAppStore()
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const isGroup = chat.isGroup || otherCouples.length > 1

  useEffect(() => {
    markAsRead(chat.id)
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat.id, chat.messages.length, markAsRead])

  const handleSend = () => {
    if (!message.trim()) return
    sendMessage(chat.id, message.trim())
    setMessage('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const getChatTitle = () => {
    if (isGroup) {
      return `Trip Planning (${otherCouples.length + 1} couples)`
    }
    return `${otherCouples[0]?.partner1.name} & ${otherCouples[0]?.partner2.name}`
  }

  const getChatSubtitle = () => {
    if (isGroup) {
      return otherCouples.map(c => `${c.partner1.name} & ${c.partner2.name}`).join(', ')
    }
    return `${otherCouples[0]?.location.city}, ${otherCouples[0]?.location.state}`
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        {/* Avatars */}
        <div className="flex -space-x-2">
          {isGroup ? (
            otherCouples.slice(0, 3).map((couple) => (
              <Avatar key={couple.id} className="w-9 h-9 border-2 border-background">
                <AvatarImage src={couple.partner1.images[0] || "/placeholder.svg"} />
                <AvatarFallback>{couple.partner1.name[0]}</AvatarFallback>
              </Avatar>
            ))
          ) : otherCouples[0] && (
            <>
              <Avatar className="w-9 h-9 border-2 border-background">
                <AvatarImage src={otherCouples[0].partner1.images[0] || "/placeholder.svg"} />
                <AvatarFallback>{otherCouples[0].partner1.name[0]}</AvatarFallback>
              </Avatar>
              <Avatar className="w-9 h-9 border-2 border-background">
                <AvatarImage src={otherCouples[0].partner2.images[0] || "/placeholder.svg"} />
                <AvatarFallback>{otherCouples[0].partner2.name[0]}</AvatarFallback>
              </Avatar>
            </>
          )}
        </div>
        
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {isGroup && <Users className="w-4 h-4 text-primary shrink-0" />}
            <p className="font-medium text-sm truncate">{getChatTitle()}</p>
          </div>
          <p className="text-xs text-muted-foreground truncate">{getChatSubtitle()}</p>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chat.messages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">
              {isGroup 
                ? 'Start planning your trip together!'
                : `Start your conversation with ${otherCouples[0]?.partner1.name} & ${otherCouples[0]?.partner2.name}`
              }
            </p>
          </div>
        )}
        
        {chat.messages.map((msg) => {
          const isOwn = msg.senderId === currentUser?.id
          const senderCouple = otherCouples.find(c => c.id === msg.senderId)
          
          return (
            <div
              key={msg.id}
              className={cn(
                "flex",
                isOwn ? "justify-end" : "justify-start"
              )}
            >
              <div className={cn("flex items-end gap-2 max-w-[80%]", isOwn && "flex-row-reverse")}>
                {!isOwn && isGroup && senderCouple && (
                  <Avatar className="w-6 h-6 shrink-0">
                    <AvatarImage src={senderCouple.partner1.images[0] || "/placeholder.svg"} />
                    <AvatarFallback className="text-xs">{senderCouple.partner1.name[0]}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "px-4 py-3 rounded-2xl",
                    isOwn
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-secondary text-secondary-foreground rounded-bl-sm"
                  )}
                >
                  {!isOwn && isGroup && senderCouple && (
                    <p className="text-xs font-medium mb-1 text-primary">
                      {senderCouple.partner1.name} & {senderCouple.partner2.name}
                    </p>
                  )}
                  <p className="text-sm font-light">{msg.content}</p>
                  <p className={cn(
                    "text-[10px] mt-1",
                    isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input */}
      <div className="p-4 border-t border-border/50 mb-16">
        <div className="flex items-center gap-2 max-w-md mx-auto">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 h-12 bg-input"
          />
          <Button
            onClick={handleSend}
            disabled={!message.trim()}
            size="icon"
            className="h-12 w-12"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function formatTime(timestamp: string): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 60000) return 'Now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}d`
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
