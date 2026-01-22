"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Loading from "./loading"; // Import the loading component
import {
  ArrowLeft,
  Users,
  Smartphone,
  Shield,
  CreditCard,
  UserCircle,
  ClipboardList,
  Search,
  MessageCircle,
  Plane,
  Settings,
  LogOut,
  Heart,
  Check,
  X,
  Wallet,
  RefreshCw,
  Bell,
  MapPin,
  Calendar,
  Lock,
  Eye,
  FileText,
} from "lucide-react";

interface UserStory {
  id: string;
  title: string;
  asA: string;
  iWant: string;
  soThat: string;
  acceptanceCriteria: string[];
  priority: "critical" | "high" | "medium" | "low";
  status: "done" | "in-progress" | "planned";
}

const userStories: Record<string, UserStory[]> = {
  onboarding: [
    {
      id: "US-001",
      title: "View Welcome Screen",
      asA: "new visitor",
      iWant: "to see an elegant welcome screen explaining the platform",
      soThat: "I understand what SwingIt offers before signing up",
      acceptanceCriteria: [
        "Display SwingIt logo and branding",
        "Show $1,000 membership deposit amount clearly",
        "Explain the deposit is refundable",
        "Provide 'Begin Your Journey' CTA button",
        "Show demo login option for testing",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-002",
      title: "Enter Phone Numbers for Both Partners",
      asA: "couple signing up",
      iWant: "to enter both our phone numbers",
      soThat: "both partners can access the shared account",
      acceptanceCriteria: [
        "Two separate phone number input fields",
        "US phone number format validation",
        "Clear labels for Partner 1 and Partner 2",
        "Phone number formatting as user types",
        "Cannot proceed until both numbers are valid",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-003",
      title: "Verify Both Phone Numbers",
      asA: "couple signing up",
      iWant: "both partners to receive and enter verification codes",
      soThat: "we prove ownership of both phone numbers",
      acceptanceCriteria: [
        "Send SMS code to both numbers via Twilio",
        "6-digit OTP input for each partner",
        "Resend code option with cooldown timer",
        "Both codes must be verified to proceed",
        "Show which partner's code is being entered",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-004",
      title: "Make Membership Deposit",
      asA: "verified couple",
      iWant: "to make the $1,000 membership deposit",
      soThat: "I can access the platform and have funds for trips",
      acceptanceCriteria: [
        "Clear explanation that deposit goes to wallet",
        "Show how funds can be used (trips)",
        "Display refund policy with fee breakdown",
        "Secure credit card form with validation",
        "Processing state with loading indicator",
        "Deposit credited to wallet upon success",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-005",
      title: "Create Partner Profiles",
      asA: "new member couple",
      iWant: "to create individual profiles for both partners",
      soThat: "other couples can learn about each of us",
      acceptanceCriteria: [
        "Up to 10 photos per partner",
        "Name, age, occupation fields",
        "Physical stats (height, body type, etc.)",
        "Personal bio/about section",
        "Step-by-step profile for each partner",
        "Couple 'About Us' section",
        "Location (city, state) input",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-006",
      title: "Complete Matching Questionnaire",
      asA: "new member couple",
      iWant: "to answer compatibility questions together",
      soThat: "we can be matched with compatible couples",
      acceptanceCriteria: [
        "15 questions across 5 categories",
        "Card-based swipeable interface",
        "Category-specific icons and colors",
        "Cannot change answers once submitted (locked)",
        "Progress indicator showing completion",
        "Warning that answers are permanent",
        "Questions cover: lifestyle, connection, communication, values, adventure",
      ],
      priority: "critical",
      status: "done",
    },
  ],
  discovery: [
    {
      id: "US-007",
      title: "Browse Compatible Couples",
      asA: "member couple",
      iWant: "to browse profiles of other couples",
      soThat: "I can find couples we might connect with",
      acceptanceCriteria: [
        "Card-based profile display",
        "Compatibility score prominently shown",
        "Profile photos in carousel",
        "Key info: names, ages, location",
        "Quick bio preview",
        "Swipe or button to like/pass",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-008",
      title: "View Detailed Couple Profile",
      asA: "member couple",
      iWant: "to view detailed profiles of interesting couples",
      soThat: "I can make informed decisions about connecting",
      acceptanceCriteria: [
        "Full photo gallery for both partners",
        "Complete bios and stats",
        "Couple 'About Us' section",
        "Compatibility breakdown by category",
        "Member since date",
        "Initiate chat option",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-009",
      title: "Match with Compatible Couples",
      asA: "member couple",
      iWant: "to match when we both like each other",
      soThat: "we can start communicating",
      acceptanceCriteria: [
        "Mutual like creates a match",
        "Match notification shown",
        "Chat automatically enabled",
        "Match appears in connections list",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-010",
      title: "Filter Discovery Results",
      asA: "member couple",
      iWant: "to filter couples by criteria",
      soThat: "I see more relevant matches",
      acceptanceCriteria: [
        "Age range filter",
        "Distance/location filter",
        "Minimum compatibility score",
        "Filters persist across sessions",
      ],
      priority: "medium",
      status: "planned",
    },
  ],
  messaging: [
    {
      id: "US-011",
      title: "Start Conversation with Match",
      asA: "matched couple",
      iWant: "to start a private conversation",
      soThat: "we can get to know each other",
      acceptanceCriteria: [
        "Chat initiated from profile or matches",
        "Real-time message delivery",
        "Encrypted end-to-end",
        "Both partners can participate",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-012",
      title: "View Chat History",
      asA: "member couple",
      iWant: "to view all our conversations",
      soThat: "I can continue past discussions",
      acceptanceCriteria: [
        "List of all active chats",
        "Last message preview",
        "Unread message indicators",
        "Sorted by most recent",
        "Couple photos as avatars",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-013",
      title: "Receive Message Notifications",
      asA: "member couple",
      iWant: "to be notified of new messages",
      soThat: "I can respond promptly",
      acceptanceCriteria: [
        "Push notification for new messages",
        "In-app notification badge",
        "Both partners receive notifications",
        "Notification settings customizable",
      ],
      priority: "medium",
      status: "planned",
    },
  ],
  trips: [
    {
      id: "US-014",
      title: "Browse Lifestyle-Friendly Resorts",
      asA: "member couple",
      iWant: "to browse vetted resorts",
      soThat: "I can find suitable destinations for trips",
      acceptanceCriteria: [
        "List of researched resorts worldwide",
        "Photos, descriptions, amenities",
        "Price ranges and packages",
        "Adult-only and lifestyle-friendly badges",
        "Location and rating information",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-015",
      title: "View Resort Details",
      asA: "member couple",
      iWant: "to see comprehensive resort information",
      soThat: "I can decide if it suits our preferences",
      acceptanceCriteria: [
        "Full photo gallery",
        "Detailed description",
        "All amenities listed",
        "Available packages with pricing",
        "Website link for more info",
        "Similar resorts suggested",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-016",
      title: "Create Trip Proposal",
      asA: "member couple",
      iWant: "to propose a group trip",
      soThat: "we can travel with matched couples",
      acceptanceCriteria: [
        "Select resort and package",
        "Choose dates",
        "Set number of couples (2+)",
        "Calculate cost per couple",
        "Trip saved as draft until confirmed",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-017",
      title: "Invite Couples to Trip",
      asA: "trip organizer couple",
      iWant: "to invite matched couples to our trip",
      soThat: "we can travel together",
      acceptanceCriteria: [
        "Only can invite matched couples",
        "Invitation sent via app notification",
        "Invitees see trip details",
        "Track pending invitations",
        "Set invitation expiry",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-018",
      title: "Respond to Trip Invitation",
      asA: "invited couple",
      iWant: "to accept or decline trip invitations",
      soThat: "I can participate in trips that interest me",
      acceptanceCriteria: [
        "View full trip details before responding",
        "See who else is invited/confirmed",
        "Accept reserves spot",
        "Decline with optional message",
        "Cannot accept without sufficient wallet balance",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-019",
      title: "Pay for Trip from Wallet",
      asA: "confirmed trip participant",
      iWant: "to pay for my portion using wallet funds",
      soThat: "the trip booking can be confirmed",
      acceptanceCriteria: [
        "Show cost per couple clearly",
        "Deduct from wallet balance",
        "Transaction recorded in history",
        "Confirmation receipt provided",
        "All participants must pay before booking confirmed",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-020",
      title: "View Trip Itinerary",
      asA: "confirmed trip participant",
      iWant: "to view the complete trip details",
      soThat: "I can prepare for the trip",
      acceptanceCriteria: [
        "Resort details and confirmation",
        "Check-in/out dates",
        "All participating couples",
        "Package inclusions",
        "Contact information",
      ],
      priority: "medium",
      status: "planned",
    },
  ],
  wallet: [
    {
      id: "US-021",
      title: "View Wallet Balance",
      asA: "member couple",
      iWant: "to see my current wallet balance",
      soThat: "I know how much I can spend on trips",
      acceptanceCriteria: [
        "Current balance prominently displayed",
        "Total deposited amount",
        "Total spent on trips",
        "Pending transactions shown",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-022",
      title: "View Transaction History",
      asA: "member couple",
      iWant: "to see all my wallet transactions",
      soThat: "I can track my spending",
      acceptanceCriteria: [
        "Chronological transaction list",
        "Transaction type (deposit, trip payment, refund)",
        "Amount and running balance",
        "Related trip details if applicable",
        "Date and status",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-023",
      title: "Add Funds to Wallet",
      asA: "member couple",
      iWant: "to add more funds to my wallet",
      soThat: "I can book more expensive trips",
      acceptanceCriteria: [
        "Minimum deposit amount",
        "Secure payment processing",
        "Immediate balance update",
        "Transaction recorded",
      ],
      priority: "medium",
      status: "planned",
    },
  ],
  friends: [
    {
      id: "US-029",
      title: "View Friends List",
      asA: "member couple",
      iWant: "to see all couples I have marked as friends",
      soThat: "I can easily find and connect with my favorite matches",
      acceptanceCriteria: [
        "Dedicated Friends tab in navigation",
        "List all couples marked as friends",
        "Show friend badge on friend profiles",
        "Quick access to chat with friends",
        "Option to remove friends",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-030",
      title: "Add Match as Friend",
      asA: "member couple",
      iWant: "to mark matched couples as friends",
      soThat: "I can prioritize them for trip planning",
      acceptanceCriteria: [
        "Add friend button on match profiles",
        "Friend status visible throughout app",
        "Friends appear first in trip companion selection",
        "Confirmation when adding friend",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-031",
      title: "Import Phone Contacts",
      asA: "new member couple",
      iWant: "to import my phone contacts",
      soThat: "I can find friends already on the platform",
      acceptanceCriteria: [
        "Upload contacts file (CSV) option",
        "Manual phone number entry",
        "Match contacts against member phone numbers",
        "Show matched contacts with option to add as friends",
        "Privacy-preserving (only show matches, not all contacts)",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-032",
      title: "Remove Friend",
      asA: "member couple",
      iWant: "to remove a couple from my friends list",
      soThat: "I can manage my connections",
      acceptanceCriteria: [
        "Remove friend button on friend cards",
        "Confirmation before removal",
        "Couple remains as match after removal",
        "Chat history preserved",
      ],
      priority: "medium",
      status: "done",
    },
  ],
  account: [
    {
      id: "US-024",
      title: "View and Edit Profile",
      asA: "member couple",
      iWant: "to view and update our profile",
      soThat: "our information stays current",
      acceptanceCriteria: [
        "View all profile information",
        "Edit photos (add/remove/reorder)",
        "Update bio and stats",
        "Cannot edit questionnaire answers",
        "Changes saved immediately",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-025",
      title: "Manage Account Settings",
      asA: "member couple",
      iWant: "to manage my account settings",
      soThat: "I can control my experience",
      acceptanceCriteria: [
        "Notification preferences",
        "Privacy settings",
        "Phone number management",
        "Email preferences",
      ],
      priority: "medium",
      status: "planned",
    },
    {
      id: "US-026",
      title: "Close Account and Request Refund",
      asA: "departing couple",
      iWant: "to close my account and get my refund",
      soThat: "I can leave the platform with my remaining funds",
      acceptanceCriteria: [
        "Clear account closure flow",
        "Show refund calculation breakdown",
        "Display: remaining balance - spent - fees",
        "Confirmation required before closure",
        "Account data deleted after refund processed",
        "Refund processed to original payment method",
        "7-day processing time disclosed",
      ],
      priority: "critical",
      status: "done",
    },
    {
      id: "US-027",
      title: "View Refund Calculation",
      asA: "departing couple",
      iWant: "to see exactly how my refund is calculated",
      soThat: "I understand the final amount I will receive",
      acceptanceCriteria: [
        "Original deposit amount shown",
        "Total spent on trips itemized",
        "Initial payment processing fee (2.9% + $0.30)",
        "Refund processing fee (2.9% + $0.30)",
        "Net refund amount clearly displayed",
        "Breakdown is transparent and fair",
      ],
      priority: "high",
      status: "done",
    },
    {
      id: "US-028",
      title: "Logout from App",
      asA: "member couple",
      iWant: "to securely log out",
      soThat: "my account is protected when not in use",
      acceptanceCriteria: [
        "Logout button in settings",
        "Confirmation before logout",
        "Clear session data",
        "Return to welcome screen",
      ],
      priority: "medium",
      status: "done",
    },
  ],
};

const priorityColors = {
  critical: "bg-red-500/20 text-red-400 border-red-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  low: "bg-green-500/20 text-green-400 border-green-500/30",
};

const statusIcons = {
  done: <Check className="w-4 h-4 text-green-400" />,
  "in-progress": <RefreshCw className="w-4 h-4 text-yellow-400 animate-spin" />,
  planned: <FileText className="w-4 h-4 text-muted-foreground" />,
};

const categoryIcons = {
  onboarding: <Users className="w-5 h-5" />,
  discovery: <Search className="w-5 h-5" />,
  messaging: <MessageCircle className="w-5 h-5" />,
  trips: <Plane className="w-5 h-5" />,
  wallet: <Wallet className="w-5 h-5" />,
  friends: <Heart className="w-5 h-5" />,
  account: <Settings className="w-5 h-5" />,
};

export default function UserStoriesPage() {
  const [expandedStory, setExpandedStory] = useState<string | null>(null);
  const searchParams = useSearchParams(); // Use useSearchParams here

  const totalStories = Object.values(userStories).flat().length;
  const doneStories = Object.values(userStories).flat().filter(s => s.status === "done").length;
  const completionRate = Math.round((doneStories / totalStories) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <Logo size="sm" />
          <Link href="/architecture">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              Architecture
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light tracking-wide text-foreground mb-2">
            User Stories
          </h1>
          <p className="text-muted-foreground">
            Complete product requirements and acceptance criteria
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-light text-primary">{totalStories}</div>
              <div className="text-xs text-muted-foreground">Total Stories</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-light text-green-400">{doneStories}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-light text-foreground">{completionRate}%</div>
              <div className="text-xs text-muted-foreground">Progress</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Suspense fallback={<Loading />}> {/* Wrap Tabs with Suspense */}
          <Tabs defaultValue="onboarding" className="w-full">
            <TabsList className="w-full flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-6">
              {Object.keys(userStories).map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:border-primary/50 data-[state=active]:text-primary"
                >
                  {categoryIcons[category as keyof typeof categoryIcons]}
                  <span className="capitalize">{category}</span>
                  <span className="text-xs text-muted-foreground">
                    ({userStories[category].length})
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(userStories).map(([category, stories]) => (
              <TabsContent key={category} value={category} className="space-y-4">
                {stories.map((story) => (
                  <Card
                    key={story.id}
                    className="bg-card border-border hover:border-primary/30 transition-colors cursor-pointer"
                    onClick={() => setExpandedStory(expandedStory === story.id ? null : story.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {statusIcons[story.status]}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground font-mono">
                                {story.id}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityColors[story.priority]}`}>
                                {story.priority}
                              </span>
                            </div>
                            <CardTitle className="text-lg font-normal mt-1">
                              {story.title}
                            </CardTitle>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p className="text-muted-foreground">
                          <span className="text-foreground/80">As a</span> {story.asA},{" "}
                          <span className="text-foreground/80">I want</span> {story.iWant},{" "}
                          <span className="text-foreground/80">so that</span> {story.soThat}.
                        </p>
                        
                        {expandedStory === story.id && (
                          <div className="pt-4 border-t border-border space-y-2">
                            <h4 className="text-xs text-muted-foreground uppercase tracking-wider">
                              Acceptance Criteria
                            </h4>
                            <ul className="space-y-1">
                              {story.acceptanceCriteria.map((criteria, index) => (
                                <li key={index} className="flex items-start gap-2 text-foreground/80">
                                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                  <span>{criteria}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </Suspense>
      </main>
    </div>
  );
}
