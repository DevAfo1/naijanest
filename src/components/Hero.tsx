import {
  ArrowRight,
  Check,
  Globe2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f5ee]">
      <div className="pointer-events-none absolute -right-36 -top-40 size-[520px] rounded-full bg-[#e7eadb] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-[-10rem] size-[440px] rounded-full bg-[#f2e8d3] opacity-70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#16433420] bg-white/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#315d49] shadow-sm sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-[#c69551]" />
            A calmer sales desk for property teams
          </div>

          <h1 className="max-w-[680px] font-serif text-[clamp(2.85rem,6.1vw,5.25rem)] font-medium leading-[0.99] tracking-[-0.055em] text-[#173c31]">
            Find the right buyer.
            <br />
            <span className="italic text-[#65866c]">Keep every deal moving.</span>
          </h1>

          <p className="mt-7 max-w-[530px] text-base leading-7 text-[#596b60] sm:text-lg sm:leading-8">
            Bring buyer inquiries, property interests, WhatsApp follow-ups and
            deal progress into one place—built around how property is sold
            across Nigeria.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-[54px] rounded-full bg-[#164334] px-7 text-[14px] font-semibold text-white shadow-[0_12px_26px_#16433424] transition-transform hover:-translate-y-0.5 hover:bg-[#0f3528]"
            >
              <a href="/workspace">
                Try the free workspace
                <ArrowRight className="ml-2.5 size-4" />
              </a>
            </Button>
            <a
              href="#features"
              className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-[#315344] transition-colors hover:bg-white/70"
            >
              Explore the toolkit
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#173c3118] pt-6">
            <div className="flex -space-x-2">
              {[
                { initials: "LA", color: "bg-[#d5a878]" },
                { initials: "TO", color: "bg-[#91a78a]" },
                { initials: "AE", color: "bg-[#c6b7a0]" },
              ].map((person) => (
                <span
                  key={person.initials}
                  className={`flex size-9 items-center justify-center rounded-full border-2 border-[#f7f5ee] ${person.color} text-[10px] font-bold text-white`}
                >
                  {person.initials}
                </span>
              ))}
            </div>
            <p className="text-xs leading-5 text-[#67786d]">
              For independent agents,
              <br className="sm:hidden" /> brokerages and property teams
            </p>
            <div className="hidden h-8 w-px bg-[#173c3120] sm:block" />
            <div className="flex items-center gap-2 text-xs font-semibold text-[#315344]">
              <Globe2 className="size-4 text-[#7d9a77]" />
              Nigeria + diaspora
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
          <div className="absolute -right-4 top-8 size-20 rounded-full border border-[#d6bb84]/50 sm:-right-8 sm:size-28" />
          <div className="absolute -bottom-5 left-8 size-12 rounded-full bg-[#d9c897]/50 blur-sm" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#e9ede4] p-3 shadow-[0_28px_80px_#263c2d20] sm:rounded-[2.4rem] sm:p-4">
            <div className="relative overflow-hidden rounded-[1.45rem] bg-[#dbe5d8] sm:rounded-[1.8rem]">
              <svg
                viewBox="0 0 600 480"
                className="block aspect-[1.17/1] w-full"
                role="img"
                aria-label="Illustration of a modern home surrounded by greenery"
              >
                <defs>
                  <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#e9eee2" />
                    <stop offset="100%" stopColor="#c6d9cd" />
                  </linearGradient>
                  <linearGradient id="facade" x1="0" x2="0.9" y1="0" y2="1">
                    <stop offset="0%" stopColor="#f8f3e8" />
                    <stop offset="100%" stopColor="#e5dece" />
                  </linearGradient>
                </defs>
                <rect width="600" height="480" fill="url(#sky)" />
                <circle cx="476" cy="93" r="44" fill="#f2d89e" opacity=".8" />
                <path
                  d="M0 293c74-48 141-47 217-7 76 41 132 22 203-9 69-30 123-26 180 13v190H0V293Z"
                  fill="#a5b99d"
                />
                <path
                  d="M0 347c104-50 183-16 270 11 88 27 169-33 330-9v131H0V347Z"
                  fill="#809c7e"
                />
                <path d="m125 220 174-132 175 132v187H125V220Z" fill="url(#facade)" />
                <path d="m109 222 190-147 192 147-18 17-174-133-172 133-18-17Z" fill="#536e59" />
                <path d="M302 142h126v247H302z" fill="#e1d9c9" />
                <path d="M325 164h81v78h-81z" fill="#769487" />
                <path d="M325 254h81v135h-81z" fill="#cabd9e" />
                <path d="M339 272h52v117h-52z" fill="#536b5c" />
                <circle cx="380" cy="329" r="3" fill="#e7cf91" />
                <path d="M158 253h105v96H158z" fill="#829a88" />
                <path d="M170 264h81v75h-81z" fill="#cfddd0" />
                <path d="M207 264v75M170 301h81" stroke="#718a77" strokeWidth="5" />
                <path d="M89 406h418l93 74H0l89-74Z" fill="#c6b99b" opacity=".72" />
                <path d="M90 407h420" stroke="#f1ead8" strokeWidth="7" opacity=".7" />
                <g fill="#57775d">
                  <circle cx="106" cy="321" r="34" />
                  <circle cx="78" cy="344" r="24" />
                  <circle cx="511" cy="303" r="42" />
                  <circle cx="541" cy="337" r="28" />
                </g>
                <g fill="#d2bb82">
                  <circle cx="108" cy="324" r="5" />
                  <circle cx="85" cy="348" r="4" />
                  <circle cx="514" cy="307" r="5" />
                  <circle cx="539" cy="338" r="4" />
                </g>
              </svg>

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.11em] text-[#345542] shadow-sm backdrop-blur sm:left-6 sm:top-6 sm:px-3.5">
                <Sparkles className="size-3.5 text-[#b58d50]" />
                Your property pipeline
              </div>

              <div className="absolute bottom-4 left-4 right-4 rounded-[1.2rem] border border-white/70 bg-white/95 p-4 shadow-[0_14px_32px_#233d2c20] backdrop-blur sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e9eee4] text-xs font-bold text-[#315344]">
                      AO
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#183d31] sm:text-sm">
                        Viewing to arrange
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#718078] sm:text-xs">
                        Lekki, Lagos · Amara Okafor
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#edf3e8] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#4c7554] sm:text-[10px]">
                    Tomorrow
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#183d3110] pt-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#758279] sm:text-xs">
                    <MessageCircle className="size-3.5" />
                    3-bed terrace
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-[#315344] sm:text-xs">
                    ₦145M <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4 sm:px-3 sm:pt-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#79877b]">
                  Live pipeline
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-[#244636] sm:text-lg">
                  Every lead has a next step.
                </p>
              </div>
              <div className="flex size-9 items-center justify-center rounded-full bg-[#164334] text-[#f2d28d]">
                <Check className="size-4" />
              </div>
            </div>
          </div>

          <div className="absolute -left-2 top-[42%] hidden -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-[0_12px_35px_#263c2d1c] sm:flex xl:-left-5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#f4eee0] text-[#8b7142]">
              <MessageCircle className="size-4" />
            </span>
            <span>
              <span className="block text-[10px] font-bold text-[#264537]">One clear place</span>
              <span className="block text-[10px] text-[#77847a]">for every conversation</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
