"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";

const MOBILE_MENU_ID = "landing-mobile-menu";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  const links = [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav
      aria-label="Primary"
      className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <div
        className={`w-full max-w-[1200px] mx-auto h-14 px-5 sm:px-6 flex items-center justify-between gap-4 min-w-0 rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "bg-[#090909]/95 backdrop-blur-md border-[#2a2a2a]"
            : "bg-[#090909]/80 backdrop-blur-md border-[#1f1f1f]"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" onClick={closeMobileMenu}>
          <BrandLogo size="md" eager />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-[14px] text-[#999] hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/login">
            <Button variant="secondary" size="sm">Sign in</Button>
          </Link>
          <Link
            href="https://github.com/7-Blocks/BluePrint"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="sm">
              <Star size={14} className="fill-[#f5b82e] text-[#f5b82e]" aria-hidden="true" />
              <span className="font-semibold text-black">100+</span>
              <span className="text-[#999]">GitHub stars</span>
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggleButtonRef}
          type="button"
          className="md:hidden w-11 h-11 shrink-0 flex items-center justify-center rounded-full text-[#999] hover:text-white hover:bg-[#141414] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={MOBILE_MENU_ID}
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id={MOBILE_MENU_ID}
          className="absolute top-[calc(3.5rem+0.5rem)] left-4 right-4 sm:left-6 sm:right-6 max-w-[1200px] mx-auto max-h-[calc(100dvh-5.5rem)] overflow-y-auto overflow-x-hidden bg-[#090909]/95 backdrop-blur-md border border-[#1f1f1f] rounded-2xl px-4 pt-3 pb-4 flex flex-col gap-1 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="min-h-[44px] px-3 py-2.5 flex items-center rounded-lg text-[15px] text-[#999] hover:text-white hover:bg-[#141414] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              onClick={closeMobileMenu}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-3 mt-1 border-t border-[#1a1a1a]">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 select-none rounded-full bg-[#141414] text-white hover:bg-[#1c1c1c] border border-[#262626] active:scale-[0.98] text-[14px] px-4 py-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Sign in
            </Link>
            <Link
              href="https://github.com/7-Blocks/BluePrint"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 select-none rounded-full bg-white text-black hover:bg-white/90 active:scale-[0.98] text-[14px] px-4 py-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <Star size={14} className="fill-[#f5b82e] text-[#f5b82e]" aria-hidden="true" />
              <span className="font-semibold text-black">100+</span>
              <span className="text-[#999]">GitHub stars</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
