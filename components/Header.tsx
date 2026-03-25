"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/guide-pompe-a-chaleur",       label: "Guide 2026" },
  { href: "/comparatif-pac-air-eau-air-air", label: "Comparatif PAC" },
  { href: "/installateur/ile-de-france",  label: "Trouver un installateur" },
  { href: "/#simulateur",                 label: "Simuler mes aides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="PAC France – Accueil">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-eco-500 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white text-lg">🌿</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-black text-slate-800 text-lg leading-none">PAC France</p>
              <p className="text-xs text-slate-400 leading-none">Pompes à Chaleur 2026</p>
            </div>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-700 hover:bg-brand-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact" className="btn-primary text-sm px-4 py-2">
              Devis gratuit
            </Link>
          </div>

          {/* Burger mobile */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {open && (
          <nav
            id="mobile-menu"
            className="md:hidden py-3 border-t border-slate-100 space-y-1"
            aria-label="Navigation mobile"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/contact" className="btn-primary w-full text-sm py-2.5">
                Devis gratuit
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
