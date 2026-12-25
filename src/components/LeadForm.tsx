import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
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
import { getSignupErrorMessage } from "@/lib/signup-errors";

type Props = {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
};

const plans = [
  { id: "starter", name: "Starter", desc: "For a solo agent" },
  { id: "growth", name: "Growth", desc: "For a growing team" },
  { id: "diaspora", name: "Diaspora", desc: "For remote buyers" },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  location: "",
  budget: "",
  message: "",
  password: "",
  confirmPassword: "",
};

export function LeadForm({ selectedPlan, onPlanChange }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState(initialForm);

  const update = (key: keyof typeof initialForm, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Your passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const { createFirebaseAccount } = await import("@/lib/signup");
      await createFirebaseAccount({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        plan: selectedPlan,
        goals: form.message.trim(),
      });

      setForm((current) => ({
        ...current,
        password: "",
        confirmPassword: "",
      }));
      setDone(true);
      toast.success("Your NaijaNest account is ready.");
    } catch (error) {
      toast.error(getSignupErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lead" className="relative overflow-hidden bg-[#eff0e8] py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-36 -top-40 size-[480px] rounded-full bg-[#dfe8dc] opacity-80 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
        <div className="max-w-lg">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17d47] sm:text-[11px]">
            Your next chapter starts here
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-[#173c31] sm:text-5xl">
            Make room for better business.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#68786e] sm:text-base">
            Create your NaijaNest account and keep buyer details, follow-ups and
            next steps together in one workspace.
          </p>

          <div className="mt-9 space-y-4">
            {[
              "Built around Nigerian property conversations",
              "Buyer context and follow-ups, together",
              "Your account and profile, protected by Firebase",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#dce8d9] text-[#47714f]">
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
                <span className="text-sm font-medium leading-6 text-[#50665a]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-[#173c3118] pt-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#173c31] text-[#ead49b]">
              <ShieldCheck className="size-5" />
            </span>
            <p className="max-w-xs text-xs leading-5 text-[#6e7c72]">
              Firestore rules restrict your profile to its authenticated owner.
            </p>
          </div>
        </div>

        <Card className="relative rounded-[1.8rem] border border-white/80 bg-white shadow-[0_24px_70px_#263c2d12] sm:rounded-[2rem]">
          <CardContent className="p-5 sm:p-8 lg:p-10">
            {done ? (
              <div className="flex min-h-[440px] flex-col items-center justify-center px-2 py-10 text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-[#e8f0e5] text-[#47714f]">
                  <CheckCircle2 className="size-8" strokeWidth={1.7} />
                </span>
                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17d47]">
                  Account created
                </p>
                <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#173c31]">
                  Welcome, {form.name.split(" ")[0] || "friend"}.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-[#718078]">
                  Your NaijaNest profile has been saved. Your password is
                  managed by Firebase Authentication and is never stored in
                  your profile.
                </p>
                <Button
                  variant="outline"
                  className="mt-7 h-11 rounded-full border-[#173c3125] px-5 text-[#315344] hover:bg-[#f3f5ef]"
                  onClick={() => {
                    setDone(false);
                    setForm(initialForm);
                    onPlanChange("");
                  }}
                >
                  Back to the form
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a17d47]">
                      Start with the essentials
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#173c31] sm:text-[28px]">
                      Create your account
                    </h3>
                  </div>
                  <span className="hidden size-11 shrink-0 items-center justify-center rounded-2xl bg-[#edf1e9] text-[#638267] sm:flex">
                    <Send className="size-5" />
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs font-semibold text-[#40594b]">
                        Your name
                      </Label>
                      <Input
                        id="name"
                        autoComplete="name"
                        maxLength={120}
                        placeholder="e.g. Chidinma Okafor"
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        required
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs font-semibold text-[#40594b]">
                        Work email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        maxLength={320}
                        placeholder="you@agency.com"
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        required
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-xs font-semibold text-[#40594b]">
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={(event) => update("password", event.target.value)}
                        required
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-xs font-semibold text-[#40594b]">
                        Confirm password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        placeholder="Enter it again"
                        value={form.confirmPassword}
                        onChange={(event) => update("confirmPassword", event.target.value)}
                        required
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-xs font-semibold text-[#40594b]">
                        Phone / WhatsApp
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={40}
                        placeholder="+234 800 000 0000"
                        value={form.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-xs font-semibold text-[#40594b]">
                        Where are you based?
                      </Label>
                      <Input
                        id="location"
                        autoComplete="address-level2"
                        maxLength={120}
                        placeholder="Lagos, Nigeria"
                        value={form.location}
                        onChange={(event) => update("location", event.target.value)}
                        className="h-12 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget" className="text-xs font-semibold text-[#40594b]">
                      Typical buyer budget
                    </Label>
                    <Select
                      value={form.budget}
                      onValueChange={(value) => update("budget", value)}
                    >
                      <SelectTrigger id="budget" className="h-12 w-full rounded-xl border border-[#173c3120] bg-[#fcfcf9] px-4 text-left text-sm text-[#52655b] focus:outline-none focus:ring-2 focus:ring-[#779078]">
                        <SelectValue placeholder="Choose a range" />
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

                  <fieldset className="space-y-3">
                    <legend className="text-xs font-semibold text-[#40594b]">
                      What best describes your work?
                    </legend>
                    <RadioGroup
                      value={selectedPlan}
                      onValueChange={onPlanChange}
                      className="grid gap-2 sm:grid-cols-3"
                    >
                      {plans.map((plan) => (
                        <Label
                          key={plan.id}
                          htmlFor={plan.id}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors ${
                            selectedPlan === plan.id
                              ? "border-[#5c8062] bg-[#f0f4ed]"
                              : "border-[#173c3118] bg-[#fcfcf9] hover:bg-[#f6f7f2]"
                          }`}
                        >
                          <RadioGroupItem
                            value={plan.id}
                            id={plan.id}
                            className="mt-0.5 accent-[#315d49]"
                          />
                          <span>
                            <span className="block text-xs font-bold text-[#264537]">
                              {plan.name}
                            </span>
                            <span className="mt-1 block text-[10px] leading-4 text-[#7b877e]">
                              {plan.desc}
                            </span>
                          </span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </fieldset>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs font-semibold text-[#40594b]">
                      A note about your goals <span className="font-normal text-[#9aa49b]">(optional)</span>
                    </Label>
                    <Textarea
                      id="message"
                      maxLength={2000}
                      placeholder="What would make follow-up easier for you?"
                      value={form.message}
                      onChange={(event) => update("message", event.target.value)}
                      className="min-h-24 rounded-xl border-[#173c3120] bg-[#fcfcf9] px-4 py-3 text-sm text-[#173c31] placeholder:text-[#a3ada4] focus-visible:ring-[#779078]"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-[52px] w-full rounded-full bg-[#164334] text-sm font-semibold text-white shadow-[0_8px_20px_#16433420] transition-colors hover:bg-[#0f3528]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Creating your account...
                      </>
                    ) : (
                      <>
                        Create my account
                        <ArrowRight className="ml-2 size-4" />
                      </>
                    )}
                  </Button>
                  <p className="flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-[#869187]">
                    <ShieldCheck className="size-3.5 shrink-0" />
                    Your password is only used by Firebase Authentication.
                  </p>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
