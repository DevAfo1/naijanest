import { Home, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-emerald-900/10 bg-emerald-950 text-emerald-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <Home className="h-5 w-5" />
            </span>
            <span className="font-serif text-xl font-bold text-white">
              NaijaNest
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-emerald-100/60">
            Free lead capture and follow-up for Nigerian real estate agents
            serving clients at home and in the diaspora.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-emerald-100/70">
            <li>
              <a href="#features" className="transition-colors hover:text-white">
                Why Us
              </a>
            </li>
            <li>
              <a href="#how" className="transition-colors hover:text-white">
                How It Works
              </a>
            </li>
            <li>
              <a href="#lead" className="transition-colors hover:text-white">
                Get Started
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-emerald-100/70">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-400" />
              hello@naijanest.ng
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-400" />
              +234 800 000 0000
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-100/10 py-6 text-center text-xs text-emerald-100/50">
        © {new Date().getFullYear()} NaijaNest. Built for Nigerian real estate.
      </div>
    </footer>
  );
}