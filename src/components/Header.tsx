import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, Menu, X } from "lucide-react";

const links = [
  { label: "Why Us", href: "#features" },
  { label: "How It Works", href: "#how" },
  { label: "Get Started", href: "#lead" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-emerald-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
            <Home className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-emerald-950">
            NaijaNest
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-emerald-900/70 transition-colors hover:text-emerald-700"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            className="rounded-full bg-emerald-700 px-5 text-white shadow-sm hover:bg-emerald-800"
          >
            <a href="#lead">Book a Free Call</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-emerald-900 hover:bg-emerald-100 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-900/10 bg-emerald-50 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-emerald-900/80"
              >
                {l.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-1 rounded-full bg-emerald-700 text-white hover:bg-emerald-800"
            >
              <a href="#lead" onClick={() => setOpen(false)}>
                Book a Free Call
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}