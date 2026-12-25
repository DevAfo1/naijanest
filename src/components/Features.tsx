import {
  ArrowRight,
  Globe2,
  LineChart,
  MessageSquareText,
  Users,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Globe2,
    title: "Work across time zones",
    body: "Capture buyer preferences from Lagos to London, with the context you need to follow up at the right moment.",
    tone: "bg-[#e9efe5] text-[#4f7457]",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Keep the conversation warm",
    body: "See who needs a reply, what you discussed, and the next step—without digging through scattered chats.",
    tone: "bg-[#f3ead9] text-[#987543]",
  },
  {
    number: "03",
    icon: Users,
    title: "Understand every buyer",
    body: "Keep budget, location and timing together so each conversation starts with useful context.",
    tone: "bg-[#e9e9df] text-[#66785e]",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Know what moves forward",
    body: "A clear pipeline helps you spot promising inquiries and see where each opportunity stands.",
    tone: "bg-[#e6edea] text-[#4c7770]",
  },
];

const steps = [
  {
    number: "01",
    title: "Share your page",
    body: "Add your NaijaNest link to your listings, social pages or WhatsApp profile.",
  },
  {
    number: "02",
    title: "Get the full picture",
    body: "Buyer interests and contact details arrive together, ready for a thoughtful reply.",
  },
  {
    number: "03",
    title: "Move things forward",
    body: "Organize follow-ups and keep every promising conversation on track.",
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
                Less chasing. More closing.
              </p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#173c31] sm:text-5xl">
                The details that make a great follow-up.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#68786e] sm:text-base sm:leading-7">
              Your next step should be easy to find. Keep the important parts of
              selling property close at hand.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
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
                A good rhythm, made simple
              </p>
              <h2 className="mt-4 max-w-md font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                From first hello to next steps.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#d3ddd3]/75 sm:text-base">
                No complicated setup. Just a more considered way to manage the
                people behind every property inquiry.
              </p>
              <a
                href="#lead"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ead49b] transition-colors hover:text-white"
              >
                Get started, free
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
