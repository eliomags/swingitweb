"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import {
  ArrowLeft,
  Database,
  Server,
  Shield,
  Layers,
  GitBranch,
  Workflow,
  Key,
  Lock,
  Smartphone,
  CreditCard,
  Users,
  MessageCircle,
  Plane,
  Wallet,
  FileText,
  ArrowRight,
  Check,
} from "lucide-react";

interface DatabaseTable {
  name: string;
  description: string;
  columns: {
    name: string;
    type: string;
    constraints: string;
    description: string;
  }[];
  indexes?: string[];
  foreignKeys?: string[];
}

const databaseTables: DatabaseTable[] = [
  {
    name: "couples",
    description: "Main couple account and profile information",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique couple identifier" },
      { name: "member_since", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Registration timestamp" },
      { name: "membership_status", type: "VARCHAR(20)", constraints: "NOT NULL DEFAULT 'pending'", description: "pending | active | suspended | closed" },
      { name: "about_us", type: "TEXT", constraints: "", description: "Couple's shared bio" },
      { name: "city", type: "VARCHAR(100)", constraints: "", description: "City location" },
      { name: "state", type: "VARCHAR(50)", constraints: "", description: "State/province" },
      { name: "country", type: "VARCHAR(50)", constraints: "DEFAULT 'USA'", description: "Country code" },
      { name: "questionnaire_completed", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Whether questionnaire is done" },
      { name: "verified", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Phone verification status" },
      { name: "age_range_min", type: "INTEGER", constraints: "DEFAULT 25", description: "Preferred minimum partner age" },
      { name: "age_range_max", type: "INTEGER", constraints: "DEFAULT 55", description: "Preferred maximum partner age" },
      { name: "distance_preference", type: "INTEGER", constraints: "DEFAULT 100", description: "Max distance in miles" },
      { name: "account_closure_requested_at", type: "TIMESTAMPTZ", constraints: "", description: "When closure was requested" },
      { name: "account_closed_at", type: "TIMESTAMPTZ", constraints: "", description: "When account was closed" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Record creation time" },
      { name: "updated_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Last update time" },
    ],
    indexes: [
      "CREATE INDEX idx_couples_status ON couples(membership_status)",
      "CREATE INDEX idx_couples_location ON couples(city, state, country)",
    ],
  },
  {
    name: "partners",
    description: "Individual partner profiles within a couple",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique partner identifier" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Parent couple ID" },
      { name: "partner_number", type: "INTEGER", constraints: "NOT NULL CHECK (partner_number IN (1, 2))", description: "Partner 1 or 2" },
      { name: "name", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Partner's name" },
      { name: "age", type: "INTEGER", constraints: "CHECK (age >= 21)", description: "Age in years" },
      { name: "occupation", type: "VARCHAR(100)", constraints: "", description: "Job/profession" },
      { name: "bio", type: "TEXT", constraints: "", description: "Personal bio" },
      { name: "height", type: "VARCHAR(20)", constraints: "", description: "Height (e.g., 5ft 10in)" },
      { name: "body_type", type: "VARCHAR(50)", constraints: "", description: "Body type description" },
      { name: "ethnicity", type: "VARCHAR(50)", constraints: "", description: "Ethnicity" },
      { name: "hair_color", type: "VARCHAR(30)", constraints: "", description: "Hair color" },
      { name: "eye_color", type: "VARCHAR(30)", constraints: "", description: "Eye color" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Record creation time" },
      { name: "updated_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Last update time" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_partners_couple ON partners(couple_id, partner_number)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "partner_images",
    description: "Images for each partner (up to 10 each)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique image identifier" },
      { name: "partner_id", type: "UUID", constraints: "NOT NULL REFERENCES partners(id)", description: "Parent partner ID" },
      { name: "image_url", type: "TEXT", constraints: "NOT NULL", description: "CDN URL of image" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL DEFAULT 0", description: "Display order (0-9)" },
      { name: "is_primary", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Primary profile photo" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Upload timestamp" },
    ],
    indexes: [
      "CREATE INDEX idx_partner_images ON partner_images(partner_id, sort_order)",
    ],
    foreignKeys: [
      "FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "couple_images",
    description: "Shared couple photos (up to 10)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique image identifier" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Parent couple ID" },
      { name: "image_url", type: "TEXT", constraints: "NOT NULL", description: "CDN URL of image" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL DEFAULT 0", description: "Display order (0-9)" },
      { name: "is_primary", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Primary couple photo" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Upload timestamp" },
    ],
    indexes: [
      "CREATE INDEX idx_couple_images ON couple_images(couple_id, sort_order)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "phone_numbers",
    description: "Phone numbers for dual verification",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique phone record ID" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Parent couple ID" },
      { name: "partner_number", type: "INTEGER", constraints: "NOT NULL CHECK (partner_number IN (1, 2))", description: "Partner 1 or 2" },
      { name: "phone_number", type: "VARCHAR(20)", constraints: "NOT NULL", description: "E.164 format phone" },
      { name: "verified", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Verification status" },
      { name: "verified_at", type: "TIMESTAMPTZ", constraints: "", description: "When verified" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Record creation time" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_phone_numbers ON phone_numbers(phone_number)",
      "CREATE INDEX idx_phone_couple ON phone_numbers(couple_id)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "verification_codes",
    description: "OTP codes for phone verification via Twilio",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique code ID" },
      { name: "phone_number_id", type: "UUID", constraints: "NOT NULL REFERENCES phone_numbers(id)", description: "Phone number being verified" },
      { name: "code", type: "VARCHAR(6)", constraints: "NOT NULL", description: "6-digit OTP code" },
      { name: "expires_at", type: "TIMESTAMPTZ", constraints: "NOT NULL", description: "Code expiration time" },
      { name: "used_at", type: "TIMESTAMPTZ", constraints: "", description: "When code was used" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When code was generated" },
    ],
    indexes: [
      "CREATE INDEX idx_verification_codes ON verification_codes(phone_number_id, expires_at)",
    ],
    foreignKeys: [
      "FOREIGN KEY (phone_number_id) REFERENCES phone_numbers(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "wallets",
    description: "Couple wallet for membership deposit and trip payments",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique wallet ID" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL UNIQUE REFERENCES couples(id)", description: "Owner couple ID" },
      { name: "balance", type: "DECIMAL(10,2)", constraints: "NOT NULL DEFAULT 0", description: "Current available balance" },
      { name: "total_deposited", type: "DECIMAL(10,2)", constraints: "NOT NULL DEFAULT 0", description: "Total amount deposited" },
      { name: "total_spent", type: "DECIMAL(10,2)", constraints: "NOT NULL DEFAULT 0", description: "Total spent on trips" },
      { name: "total_fees", type: "DECIMAL(10,2)", constraints: "NOT NULL DEFAULT 0", description: "Total fees accrued" },
      { name: "pending_refund", type: "DECIMAL(10,2)", constraints: "NOT NULL DEFAULT 0", description: "Amount pending refund" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Wallet creation time" },
      { name: "updated_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Last update time" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_wallets_couple ON wallets(couple_id)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "transactions",
    description: "All wallet transactions (deposits, payments, refunds, fees)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique transaction ID" },
      { name: "wallet_id", type: "UUID", constraints: "NOT NULL REFERENCES wallets(id)", description: "Parent wallet ID" },
      { name: "type", type: "VARCHAR(30)", constraints: "NOT NULL", description: "deposit | trip_payment | trip_refund | withdrawal | fee_processing | fee_refund" },
      { name: "amount", type: "DECIMAL(10,2)", constraints: "NOT NULL", description: "Positive for credits, negative for debits" },
      { name: "balance_after", type: "DECIMAL(10,2)", constraints: "NOT NULL", description: "Balance after transaction" },
      { name: "description", type: "TEXT", constraints: "NOT NULL", description: "Human-readable description" },
      { name: "related_trip_id", type: "UUID", constraints: "REFERENCES trips(id)", description: "For trip-related transactions" },
      { name: "stripe_payment_intent_id", type: "VARCHAR(100)", constraints: "", description: "Stripe PI for deposits/refunds" },
      { name: "stripe_refund_id", type: "VARCHAR(100)", constraints: "", description: "Stripe refund ID" },
      { name: "status", type: "VARCHAR(20)", constraints: "NOT NULL DEFAULT 'pending'", description: "pending | completed | failed | refunded" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Transaction time" },
      { name: "completed_at", type: "TIMESTAMPTZ", constraints: "", description: "When completed" },
    ],
    indexes: [
      "CREATE INDEX idx_transactions_wallet ON transactions(wallet_id, created_at DESC)",
      "CREATE INDEX idx_transactions_type ON transactions(type, status)",
      "CREATE INDEX idx_transactions_stripe ON transactions(stripe_payment_intent_id)",
    ],
    foreignKeys: [
      "FOREIGN KEY (wallet_id) REFERENCES wallets(id) ON DELETE CASCADE",
      "FOREIGN KEY (related_trip_id) REFERENCES trips(id) ON DELETE SET NULL",
    ],
  },
  {
    name: "questions",
    description: "Matching questionnaire questions (15 questions, 5 categories)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique question ID" },
      { name: "category", type: "VARCHAR(30)", constraints: "NOT NULL", description: "lifestyle | connection | communication | values | adventure" },
      { name: "question_text", type: "TEXT", constraints: "NOT NULL", description: "The question itself" },
      { name: "icon", type: "VARCHAR(50)", constraints: "NOT NULL", description: "Lucide icon name" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL", description: "Display order" },
      { name: "is_active", type: "BOOLEAN", constraints: "DEFAULT TRUE", description: "Whether question is active" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Creation time" },
    ],
    indexes: [
      "CREATE INDEX idx_questions_category ON questions(category, sort_order)",
    ],
  },
  {
    name: "question_options",
    description: "Answer options for each question (4 options each)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique option ID" },
      { name: "question_id", type: "UUID", constraints: "NOT NULL REFERENCES questions(id)", description: "Parent question ID" },
      { name: "option_text", type: "TEXT", constraints: "NOT NULL", description: "Answer option text" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL", description: "Display order (0-3)" },
      { name: "weight_data", type: "JSONB", constraints: "NOT NULL DEFAULT '{}'", description: "Compatibility weights" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Creation time" },
    ],
    indexes: [
      "CREATE INDEX idx_question_options ON question_options(question_id, sort_order)",
    ],
    foreignKeys: [
      "FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "questionnaire_answers",
    description: "Couple's answers to questionnaire (locked after submission)",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique answer ID" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple who answered" },
      { name: "question_id", type: "UUID", constraints: "NOT NULL REFERENCES questions(id)", description: "Question answered" },
      { name: "option_id", type: "UUID", constraints: "NOT NULL REFERENCES question_options(id)", description: "Selected option" },
      { name: "answered_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When answered" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_answers_unique ON questionnaire_answers(couple_id, question_id)",
      "CREATE INDEX idx_answers_couple ON questionnaire_answers(couple_id)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE",
      "FOREIGN KEY (option_id) REFERENCES question_options(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "compatibility_scores",
    description: "Pre-calculated compatibility scores between couples",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique score ID" },
      { name: "couple_1_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "First couple" },
      { name: "couple_2_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Second couple" },
      { name: "score", type: "INTEGER", constraints: "NOT NULL CHECK (score >= 0 AND score <= 100)", description: "Compatibility percentage" },
      { name: "category_scores", type: "JSONB", constraints: "NOT NULL DEFAULT '{}'", description: "Breakdown by category" },
      { name: "calculated_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When calculated" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_compatibility_pair ON compatibility_scores(LEAST(couple_1_id, couple_2_id), GREATEST(couple_1_id, couple_2_id))",
      "CREATE INDEX idx_compatibility_couple1 ON compatibility_scores(couple_1_id, score DESC)",
      "CREATE INDEX idx_compatibility_couple2 ON compatibility_scores(couple_2_id, score DESC)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_1_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (couple_2_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "likes",
    description: "Tracking when couples like each other",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique like ID" },
      { name: "from_couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple who liked" },
      { name: "to_couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple who was liked" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When liked" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_likes_unique ON likes(from_couple_id, to_couple_id)",
      "CREATE INDEX idx_likes_to ON likes(to_couple_id)",
    ],
    foreignKeys: [
      "FOREIGN KEY (from_couple_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (to_couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "matches",
    description: "Mutual likes create matches",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique match ID" },
      { name: "couple_1_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "First couple" },
      { name: "couple_2_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Second couple" },
      { name: "matched_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When matched" },
      { name: "status", type: "VARCHAR(20)", constraints: "NOT NULL DEFAULT 'active'", description: "active | unmatched" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_matches_pair ON matches(LEAST(couple_1_id, couple_2_id), GREATEST(couple_1_id, couple_2_id))",
      "CREATE INDEX idx_matches_couple1 ON matches(couple_1_id, status)",
      "CREATE INDEX idx_matches_couple2 ON matches(couple_2_id, status)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_1_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (couple_2_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "friendships",
    description: "Couples marked as friends for easier trip planning",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique friendship ID" },
      { name: "from_couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple who added friend" },
      { name: "to_couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple added as friend" },
      { name: "status", type: "VARCHAR(20)", constraints: "NOT NULL DEFAULT 'accepted'", description: "pending | accepted | declined | blocked" },
      { name: "note", type: "TEXT", constraints: "", description: "Optional note about friendship" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When friend was added" },
      { name: "accepted_at", type: "TIMESTAMPTZ", constraints: "", description: "When friendship was accepted" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_friendships_pair ON friendships(LEAST(from_couple_id, to_couple_id), GREATEST(from_couple_id, to_couple_id))",
      "CREATE INDEX idx_friendships_from ON friendships(from_couple_id, status)",
      "CREATE INDEX idx_friendships_to ON friendships(to_couple_id, status)",
    ],
    foreignKeys: [
      "FOREIGN KEY (from_couple_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (to_couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "contact_imports",
    description: "Track imported contacts for friend matching",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique import ID" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Couple who imported" },
      { name: "contact_name", type: "VARCHAR(200)", constraints: "", description: "Contact name from import" },
      { name: "phone_number_hash", type: "VARCHAR(64)", constraints: "NOT NULL", description: "Hashed phone number for matching" },
      { name: "matched_couple_id", type: "UUID", constraints: "REFERENCES couples(id)", description: "If matched to a member" },
      { name: "imported_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When imported" },
    ],
    indexes: [
      "CREATE INDEX idx_contact_imports_couple ON contact_imports(couple_id)",
      "CREATE INDEX idx_contact_imports_hash ON contact_imports(phone_number_hash)",
    ],
    foreignKeys: [
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (matched_couple_id) REFERENCES couples(id) ON DELETE SET NULL",
    ],
  },
  {
    name: "conversations",
    description: "Chat conversations between matched couples",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique conversation ID" },
      { name: "match_id", type: "UUID", constraints: "NOT NULL REFERENCES matches(id)", description: "Parent match" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When started" },
      { name: "last_message_at", type: "TIMESTAMPTZ", constraints: "", description: "Time of last message" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_conversations_match ON conversations(match_id)",
      "CREATE INDEX idx_conversations_recent ON conversations(last_message_at DESC)",
    ],
    foreignKeys: [
      "FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "messages",
    description: "Individual chat messages",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique message ID" },
      { name: "conversation_id", type: "UUID", constraints: "NOT NULL REFERENCES conversations(id)", description: "Parent conversation" },
      { name: "sender_couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Who sent the message" },
      { name: "content", type: "TEXT", constraints: "NOT NULL", description: "Message content (encrypted)" },
      { name: "read_at", type: "TIMESTAMPTZ", constraints: "", description: "When read by recipient" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When sent" },
    ],
    indexes: [
      "CREATE INDEX idx_messages_conversation ON messages(conversation_id, created_at DESC)",
      "CREATE INDEX idx_messages_unread ON messages(conversation_id, read_at) WHERE read_at IS NULL",
    ],
    foreignKeys: [
      "FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE",
      "FOREIGN KEY (sender_couple_id) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "resorts",
    description: "Vetted lifestyle-friendly resorts worldwide",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique resort ID" },
      { name: "name", type: "VARCHAR(200)", constraints: "NOT NULL", description: "Resort name" },
      { name: "location", type: "VARCHAR(200)", constraints: "NOT NULL", description: "City/area location" },
      { name: "country", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Country" },
      { name: "description", type: "TEXT", constraints: "NOT NULL", description: "Full description" },
      { name: "rating", type: "DECIMAL(2,1)", constraints: "CHECK (rating >= 0 AND rating <= 5)", description: "Star rating" },
      { name: "price_range", type: "VARCHAR(20)", constraints: "NOT NULL", description: "$$ to $$$$$" },
      { name: "website", type: "TEXT", constraints: "", description: "Official website" },
      { name: "is_adult_only", type: "BOOLEAN", constraints: "DEFAULT TRUE", description: "Adults only property" },
      { name: "is_lifestyle_friendly", type: "BOOLEAN", constraints: "DEFAULT TRUE", description: "Lifestyle-friendly" },
      { name: "is_active", type: "BOOLEAN", constraints: "DEFAULT TRUE", description: "Available for booking" },
      { name: "latitude", type: "DECIMAL(10,8)", constraints: "", description: "GPS latitude" },
      { name: "longitude", type: "DECIMAL(11,8)", constraints: "", description: "GPS longitude" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When added" },
      { name: "updated_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Last update" },
    ],
    indexes: [
      "CREATE INDEX idx_resorts_country ON resorts(country, is_active)",
      "CREATE INDEX idx_resorts_rating ON resorts(rating DESC) WHERE is_active = TRUE",
    ],
  },
  {
    name: "resort_images",
    description: "Resort photo gallery",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique image ID" },
      { name: "resort_id", type: "UUID", constraints: "NOT NULL REFERENCES resorts(id)", description: "Parent resort" },
      { name: "image_url", type: "TEXT", constraints: "NOT NULL", description: "CDN URL" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL DEFAULT 0", description: "Display order" },
      { name: "is_primary", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Primary image" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "Upload time" },
    ],
    indexes: [
      "CREATE INDEX idx_resort_images ON resort_images(resort_id, sort_order)",
    ],
    foreignKeys: [
      "FOREIGN KEY (resort_id) REFERENCES resorts(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "resort_amenities",
    description: "Resort amenities and features",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique amenity ID" },
      { name: "resort_id", type: "UUID", constraints: "NOT NULL REFERENCES resorts(id)", description: "Parent resort" },
      { name: "amenity_type", type: "VARCHAR(20)", constraints: "NOT NULL", description: "amenity | feature" },
      { name: "name", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Amenity name" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When added" },
    ],
    indexes: [
      "CREATE INDEX idx_resort_amenities ON resort_amenities(resort_id, amenity_type)",
    ],
    foreignKeys: [
      "FOREIGN KEY (resort_id) REFERENCES resorts(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "resort_packages",
    description: "Bookable packages for each resort",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique package ID" },
      { name: "resort_id", type: "UUID", constraints: "NOT NULL REFERENCES resorts(id)", description: "Parent resort" },
      { name: "name", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Package name" },
      { name: "price", type: "DECIMAL(10,2)", constraints: "NOT NULL", description: "Price per couple" },
      { name: "duration", type: "VARCHAR(50)", constraints: "NOT NULL", description: "Duration (e.g., '7 nights')" },
      { name: "is_active", type: "BOOLEAN", constraints: "DEFAULT TRUE", description: "Available for booking" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When created" },
    ],
    indexes: [
      "CREATE INDEX idx_resort_packages ON resort_packages(resort_id, is_active)",
    ],
    foreignKeys: [
      "FOREIGN KEY (resort_id) REFERENCES resorts(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "package_inclusions",
    description: "What's included in each package",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique inclusion ID" },
      { name: "package_id", type: "UUID", constraints: "NOT NULL REFERENCES resort_packages(id)", description: "Parent package" },
      { name: "inclusion", type: "VARCHAR(200)", constraints: "NOT NULL", description: "What's included" },
      { name: "sort_order", type: "INTEGER", constraints: "NOT NULL DEFAULT 0", description: "Display order" },
    ],
    indexes: [
      "CREATE INDEX idx_package_inclusions ON package_inclusions(package_id, sort_order)",
    ],
    foreignKeys: [
      "FOREIGN KEY (package_id) REFERENCES resort_packages(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "trips",
    description: "Group trip proposals and bookings",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique trip ID" },
      { name: "resort_id", type: "UUID", constraints: "NOT NULL REFERENCES resorts(id)", description: "Destination resort" },
      { name: "package_id", type: "UUID", constraints: "REFERENCES resort_packages(id)", description: "Selected package" },
      { name: "proposed_by", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Trip organizer" },
      { name: "status", type: "VARCHAR(30)", constraints: "NOT NULL DEFAULT 'draft'", description: "draft | pending_payment | confirmed | completed | cancelled" },
      { name: "check_in", type: "DATE", constraints: "NOT NULL", description: "Check-in date" },
      { name: "check_out", type: "DATE", constraints: "NOT NULL", description: "Check-out date" },
      { name: "total_cost", type: "DECIMAL(10,2)", constraints: "NOT NULL", description: "Total trip cost" },
      { name: "cost_per_couple", type: "DECIMAL(10,2)", constraints: "NOT NULL", description: "Cost per participating couple" },
      { name: "min_couples", type: "INTEGER", constraints: "DEFAULT 2", description: "Minimum couples required" },
      { name: "max_couples", type: "INTEGER", constraints: "DEFAULT 4", description: "Maximum couples allowed" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When proposed" },
      { name: "confirmed_at", type: "TIMESTAMPTZ", constraints: "", description: "When confirmed" },
      { name: "cancelled_at", type: "TIMESTAMPTZ", constraints: "", description: "When cancelled" },
    ],
    indexes: [
      "CREATE INDEX idx_trips_resort ON trips(resort_id, status)",
      "CREATE INDEX idx_trips_organizer ON trips(proposed_by, status)",
      "CREATE INDEX idx_trips_dates ON trips(check_in, check_out)",
    ],
    foreignKeys: [
      "FOREIGN KEY (resort_id) REFERENCES resorts(id) ON DELETE RESTRICT",
      "FOREIGN KEY (package_id) REFERENCES resort_packages(id) ON DELETE RESTRICT",
      "FOREIGN KEY (proposed_by) REFERENCES couples(id) ON DELETE CASCADE",
    ],
  },
  {
    name: "trip_participants",
    description: "Couples participating in trips",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Unique participant ID" },
      { name: "trip_id", type: "UUID", constraints: "NOT NULL REFERENCES trips(id)", description: "Parent trip" },
      { name: "couple_id", type: "UUID", constraints: "NOT NULL REFERENCES couples(id)", description: "Participating couple" },
      { name: "status", type: "VARCHAR(20)", constraints: "NOT NULL DEFAULT 'invited'", description: "invited | accepted | declined | paid" },
      { name: "invited_at", type: "TIMESTAMPTZ", constraints: "NOT NULL DEFAULT NOW()", description: "When invited" },
      { name: "responded_at", type: "TIMESTAMPTZ", constraints: "", description: "When responded" },
      { name: "paid_at", type: "TIMESTAMPTZ", constraints: "", description: "When paid" },
      { name: "amount_paid", type: "DECIMAL(10,2)", constraints: "", description: "Amount paid from wallet" },
      { name: "transaction_id", type: "UUID", constraints: "REFERENCES transactions(id)", description: "Payment transaction" },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_trip_participants_unique ON trip_participants(trip_id, couple_id)",
      "CREATE INDEX idx_trip_participants_couple ON trip_participants(couple_id, status)",
    ],
    foreignKeys: [
      "FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE",
      "FOREIGN KEY (couple_id) REFERENCES couples(id) ON DELETE CASCADE",
      "FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE SET NULL",
    ],
  },
];

const systemFlows = [
  {
    name: "Onboarding Flow",
    icon: <Users className="w-5 h-5" />,
    steps: [
      "User visits app and sees welcome screen",
      "Enters both partners' phone numbers",
      "Twilio sends 6-digit OTP to both numbers",
      "Both partners verify their codes",
      "User makes $1,000 deposit via Stripe",
      "Deposit credited to wallet (minus processing fee)",
      "User creates profiles for both partners",
      "User answers 15 questionnaire questions",
      "Compatibility scores calculated with all members",
      "User gains full app access",
    ],
  },
  {
    name: "Wallet & Refund Flow",
    icon: <Wallet className="w-5 h-5" />,
    steps: [
      "Deposit: $1,000 charged via Stripe",
      "Processing fee: 2.9% + $0.30 = ~$29.30 deducted",
      "Net wallet balance: ~$970.70",
      "User can spend on trips throughout membership",
      "Account closure requested by user",
      "Calculate: remaining_balance - spent_amount",
      "Refund processing fee: 2.9% + $0.30 on refund amount",
      "Net refund = gross_refund - all_fees",
      "Refund processed to original payment method",
      "Account data anonymized/deleted",
    ],
  },
  {
    name: "Matching Flow",
    icon: <MessageCircle className="w-5 h-5" />,
    steps: [
      "Questionnaire answers stored in database",
      "Compatibility calculated against all other couples",
      "Score = (matching_answers / total_questions) * 100",
      "Couples sorted by compatibility score",
      "User browses profiles with scores displayed",
      "User likes a couple → like record created",
      "If mutual like exists → match created",
      "Match triggers conversation creation",
      "Both couples can now message each other",
    ],
  },
  {
    name: "Trip Booking Flow",
    icon: <Plane className="w-5 h-5" />,
    steps: [
      "User browses resort catalog",
      "Selects resort, package, and dates",
      "Creates trip proposal (status: draft)",
      "Invites matched couples to trip",
      "Invitees see trip details and can accept/decline",
      "Accepted couples must pay from wallet",
      "When all slots filled and paid → status: confirmed",
      "Trip details sent to all participants",
      "Post-trip: status changes to completed",
    ],
  },
];

const techStack = [
  { category: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "Lucide Icons"] },
  { category: "Backend", items: ["Next.js API Routes", "Server Actions", "Edge Functions"] },
  { category: "Database", items: ["Supabase (PostgreSQL)", "Row Level Security (RLS)", "Real-time subscriptions"] },
  { category: "Authentication", items: ["Twilio (SMS verification)", "Supabase Auth (session management)", "Dual phone verification"] },
  { category: "Payments", items: ["Stripe (card processing)", "Stripe Connect (refunds)", "Webhook handling"] },
  { category: "Storage", items: ["Vercel Blob (images)", "CDN delivery", "Image optimization"] },
  { category: "Infrastructure", items: ["Vercel (hosting)", "Edge Network", "Analytics"] },
];

export default function ArchitecturePage() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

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
          <Link href="/us">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              User Stories
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light tracking-wide text-foreground mb-2">
            System Architecture
          </h1>
          <p className="text-muted-foreground">
            Complete technical architecture and database schema
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="database" className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-6">
            <TabsTrigger
              value="database"
              className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:border-primary/50 data-[state=active]:text-primary"
            >
              <Database className="w-4 h-4" />
              Database Schema
            </TabsTrigger>
            <TabsTrigger
              value="flows"
              className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:border-primary/50 data-[state=active]:text-primary"
            >
              <Workflow className="w-4 h-4" />
              System Flows
            </TabsTrigger>
            <TabsTrigger
              value="stack"
              className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:border-primary/50 data-[state=active]:text-primary"
            >
              <Layers className="w-4 h-4" />
              Tech Stack
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:border-primary/50 data-[state=active]:text-primary"
            >
              <Shield className="w-4 h-4" />
              Security
            </TabsTrigger>
          </TabsList>

          {/* Database Schema */}
          <TabsContent value="database" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg font-normal flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  PostgreSQL Database Schema
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {databaseTables.length} tables designed for the SwingIt platform. Click a table to view its full schema.
                </p>
                
                {/* Table List */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
                  {databaseTables.map((table) => (
                    <button
                      key={table.name}
                      onClick={() => setSelectedTable(selectedTable === table.name ? null : table.name)}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        selectedTable === table.name
                          ? "bg-primary/20 border-primary/50 text-primary"
                          : "bg-muted/30 border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="font-mono text-sm">{table.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {table.columns.length} columns
                      </div>
                    </button>
                  ))}
                </div>

                {/* Selected Table Details */}
                {selectedTable && (
                  <Card className="bg-muted/20 border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-mono text-primary">
                        {selectedTable}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {databaseTables.find(t => t.name === selectedTable)?.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-2 px-2 text-muted-foreground font-normal">Column</th>
                              <th className="text-left py-2 px-2 text-muted-foreground font-normal">Type</th>
                              <th className="text-left py-2 px-2 text-muted-foreground font-normal">Constraints</th>
                              <th className="text-left py-2 px-2 text-muted-foreground font-normal">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {databaseTables
                              .find(t => t.name === selectedTable)
                              ?.columns.map((col) => (
                                <tr key={col.name} className="border-b border-border/50">
                                  <td className="py-2 px-2 font-mono text-primary">{col.name}</td>
                                  <td className="py-2 px-2 font-mono text-xs text-foreground/80">{col.type}</td>
                                  <td className="py-2 px-2 text-xs text-muted-foreground">{col.constraints || "-"}</td>
                                  <td className="py-2 px-2 text-xs text-muted-foreground">{col.description}</td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Indexes */}
                      {databaseTables.find(t => t.name === selectedTable)?.indexes && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Indexes</h4>
                          <div className="space-y-1">
                            {databaseTables.find(t => t.name === selectedTable)?.indexes?.map((idx, i) => (
                              <code key={i} className="block text-xs text-foreground/70 bg-background p-2 rounded font-mono">
                                {idx}
                              </code>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Foreign Keys */}
                      {databaseTables.find(t => t.name === selectedTable)?.foreignKeys && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Foreign Keys</h4>
                          <div className="space-y-1">
                            {databaseTables.find(t => t.name === selectedTable)?.foreignKeys?.map((fk, i) => (
                              <code key={i} className="block text-xs text-foreground/70 bg-background p-2 rounded font-mono">
                                {fk}
                              </code>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Flows */}
          <TabsContent value="flows" className="space-y-4">
            {systemFlows.map((flow) => (
              <Card key={flow.name} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-normal flex items-center gap-2">
                    <span className="text-primary">{flow.icon}</span>
                    {flow.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {flow.steps.map((step, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-sm text-foreground/80 pt-0.5">{step}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Tech Stack */}
          <TabsContent value="stack" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {techStack.map((tech) => (
                <Card key={tech.category} className="bg-card border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-normal text-primary">
                      {tech.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {tech.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-1 bg-muted/50 rounded text-xs text-foreground/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Security */}
          <TabsContent value="security" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg font-normal flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Security Architecture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">Authentication</h3>
                  <ul className="space-y-2">
                    {[
                      "Dual phone verification via Twilio ensures both partners consent",
                      "6-digit OTP codes with 10-minute expiration",
                      "Rate limiting on verification attempts (3 per 15 minutes)",
                      "Session tokens stored as HTTP-only secure cookies",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">Data Protection</h3>
                  <ul className="space-y-2">
                    {[
                      "Row Level Security (RLS) on all tables - users can only access their own data",
                      "End-to-end encryption for all chat messages",
                      "PII encrypted at rest using AES-256",
                      "Images stored in private buckets with signed URLs",
                      "GDPR-compliant data deletion on account closure",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">Payment Security</h3>
                  <ul className="space-y-2">
                    {[
                      "PCI DSS Level 1 compliance via Stripe",
                      "Card details never touch our servers (Stripe Elements)",
                      "3D Secure authentication for high-value transactions",
                      "Webhook signature verification for all Stripe events",
                      "Idempotency keys prevent duplicate charges",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CreditCard className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">Infrastructure</h3>
                  <ul className="space-y-2">
                    {[
                      "HTTPS enforced on all endpoints",
                      "DDoS protection via Vercel Edge Network",
                      "API rate limiting (100 requests per minute per user)",
                      "Automated security scanning in CI/CD pipeline",
                      "Regular penetration testing and security audits",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Server className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
