import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Props = {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
};

const plans = [
  { id: "starter", name: "Starter", desc: "Solo agent, up to 50 leads/mo" },
  { id: "growth", name: "Growth", desc: "Small team, unlimited leads" },
  { id: "diaspora", name: "Diaspora", desc: "Multi-currency & remote buyers" },
];

export function LeadForm({ selectedPlan, onPlanChange }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    budget: "",
    message: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please add your name and email.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      toast.success("You're on the list! We'll reach out within 48 hours.");
    }, 900);
  };

  return (
    <section id="lead" className="bg-emerald-50/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-5">
        <div className="md:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Get started
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-emerald-950 md:text-4xl">
            Claim your free workspace.
          </h2>
          <p className="mt-4 text-lg text-emerald-900/60">
            Tell us about your business and we'll set you up — completely free,
            no card required. Perfect for agents serving Nigeria and Nigerians
            abroad.
          </p>

          <div className="mt-8 space-y-3">
            {[
              "Free forever for solo agents",
              "Diaspora-friendly lead capture",
              "WhatsApp & email follow-ups",
              "No setup fee, cancel anytime",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                <span className="text-sm font-medium text-emerald-900/80">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <Card className="rounded-2xl border-emerald-900/10 bg-white shadow-xl shadow-emerald-900/5">
            <CardContent className="p-6 md:p-8">
              {done ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700/10">
                    <CheckCircle2 className="h-7 w-7 text-emerald-700" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-emerald-950">
                    You're all set, {form.name.split(" ")[0] || "friend"}!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-emerald-900/60">
                    We've received your details. A member of our team will reach
                    out within 48 hours to activate your free workspace.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 rounded-full border-emerald-700/30 text-emerald-900 hover:bg-emerald-50"
                    onClick={() => {
                      setDone(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        location: "",
                        budget: "",
                        message: "",
                      });
                    }}
                  >
                    Submit another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-emerald-950">
                        Full name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Chidinma Okafor"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="rounded-xl border-emerald-900/15 focus-visible:ring-emerald-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-emerald-950">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@agency.com"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="rounded-xl border-emerald-900/15 focus-visible:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-emerald-950">
                        Phone / WhatsApp
                      </Label>
                      <Input
                        id="phone"
                        placeholder="+234 800 000 0000"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="rounded-xl border-emerald-900/15 focus-visible:ring-emerald-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-emerald-950">
                        Where are you based?
                      </Label>
                      <Input
                        id="location"
                        placeholder="Lagos, Nigeria"
                        value={form.location}
                        onChange={(e) => update("location", e.target.value)}
                        className="rounded-xl border-emerald-900/15 focus-visible:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-emerald-950">Monthly budget</Label>
                    <Select
                      value={form.budget}
                      onValueChange={(v) => update("budget", v)}
                    >
                      <SelectTrigger className="rounded-xl border-emerald-900/15 focus:ring-emerald-600">
                        <SelectValue placeholder="Select a range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-1m">Under ₦1M</SelectItem>
                        <SelectItem value="1m-5m">₦1M – ₦5M</SelectItem>
                        <SelectItem value="5m-20m">₦5M – ₦20M</SelectItem>
                        <SelectItem value="20m-plus">₦20M+</SelectItem>
                        <SelectItem value="diaspora">
                          Diaspora (foreign currency)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-emerald-950">Choose your plan</Label>
                    <RadioGroup
                      value={selectedPlan}
                      onValueChange={onPlanChange}
                      className="grid gap-3 sm:grid-cols-3"
                    >
                      {plans.map((p) => (
                        <Label
                          key={p.id}
                          htmlFor={p.id}
                          className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3 transition-colors ${
                            selectedPlan === p.id
                              ? "border-emerald-700 bg-emerald-50"
                              : "border-emerald-900/15 hover:bg-emerald-50/50"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value={p.id} id={p.id} />
                            <span className="text-sm font-semibold text-emerald-950">
                              {p.name}
                            </span>
                          </div>
                          <span className="text-xs text-emerald-900/60">
                            {p.desc}
                          </span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-emerald-950">
                      Anything else? (optional)
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your listings or the clients you're targeting..."
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className="min-h-24 rounded-xl border-emerald-900/15 focus-visible:ring-emerald-600"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-emerald-700 py-6 text-base font-semibold text-white shadow-md shadow-emerald-700/20 hover:bg-emerald-800"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Claim my free workspace
                      </>
                    )}
                  </Button>
                  <p className="text-center text-xs text-emerald-900/50">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}