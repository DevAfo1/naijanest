import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  return (
    <div className="min-h-screen bg-emerald-50/40 text-slate-900 antialiased">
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