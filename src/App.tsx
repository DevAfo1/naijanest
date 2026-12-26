import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";
import { Workspace } from "@/components/Workspace";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState("");

  if (window.location.pathname.startsWith("/workspace")) {
    return (
      <>
        <Workspace />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-[#fbfaf6] text-[#173c31] antialiased">
      <Header />
      <main>
        <Hero />
        <Features />
        <LeadForm selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}