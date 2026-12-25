import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Globe2, ShieldCheck, TrendingUp } from "lucide-react";

const stats = [
  { value: "₦0", label: "Setup fee" },
  { value: "48hrs", label: "Avg. response" },
  { value: "2 markets", label: "Home & diaspora" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-emerald-900/10 bg-gradient-to-br from-emerald-50 via-emerald-50 to-teal-100/60">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-teal-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-5 md:py-24">
        <div className="md:col-span-3">
          <Badge className="mb-6 rounded-full border-emerald-700/20 bg-emerald-700/10 px-3 py-1 text-emerald-800 hover:bg-emerald-700/10">
            <Globe2 className="mr-1.5 h-3.5 w-3.5" />
            Built for Nigeria & the diaspora
          </Badge>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-emerald-950 md:text-6xl">
            Turn property interest into{" "}
            <span className="text-emerald-700">closed deals.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-900/70">
            A free lead-capture and follow-up workspace for Nigerian real estate
            agents and developers. Capture buyers at home and abroad, qualify
            them, and never lose a hot lead again.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-emerald-700 px-7 text-white shadow-md shadow-emerald-700/20 hover:bg-emerald-800"
            >
              <a href="#lead">
                Start free — no card needed
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-emerald-700/30 bg-white/60 text-emerald-900 hover:bg-white"
            >
              <a href="#features">See how it works</a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-2xl font-bold text-emerald-900">
                  {s.value}
                </div>
                <div className="text-xs font-medium uppercase tracking-wide text-emerald-800/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-xl shadow-emerald-900/5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-900">
              <TrendingUp className="h-4 w-4 text-emerald-700" />
              Today's pipeline
            </div>
            <div className="space-y-3">
              {[
                { name: "Chidinma O.", city: "Lekki, Lagos", tag: "Hot" },
                { name: "Tunde A.", city: "London, UK", tag: "Diaspora" },
                { name: "Grace E.", city: "Abuja, FCT", tag: "Warm" },
                { name: "Emeka N.", city: "Toronto, CA", tag: "Diaspora" },
              ].map((lead) => (
                <div
                  key={lead.name}
                  className="flex items-center justify-between rounded-xl border border-emerald-900/5 bg-emerald-50/60 px-4 py-3 transition-colors hover:bg-emerald-50"
                >
                  <div>
                    <div className="text-sm font-semibold text-emerald-950">
                      {lead.name}
                    </div>
                    <div className="text-xs text-emerald-800/60">{lead.city}</div>
                  </div>
                  <span className="rounded-full bg-emerald-700/10 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    {lead.tag}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-3 text-xs font-medium text-emerald-50">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              Your data stays private and secure.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}