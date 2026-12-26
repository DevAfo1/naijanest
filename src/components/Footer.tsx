import { ArrowUpRight, Home, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="about" className="bg-[#102e25] text-[#e9ede4]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_0.7fr_0.9fr] md:gap-16">
          <div>
            <a href="#" className="inline-flex items-center gap-3" aria-label="NaijaNest home">
              <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#f0d99f] text-[#173c31]">
                <Home className="size-5" strokeWidth={1.8} />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight text-white">
                NaijaNest
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#d3ddd3]/65">
              A practical workspace for Nigerian property teams to organize
              inquiries, follow-ups and deal progress.
            </p>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9c48e]">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#e6ebe3]/75">
              <li><a href="#features" className="transition-colors hover:text-white">What it does</a></li>
              <li><a href="#how" className="transition-colors hover:text-white">How it works</a></li>
              <li><a href="/workspace" className="transition-colors hover:text-white">Open workspace</a></li>
              <li><a href="#lead" className="transition-colors hover:text-white">Optional account</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9c48e]">
              Say hello
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#e6ebe3]/75">
              <li>
                <a href="mailto:hello@naijanest.ng" className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <Mail className="size-4 text-[#d9c48e]" />
                  hello@naijanest.ng
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-[#d9c48e]" />
                +234 800 000 0000
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[10px] text-[#d3ddd3]/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NaijaNest. Built with care in Nigeria.</span>
          <a href="#top" className="transition-colors hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
