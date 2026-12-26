import { useState } from "react";
import { ArrowUpRight, Home, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Workspace", href: "/workspace" },
  { label: "What it does", href: "#features" },
  { label: "How it works", href: "#how" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#183d3212] bg-[#fbfaf6]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="NaijaNest home">
          <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#164334] text-[#f4d68a] shadow-sm">
            <Home className="size-5" strokeWidth={1.8} />
          </span>
          <span>
            <span className="block font-serif text-[21px] font-bold leading-none tracking-tight text-[#173c31]">
              NaijaNest
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#718078]">
              Property, in good hands
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#52655b] transition-colors hover:text-[#173c31]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            className="h-11 rounded-full bg-[#164334] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_#16433420] hover:bg-[#0f3528]"
          >
            <a href="/workspace">
              Open free workspace
              <ArrowUpRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex size-10 items-center justify-center rounded-full border border-[#183d3220] text-[#173c31] transition-colors hover:bg-[#edf0e9] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-[#183d3212] bg-[#fbfaf6] px-5 py-5 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#52655b] hover:bg-[#edf0e9] hover:text-[#173c31]"
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-3 h-11 rounded-full bg-[#164334] text-white hover:bg-[#0f3528]"
            >
              <a href="#lead" onClick={() => setOpen(false)}>
                Open free workspace
                <ArrowUpRight className="ml-2 size-4" />
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
