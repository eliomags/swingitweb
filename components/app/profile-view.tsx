'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { calculateRefundAmount, type Wallet } from '@/lib/types'
import { 
  LogOut, 
  MapPin, 
  ChevronRight,
  Shield,
  Bell,
  HelpCircle,
  FileText,
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export function ProfileView() {
  const { currentUser, logout } = useAppStore()
  const [activePartner, setActivePartner] = useState<1 | 2>(1)
  const [showWalletDetails, setShowWalletDetails] = useState(false)
  const [showCloseAccountModal, setShowCloseAccountModal] = useState(false)

  if (!currentUser) return null

  const partner = activePartner === 1 ? currentUser.partner1 : currentUser.partner2
  const wallet = currentUser.wallet

  // Debug wallet data
  console.log('[v0] Profile - currentUser wallet:', wallet)

  // Calculate potential refund
  const refundCalc = wallet ? calculateRefundAmount(wallet) : null

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Profile Header */}
        <div className="text-center">
          <div className="flex justify-center -space-x-4 mb-4">
            <Avatar className="w-20 h-20 border-4 border-background">
              <AvatarImage src={currentUser.partner1.images[0] || "/placeholder.svg"} />
              <AvatarFallback>{currentUser.partner1.name[0]}</AvatarFallback>
            </Avatar>
            <Avatar className="w-20 h-20 border-4 border-background">
              <AvatarImage src={currentUser.partner2.images[0] || "/placeholder.svg"} />
              <AvatarFallback>{currentUser.partner2.name[0]}</AvatarFallback>
            </Avatar>
          </div>
          <h2 className="text-xl font-light">
            {currentUser.partner1.name} & {currentUser.partner2.name}
          </h2>
          <div className="flex items-center justify-center gap-1 text-muted-foreground text-sm mt-1">
            <MapPin className="w-3 h-3" />
            <span>{currentUser.location.city}, {currentUser.location.state}</span>
          </div>
        </div>

        {/* Wallet Card */}
        <Card className="p-4 border-primary/30 bg-gradient-to-br from-primary/10 to-transparent">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <WalletIcon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Wallet Balance</span>
            </div>
            {wallet && (
              <button
                onClick={() => setShowWalletDetails(!showWalletDetails)}
                className="text-xs text-primary hover:underline"
              >
                {showWalletDetails ? 'Hide' : 'Details'}
              </button>
            )}
          </div>
          
          <div className="text-3xl font-light text-primary mb-1">
            ${(wallet?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground">
            {wallet ? 'Available for trips' : 'No wallet data - complete payment setup'}
          </p>

          {showWalletDetails && (
            <div className="mt-4 pt-4 border-t border-primary/20 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Deposited</span>
                <span className="text-foreground">${wallet.totalDeposited.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Spent on Trips</span>
                <span className="text-foreground">${wallet.totalSpent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fees Paid</span>
                <span className="text-foreground">${wallet.totalFees.toFixed(2)}</span>
              </div>
              
              {/* Transaction History */}
              <div className="pt-3 border-t border-primary/20">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                  Recent Transactions
                </p>
                <div className="space-y-2">
                  {wallet.transactions.slice(0, 5).map((txn) => (
                    <div key={txn.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {txn.amount > 0 ? (
                          <ArrowDownRight className="w-4 h-4 text-green-400" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4 text-red-400" />
                        )}
                        <span className="text-muted-foreground text-xs">{txn.description}</span>
                      </div>
                      <span className={txn.amount > 0 ? 'text-green-400' : 'text-red-400'}>
                        {txn.amount > 0 ? '+' : ''}${Math.abs(txn.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Membership Status */}
        <Card className="p-4 border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Membership</p>
              <p className="text-primary font-medium">
                {currentUser.membershipStatus === 'active' ? 'Active' : 'Pending'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Member Since</p>
              <p className="text-sm">
                {new Date(currentUser.memberSince).toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </Card>

        {/* Partner Toggle */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            Individual Profiles
          </p>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActivePartner(1)}
              className={cn(
                "flex-1 py-3 rounded-lg text-sm transition-colors",
                activePartner === 1
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {currentUser.partner1.name}
            </button>
            <button
              onClick={() => setActivePartner(2)}
              className={cn(
                "flex-1 py-3 rounded-lg text-sm transition-colors",
                activePartner === 2
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {currentUser.partner2.name}
            </button>
          </div>

          <Card className="p-4 border-border/50">
            <div className="flex items-start gap-4 mb-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={partner.images[0] || "/placeholder.svg"} />
                <AvatarFallback>{partner.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{partner.name}, {partner.age}</p>
                <p className="text-sm text-muted-foreground">{partner.occupation}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Height</p>
                <p>{partner.stats.height || 'Not set'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Body Type</p>
                <p>{partner.stats.bodyType || 'Not set'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Hair</p>
                <p>{partner.stats.hairColor || 'Not set'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Eyes</p>
                <p>{partner.stats.eyeColor || 'Not set'}</p>
              </div>
            </div>
            
            {partner.bio && (
              <p className="mt-4 text-sm text-muted-foreground border-t border-border/50 pt-4">
                {partner.bio}
              </p>
            )}
          </Card>
        </div>

        {/* About Us */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            About Us
          </p>
          <Card className="p-4 border-border/50">
            <p className="text-sm font-light leading-relaxed text-muted-foreground">
              {currentUser.aboutUs || 'No description added yet.'}
            </p>
          </Card>
        </div>

        {/* Settings Menu */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            Settings
          </p>
          <Card className="divide-y divide-border/50 border-border/50">
            {[
              { icon: Shield, label: 'Privacy & Security', href: '#' },
              { icon: Bell, label: 'Notifications', href: '#' },
              { icon: HelpCircle, label: 'Help & Support', href: '#' },
              { icon: FileText, label: 'Terms & Privacy', href: '#' },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
          </Card>
        </div>

        {/* Documentation Links */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            Documentation
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/us">
              <Card className="p-3 border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
                <p className="text-sm">User Stories</p>
                <p className="text-xs text-muted-foreground">Product requirements</p>
              </Card>
            </Link>
            <Link href="/architecture">
              <Card className="p-3 border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
                <p className="text-sm">Architecture</p>
                <p className="text-xs text-muted-foreground">Technical docs</p>
              </Card>
            </Link>
          </div>
        </div>

        {/* Close Account */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            Account
          </p>
          <Card className="p-4 border-destructive/30 bg-destructive/5">
            <button
              onClick={() => setShowCloseAccountModal(true)}
              className="w-full text-left"
            >
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <span className="text-sm font-medium text-destructive">Close Account & Get Refund</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Close your account and receive your remaining wallet balance minus fees.
              </p>
            </button>
          </Card>
        </div>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full h-12 text-destructive hover:text-destructive hover:bg-destructive/10 bg-transparent"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground pb-4">
          SwingIt v1.0.0
        </p>
      </div>

      {/* Close Account Modal */}
      {showCloseAccountModal && refundCalc && wallet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <Card className="w-full max-w-md p-6 border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">Close Account</h3>
              <button
                onClick={() => setShowCloseAccountModal(false)}
                className="p-1 rounded-full hover:bg-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              We are sorry to see you go. Here is your refund breakdown:
            </p>

            <div className="space-y-3 p-4 bg-muted/30 rounded-lg mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Original Deposit</span>
                <span>${wallet.totalDeposited.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Spent on Trips</span>
                <span className="text-red-400">-${wallet.totalSpent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Gross Refund</span>
                <span>${refundCalc.grossRefund.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Initial Processing Fee</span>
                  <span className="text-red-400">-${refundCalc.depositFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Refund Processing Fee</span>
                  <span className="text-red-400">-${refundCalc.refundFee.toFixed(2)}</span>
                </div>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between text-base font-medium">
                  <span className="text-primary">Your Refund</span>
                  <span className="text-primary">${refundCalc.netRefund.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-4">
              Your refund will be processed to your original payment method within 5-7 business days. 
              All your data will be permanently deleted.
            </p>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => setShowCloseAccountModal(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                onClick={() => {
                  logout()
                  setShowCloseAccountModal(false)
                }}
              >
                Confirm & Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
