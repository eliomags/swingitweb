'use client'

import React from "react"
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Contact, ContactMatch, CoupleProfile } from '@/lib/types'
import { 
  Users, 
  UserPlus, 
  Upload, 
  Search, 
  X, 
  Check, 
  Heart, 
  MessageCircle,
  MapPin,
  Phone,
  ChevronRight,
  Smartphone,
  UserMinus,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigateToChat = (chatId: string) => {
  // Implement navigation logic here
  console.log(`Navigating to chat with ID: ${chatId}`);
}

export function FriendsView() {
  const { 
    currentUser, 
    couples, 
    getFriends, 
    addFriend, 
    removeFriend, 
    isFriend,
    importContacts,
    startChat,
  } = useAppStore()
  const router = useRouter() // Initialize useRouter

  const [searchQuery, setSearchQuery] = useState('')
  const [showImportModal, setShowImportModal] = useState(false)
  const [importResults, setImportResults] = useState<ContactMatch[]>([])
  const [isImporting, setIsImporting] = useState(false)
  const [manualPhone, setManualPhone] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const friends = getFriends()
  const matches = couples.filter(c => c.id !== currentUser?.id && !isFriend(c.id))
  
  // Filter by search
  const filteredFriends = friends.filter(f => 
    f.partner1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.partner2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.location.city.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const filteredMatches = matches.filter(m =>
    m.partner1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.partner2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.location.city.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleImportContacts = () => {
    // For demo purposes, we'll simulate importing contacts
    // In a real app, this would use the Contacts API
    setShowImportModal(true)
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    setIsImporting(true)
    
    // Simulate parsing a CSV file of contacts
    // In production, you'd parse the actual file
    const demoContacts: Contact[] = [
      { id: '1', name: 'John & Jane Doe', phoneNumber: '555-123-4567' },
      { id: '2', name: 'Mike & Sarah Smith', phoneNumber: '555-234-5678' },
      { id: '3', name: 'Random Contact', phoneNumber: '555-999-9999' },
    ]
    
    // Small delay to simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const results = importContacts(demoContacts)
    setImportResults(results)
    setIsImporting(false)
  }

  const handleManualSearch = () => {
    if (!manualPhone) return
    
    setIsImporting(true)
    
    const contact: Contact = {
      id: `manual-${Date.now()}`,
      name: 'Unknown Contact',
      phoneNumber: manualPhone
    }
    
    const results = importContacts([contact])
    setImportResults(results)
    setIsImporting(false)
    setManualPhone('')
  }

  const handleAddFromImport = (coupleId: string) => {
    addFriend(coupleId)
    setImportResults(prev => prev.filter(r => r.matchedCouple?.id !== coupleId))
  }

  const formatPhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '')
    if (digits.length === 10) {
      return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`
    }
    return phone
  }

  const FriendCard = ({ couple, isFriendCard }: { couple: CoupleProfile; isFriendCard: boolean }) => {
    const compatibility = currentUser?.compatibilityScores[couple.id] || 0
    
    return (
      <Card className="p-4 bg-card border-border hover:border-primary/30 transition-colors">
        <div className="flex gap-4">
          {/* Avatars */}
          <div className="flex -space-x-3">
            <Avatar className="w-12 h-12 border-2 border-background">
              <AvatarImage src={couple.partner1.images[0] || "/placeholder.svg"} />
              <AvatarFallback className="bg-primary/20 text-primary">
                {couple.partner1.name[0]}
              </AvatarFallback>
            </Avatar>
            <Avatar className="w-12 h-12 border-2 border-background">
              <AvatarImage src={couple.partner2.images[0] || "/placeholder.svg"} />
              <AvatarFallback className="bg-primary/20 text-primary">
                {couple.partner2.name[0]}
              </AvatarFallback>
            </Avatar>
          </div>
          
          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium truncate">
                {couple.partner1.name} & {couple.partner2.name}
              </h3>
              {isFriendCard && (
                <span className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                  Friend
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {couple.location.city}, {couple.location.state}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {compatibility}% match
              </span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => {
                const chatId = startChat(couple.id)
                navigateToChat(chatId)
              }}
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
            
            {isFriendCard ? (
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-muted-foreground hover:text-destructive"
                onClick={() => removeFriend(couple.id)}
              >
                <UserMinus className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="bg-transparent"
                onClick={() => addFriend(couple.id)}
              >
                <UserPlus className="w-4 h-4 mr-1" />
                Add
              </Button>
            )}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-light">Friends & Connections</h1>
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent"
              onClick={handleImportContacts}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import Contacts
            </Button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50 border-border"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        <Tabs defaultValue="friends" className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-12 mb-6">
            <TabsTrigger value="friends" className="gap-2">
              <Users className="w-4 h-4" />
              Friends ({friends.length})
            </TabsTrigger>
            <TabsTrigger value="matches" className="gap-2">
              <Heart className="w-4 h-4" />
              Matches ({matches.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="friends" className="space-y-4">
            {filteredFriends.length === 0 ? (
              <Card className="p-8 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium mb-2">No friends yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Add matched couples as friends to easily invite them to trips
                </p>
                <Button
                  variant="outline"
                  className="bg-transparent"
                  onClick={handleImportContacts}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Import Contacts
                </Button>
              </Card>
            ) : (
              filteredFriends.map(friend => (
                <FriendCard key={friend.id} couple={friend} isFriendCard={true} />
              ))
            )}
          </TabsContent>

          <TabsContent value="matches" className="space-y-4">
            {filteredMatches.length === 0 ? (
              <Card className="p-8 text-center">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium mb-2">All matches are friends</h3>
                <p className="text-sm text-muted-foreground">
                  You have added all your matches as friends
                </p>
              </Card>
            ) : (
              filteredMatches.map(match => (
                <FriendCard key={match.id} couple={match} isFriendCard={false} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center">
          <Card className="w-full max-w-md mx-4 mb-4 sm:mb-0 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium">Import Contacts</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setShowImportModal(false)
                  setImportResults([])
                }}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Import Options */}
            <div className="space-y-4 mb-6">
              {/* Manual Phone Entry */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Enter a phone number to check if they are on SwingIt:
                </p>
                <div className="flex gap-2">
                  <Input
                    placeholder="(555) 123-4567"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleManualSearch} disabled={isImporting}>
                    {isImporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              {/* File Upload */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Upload a contacts file (CSV):
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.vcf"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isImporting}
                >
                  {isImporting ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4 mr-2" />
                  )}
                  Select File
                </Button>
              </div>

              {/* Simulated Contact Access (for demo) */}
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setIsImporting(true)
                  // Simulate device contact access
                  setTimeout(() => {
                    const demoContacts: Contact[] = [
                      { id: '1', name: 'Marcus & Elena', phoneNumber: '555-123-4567' },
                      { id: '2', name: 'David & Sarah', phoneNumber: '555-234-5678' },
                      { id: '3', name: 'James & Olivia', phoneNumber: '555-345-6789' },
                    ]
                    const results = importContacts(demoContacts)
                    setImportResults(results)
                    setIsImporting(false)
                  }, 1500)
                }}
                disabled={isImporting}
              >
                <Smartphone className="w-4 h-4 mr-2" />
                Access Device Contacts (Demo)
              </Button>
            </div>

            {/* Results */}
            {importResults.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-primary">
                  Found {importResults.length} contact{importResults.length !== 1 ? 's' : ''} on SwingIt
                </h3>
                
                {importResults.map((result, i) => (
                  <Card key={i} className="p-4 bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                        <Avatar className="w-10 h-10 border-2 border-background">
                          <AvatarImage src={result.matchedCouple?.partner1.images[0] || "/placeholder.svg"} />
                          <AvatarFallback className="bg-primary/20 text-primary text-xs">
                            {result.matchedCouple?.partner1.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <Avatar className="w-10 h-10 border-2 border-background">
                          <AvatarImage src={result.matchedCouple?.partner2.images[0] || "/placeholder.svg"} />
                          <AvatarFallback className="bg-primary/20 text-primary text-xs">
                            {result.matchedCouple?.partner2.name[0]}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {result.matchedCouple?.partner1.name} & {result.matchedCouple?.partner2.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          <Phone className="w-3 h-3 inline mr-1" />
                          {formatPhone(result.contact.phoneNumber)}
                        </p>
                      </div>
                      
                      {result.alreadyFriend ? (
                        <span className="text-xs text-primary flex items-center gap-1">
                          <Check className="w-4 h-4" />
                          Friend
                        </span>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleAddFromImport(result.matchedCouple!.id)}
                        >
                          <UserPlus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {importResults.length === 0 && !isImporting && (
              <p className="text-sm text-muted-foreground text-center py-4">
                Import your contacts to find friends already on SwingIt
              </p>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
