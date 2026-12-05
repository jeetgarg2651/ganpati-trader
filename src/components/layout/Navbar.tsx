"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wheat, Menu, X, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { navigation } from "@/config/Navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">

      <Container className="flex h-20 items-center justify-between gap-6">

        {/* Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
            <Wheat className="text-gold" size={26} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold uppercase leading-tight text-primary">
              {siteConfig.name}
            </h2>

            <p className="text-[10px] font-semibold tracking-[0.2em] text-muted">
              AGRO COMMODITIES
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "whitespace-nowrap text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href
                  ? "text-primary"
                  : "text-muted"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark xl:flex"
        >
          Get a Quote
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-primary xl:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </Container>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-white xl:hidden"
        >
          <Container className="flex flex-col gap-2 py-5">

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium",
                  pathname === item.href
                    ? "bg-cream text-primary"
                    : "text-muted hover:bg-cream"
                )}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-3 rounded-lg bg-primary px-5 py-3 text-center font-semibold text-white"
            >
              Request a Quote
            </Link>

          </Container>
        </nav>
      )}

    </header>
  );
}
