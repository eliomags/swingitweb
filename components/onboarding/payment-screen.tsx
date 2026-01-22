"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { FEES } from "@/lib/types";
import {
  ArrowLeft,
  CreditCard,
  Shield,
  Lock,
  Sparkles,
  Wallet,
  Heart,
  Plane,
  MessageCircle,
  Users,
  RefreshCw,
  Info,
} from "lucide-react";

export function PaymentScreen() {
  const { setOnboardingStep, completePayment } = useAppStore();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [showRefundPolicy, setShowRefundPolicy] = useState(false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async () => {
    setError("");
    
    if (cardNumber.replace(/\s/g, "").length < 16) {
      setError("Please enter a valid card number");
      return;
    }
    if (expiry.length < 5) {
      setError("Please enter a valid expiry date");
      return;
    }
    if (cvc.length < 3) {
      setError("Please enter a valid CVC");
      return;
    }
    if (name.length < 2) {
      setError("Please enter the cardholder name");
      return;
    }

    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    completePayment();
  };

  const benefits = [
    { icon: Wallet, text: "Funds held in your wallet" },
    { icon: Plane, text: "Use for exclusive trips" },
    { icon: Users, text: "Unlimited couple matching" },
    { icon: MessageCircle, text: "Private encrypted chat" },
    { icon: Heart, text: "Advanced compatibility" },
    { icon: RefreshCw, text: "Refundable deposit" },
  ];

  // Calculate example refund
  const depositFee = (FEES.MEMBERSHIP_DEPOSIT * FEES.STRIPE_PERCENTAGE) + FEES.STRIPE_FIXED;
  const exampleRefund = FEES.MEMBERSHIP_DEPOSIT - depositFee;
  const refundFee = (exampleRefund * FEES.REFUND_PERCENTAGE) + FEES.REFUND_FIXED;
  const netRefund = exampleRefund - refundFee;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="p-4 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOnboardingStep("verify")}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 flex justify-center">
          <Logo size="sm" />
        </div>
        <div className="w-10" />
      </header>

      {/* Content */}
      <div className="flex-1 px-6 pb-8 overflow-y-auto">
        <div className="max-w-md mx-auto space-y-6">
          {/* Title */}
          <div className="text-center space-y-2 pt-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Wallet className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-light tracking-wide text-foreground">
              Membership Deposit
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your deposit goes directly into your SwingIt wallet and can be used for trips or refunded when you leave
            </p>
          </div>

          {/* Deposit Card */}
          <Card className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-light text-primary">${FEES.MEMBERSHIP_DEPOSIT.toLocaleString()}</span>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-2">
                One-time refundable deposit per couple
              </p>
              
              {/* How it works */}
              <div className="mt-4 pt-4 border-t border-primary/20 space-y-2">
                <div className="flex items-start gap-2 text-xs text-foreground/80">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">1</span>
                  <span>Deposit goes into your personal SwingIt wallet</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-foreground/80">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">2</span>
                  <span>Use wallet funds to book exclusive trips with matched couples</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-foreground/80">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">3</span>
                  <span>Close account anytime - receive refund minus spent amount and fees</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Policy */}
          <button
            type="button"
            onClick={() => setShowRefundPolicy(!showRefundPolicy)}
            className="w-full flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground">Refund Policy</span>
            </div>
            <span className="text-xs text-muted-foreground">
              {showRefundPolicy ? "Hide" : "View details"}
            </span>
          </button>

          {showRefundPolicy && (
            <Card className="bg-muted/20 border-border">
              <CardContent className="p-4 space-y-3 text-sm">
                <h4 className="font-medium text-foreground">How refunds work</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  When you close your account, we refund your remaining wallet balance minus:
                </p>
                <ul className="space-y-2 text-xs">
                  <li className="flex justify-between text-muted-foreground">
                    <span>Amount spent on trips</span>
                    <span className="text-foreground">Deducted</span>
                  </li>
                  <li className="flex justify-between text-muted-foreground">
                    <span>Initial processing fee (2.9% + $0.30)</span>
                    <span className="text-foreground">~${depositFee.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between text-muted-foreground">
                    <span>Refund processing fee (2.9% + $0.30)</span>
                    <span className="text-foreground">~${refundFee.toFixed(2)}</span>
                  </li>
                </ul>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Example:</strong> If you never spend anything, your refund would be approximately <span className="text-primary font-medium">${netRefund.toFixed(2)}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Benefits */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Membership Includes
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <benefit.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Form */}
          <Card className="bg-card border-border">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Lock className="w-4 h-4" />
                <span>Secure payment</span>
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Card Number
                </label>
                <div className="relative">
                  <Input
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    className="bg-input border-border pl-10 h-12"
                  />
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    Expiry
                  </label>
                  <Input
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="bg-input border-border h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    CVC
                  </label>
                  <Input
                    value={cvc}
                    onChange={(e) =>
                      setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="123"
                    maxLength={4}
                    type="password"
                    className="bg-input border-border h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Cardholder Name
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name on card"
                  className="bg-input border-border h-12"
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={processing}
            className="w-full h-14 text-base tracking-wider font-light bg-primary hover:bg-primary/90 text-primary-foreground relative z-10"
          >
            {processing ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Deposit ${FEES.MEMBERSHIP_DEPOSIT.toLocaleString()}
              </>
            )}
          </Button>

          {/* Security Note */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-3 h-3" />
            <span>256-bit SSL encryption</span>
            <span className="text-border">|</span>
            <span>PCI compliant</span>
          </div>

          {/* Demo Note */}
          <p className="text-center text-xs text-muted-foreground/60 pt-4">
            Demo mode: Use any card number (e.g., 4242 4242 4242 4242)
          </p>
        </div>
      </div>
    </div>
  );
}
