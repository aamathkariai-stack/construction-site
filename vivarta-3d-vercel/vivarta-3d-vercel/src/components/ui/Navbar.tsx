"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/cms", label: "Project CMS" },
  { href: "/crm", label: "CRM & BOQ" },
  { href: "/erp", label: "ERP" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0F1D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-500/40 bg-gold-500/10 text-gold-500">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wider text-white">VIVARTA 3D</div>
            <div className="text-[10px] uppercase tracking-widest text-gold-500">
              Construct &amp; Architecture • Pune / PCMC
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-medium uppercase tracking-wider transition ${
                  active ? "text-gold-500" : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/client-portal"
            className="rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-gold-500/60"
          >
            Customer Portal
          </Link>
          <Link
            href="/projects/vvt-2026-089"
            className="rounded-md bg-gold-500 px-3.5 py-2 text-xs font-bold text-[#0A0F1D] transition hover:bg-gold-400"
          >
            3D Walkthrough
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-white/15 p-2 text-gray-300 lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0A0F1D] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-gold-500"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link
                href="/client-portal"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-center text-xs font-semibold text-white"
              >
                Customer Portal
              </Link>
              <Link
                href="/projects/vvt-2026-089"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-gold-500 px-3 py-2 text-center text-xs font-bold text-[#0A0F1D]"
              >
                3D Walkthrough
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
