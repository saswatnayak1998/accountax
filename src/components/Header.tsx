'use client';

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/Container";
import Logo from "@/components/Logo";

const navigation = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/guides", label: "Guides" },
  { href: "/tax-center", label: "Tax Center" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-[var(--brand-gray)]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[var(--brand-accent)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/client-portal"
            className="inline-flex items-center justify-center rounded-md bg-[var(--brand-accent)] px-4 py-2 text-sm font-medium text-white hover:brightness-95 transition-colors"
          >
            Client Portal
          </Link>
        </div>
        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-[var(--brand-ink)]"
          onClick={() => setIsMobileMenuOpen((s) => !s)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            {isMobileMenuOpen ? (
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M3.75 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
            )}
          </svg>
        </button>
      </Container>
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-black/5 bg-white">
          <Container>
            <ul className="flex flex-col py-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-2 py-3 hover:bg-gray-50 text-[var(--brand-gray)] hover:text-[var(--brand-accent)]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="px-2 py-3">
                <Link
                  href="/client-portal"
                  className="inline-flex w-full items-center justify-center rounded-md bg-[var(--brand-accent)] px-4 py-2 text-sm font-medium text-white hover:brightness-95"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Client Portal
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
} 