import {
  CalendarDays,
  ArrowRight,
  ClipboardList,
  LineChart,
  MapPin,
  MessageSquareText,
  Send,
  Users,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: MapPin,
    title: "Keep buyer context",
    body: "Save budget, location, source and property interest beside each buyer, whether they came from a referral or WhatsApp.",
    tone: "bg-[#e9efe5] text-[#4f7457]",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "See your pipeline",
    body: "Move each inquiry from first contact to viewing, offer and close. Your team can see what needs attention next.",
    tone: "bg-[#f3ead9] text-[#987543]",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Draft a thoughtful follow-up",
    body: "Prepare a personal message with the buyer and property details already in view. Review it, then send through your own app.",
    tone: "bg-[#e9e9df] text-[#66785e]",
  },
  {
    number: "04",
    icon: CalendarDays,
    title: "Put the next step on a date",
    body: "Set a follow-up day, see what is due and mark a conversation complete when you have reached out.",
    tone: "bg-[#e6edea] text-[#4c7770]",
  },
  {
    number: "05",
    icon: Send,
    title: "Stay in control of outreach",
    body: "Copy a message or open WhatsApp and email with a draft ready. NaijaNest never sends to a buyer on your behalf.",
    tone: "bg-[#f1e9e4] text-[#946b52]",
  },
  {
    number: "06",
    icon: LineChart,
    title: "Understand your activity",
    body: "Review your pipeline by stage and export your inquiries to CSV whenever you need a portable copy.",
    tone: "bg-[#e6edea] text-[#4c7770]",
  },
];

const steps = [
  {
    number: "01",
    title: "Capture the inquiry",
    body: "Add a buyer from a call, listing, referral or social conversation. Keep their budget and property interest together.",
  },
  {
    number: "02",
    title: "Choose the next step",
    body: "Set a follow-up date and move the conversation through your property pipeline.",
  },
  {
    number: "03",
    title: "Write it, review it, send it",
    body: "Prepare a personal message, make any edits, and send from your own WhatsApp or email account.",
  },
  {
    number: "04",
    title: "Learn and export",
    body: "See where your inquiries stand and download a CSV copy of your own workspace data.",
  },
];

export function Features() {
  return (
    <>
      <section id="features" className="bg-[#fbfaf6] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17d47] sm:text-[11px]">
                One clear view of your property sales
              </p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#173c31] sm:text-5xl">
                Inquiries in. Next steps clear.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#68786e] sm:text-base sm:leading-7">
              A practical workspace for everyday property sales—from first
              interest to viewing, offer and follow-through.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className="group rounded-[1.5rem] border border-[#173c3110] bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#173c3125] hover:bg-white hover:shadow-[0_18px_45px_#263c2d0b] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex size-11 items-center justify-center rounded-2xl ${feature.tone}`}
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-serif text-sm italic text-[#9aa59a]">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className="mt-7 font-serif text-[21px] font-semibold tracking-tight text-[#234535]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#738077]">
                    {feature.body}
                  </p>
                  <div className="mt-6 h-px w-8 bg-[#c5a36d] transition-all duration-300 group-hover:w-14" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" className="bg-[#173c31] py-20 text-[#f6f4eb] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dfc78e] sm:text-[11px]">
                The NaijaNest rhythm
              </p>
              <h2 className="mt-4 max-w-md font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                From first inquiry to a clear next move.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#d3ddd3]/75 sm:text-base">
                Start in your browser. Keep buyer conversations organized and
                choose when and how to contact each person.
              </p>
              <a
                href="/workspace"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ead49b] transition-colors hover:text-white"
              >
                Try the free workspace
                <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="grid gap-3 py-6 sm:grid-cols-[70px_1fr] sm:gap-5 sm:py-7"
                >
                  <span className="font-serif text-2xl italic text-[#c5ad76]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-white sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-[#d3ddd3]/70">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
