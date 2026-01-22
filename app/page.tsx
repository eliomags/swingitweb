"use client";

import { useAppStore } from "@/lib/store";
import { WelcomeScreen } from "@/components/onboarding/welcome-screen";
import { PhoneScreen } from "@/components/onboarding/phone-screen";
import { VerifyScreen } from "@/components/onboarding/verify-screen";
import { PaymentScreen } from "@/components/onboarding/payment-screen";
import { ProfileScreen } from "@/components/onboarding/profile-screen";
import { QuestionnaireScreen } from "@/components/onboarding/questionnaire-screen";
import { AppShell } from "@/components/app/app-shell";
import { LandingPage } from "@/components/landing-page";

export default function Home() {
  const { 
    currentUser, 
    isAuthenticated,
    onboardingStep,
  } = useAppStore();

  // Determine what to show based on onboarding step
  const renderStep = () => {
    // If fully authenticated with completed questionnaire, show app
    if (isAuthenticated && currentUser?.questionnaireCompleted) {
      return <AppShell />;
    }

    switch (onboardingStep) {
      case "welcome":
        // Show landing page for first-time visitors
        return <LandingPage />;
      
      case "phone":
        return <PhoneScreen />;
      
      case "verify":
        return <VerifyScreen />;
      
      case "payment":
        return <PaymentScreen />;
      
      case "profile":
        return <ProfileScreen />;
      
      case "questionnaire":
        return <QuestionnaireScreen />;
      
      case "complete":
        return <AppShell />;
      
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {renderStep()}
    </main>
  );
}
