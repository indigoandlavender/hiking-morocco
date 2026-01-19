"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Mountain } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Mountain className="w-5 h-5 text-terracotta" />
            <span className="font-serif text-sm md:text-base tracking-[0.08em] text-foreground whitespace-nowrap">
              HIKING MOROCCO
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/trails"
              className="text-xs tracking-[0.15em] uppercase hover:text-terracotta transition-colors"
            >
              Trails
            </Link>
            <Link
              href="/about"
              className="text-xs tracking-[0.15em] uppercase hover:text-terracotta transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-xs tracking-[0.15em] uppercase hover:text-terracotta transition-colors"
            >
              Contact
            </Link>

            {/* Plan Your Trek button */}
            <Link
              href="/contact"
              className="text-xs tracking-[0.15em] uppercase border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors whitespace-nowrap"
            >
              Plan Your Trek
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 tap-target"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-8 pt-4 space-y-1 border-t border-border">
            <Link
              href="/trails"
              className="block text-sm tracking-[0.15em] uppercase py-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              Trails
            </Link>
            <Link
              href="/about"
              className="block text-sm tracking-[0.15em] uppercase py-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-sm tracking-[0.15em] uppercase py-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-block text-sm tracking-[0.15em] uppercase border border-foreground px-6 py-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                Plan Your Trek
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
