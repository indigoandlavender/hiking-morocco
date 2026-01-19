import Link from "next/link";
import { Mountain, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(var(--footer-background))] text-[hsl(var(--footer-foreground))]">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-16 py-16">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-serif text-2xl md:text-3xl mb-4">
              Trail Notes from Morocco
            </h3>
            <p className="text-white/60 mb-8">
              Stories from the Atlas peaks, hidden valleys, and ancient paths.
              Delivered occasionally.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white/5 border border-white/20 px-4 py-3 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-[hsl(var(--footer-background))] text-xs tracking-[0.15em] uppercase hover:bg-white/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Mountain className="w-5 h-5" />
              <span className="font-serif tracking-[0.08em]">
                HIKING MOROCCO
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Discover Morocco's most breathtaking hiking and trekking routes
              through the Atlas Mountains, Sahara Desert, and ancient valleys.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/trails"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  All Trails
                </Link>
              </li>
              <li>
                <Link
                  href="/trails?region=atlas"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Atlas Mountains
                </Link>
              </li>
              <li>
                <Link
                  href="/trails?region=sahara"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Sahara Desert
                </Link>
              </li>
              <li>
                <Link
                  href="/trails?region=rif"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Rif Mountains
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/about#guides"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Our Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/about#safety"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Safety Tips
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-white/40" />
                <span className="text-white/60 text-sm">
                  Marrakech, Morocco
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-white/40" />
                <a
                  href="mailto:hello@hikingmorocco.com"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  hello@hikingmorocco.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-16 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-xs">
              &copy; {new Date().getFullYear()} Hiking Morocco. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-white/40 hover:text-white/60 transition-colors text-xs"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/40 hover:text-white/60 transition-colors text-xs"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
