import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe2, MessageSquareText, Users, LineChart } from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Diaspora-ready capture",
    body: "Forms that handle time zones, currencies, and remote buyers. Collect WhatsApp, email, and preferred call windows automatically.",
    accent: "bg-emerald-700/10 text-emerald-700",
  },
  {
    icon: MessageSquareText,
    title: "Follow-up that never sleeps",
    body: "Automated nudges and reminders so a lead from Houston or Abuja gets a reply within hours, not weeks.",
    accent: "bg-teal-700/10 text-teal-700",
  },
  {
    icon: Users,
    title: "Qualify before you call",
    body: "Budget, timeline, and location captured up front — so you spend your day on buyers who are ready to move.",
    accent: "bg-amber-600/10 text-amber-700",
  },
  {
    icon: LineChart,
    title: "See what's working",
    body: "A simple pipeline view shows where every deal stands, from first inquiry to signed contract.",
    accent: "bg-emerald-700/10 text-emerald-700",
  },
];

export function Features() {
  return (
    <section id="features" className="border-b border-emerald-900/10 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Why NaijaNest
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-emerald-950 md:text-4xl">
            Everything a Nigerian agent needs — free.
          </h2>
          <p className="mt-4 text-lg text-emerald-900/60">
            No bloated CRM. Just the tools that help you win clients at home and
            across the diaspora.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((f) => (
            <Card
              key={f.title}
              className="group rounded-2xl border-emerald-900/10 bg-emerald-50/40 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader>
                <div
                  className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${f.accent}`}
                >
                  <f.icon className="h-5 w-5" />
                </div>
                <CardTitle className="font-serif text-xl text-emerald-950">
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-emerald-900/70">
                  {f.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          id="how"
          className="mt-16 grid gap-6 rounded-2xl border border-emerald-900/10 bg-emerald-900 p-8 text-emerald-50 md:grid-cols-3 md:p-10"
        >
          {[
            { step: "01", title: "Share your link", body: "Drop your NaijaNest link on Instagram, WhatsApp, or your listings." },
            { step: "02", title: "Capture & qualify", body: "Buyers fill a short form — you get their budget, city, and timeline." },
            { step: "03", title: "Close the deal", body: "Follow up with reminders and track every lead to a signed contract." },
          ].map((s) => (
            <div key={s.step}>
              <div className="font-serif text-3xl font-bold text-emerald-300">
                {s.step}
              </div>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-emerald-100/70">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}