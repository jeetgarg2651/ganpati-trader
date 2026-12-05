import Link from "next/link";

import {
  Wheat,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import { navigation } from "@/config/Navigation";
import { products } from "@/data/products";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">

      {/* Main Footer */}
      <Container className="py-16 lg:py-20">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div>

            <Link href="/" className="inline-flex items-center gap-3">

              <div className="rounded-xl bg-gold p-3">
                <Wheat
                  size={32}
                  className="text-primary-dark"
                />
              </div>

              <div>
                <h2 className="font-heading text-xl font-extrabold">
                  GANPATI TRADER
                </h2>

                <p className="mt-1 text-xs text-gold">
                  Rooted in Agriculture.
                </p>
              </div>

            </Link>

            <p className="mt-6 text-sm leading-relaxed text-white/65">
              A trusted agricultural commodity trading
              company connecting farmers, agricultural
              markets and industries across India.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Committed to quality, reliability and
              long-term business relationships.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gold/20 bg-gold/10 px-4 py-3">

              <ShieldCheck
                size={20}
                className="text-gold"
              />

              <span className="text-xs font-semibold text-gold">
                GST Registered Business
              </span>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="font-heading text-lg font-bold text-gold">
              Quick Links
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-gold" />

            <ul className="space-y-3">

              {navigation.map((item) => (
                <li key={item.href}>

                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-gold"
                  >

                    <ChevronRight
                      size={15}
                      className="text-gold transition-transform group-hover:translate-x-1"
                    />

                    {item.label}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Products */}
          <div>

            <h3 className="font-heading text-lg font-bold text-gold">
              Our Commodities
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-gold" />

            <ul className="space-y-3">

              {products.map((product) => (
                <li key={product.id}>

                  <Link
                    href={`/contact?product=${product.id}`}
                    className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-gold"
                  >

                    <ChevronRight
                      size={15}
                      className="text-gold transition-transform group-hover:translate-x-1"
                    />

                    {product.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Contact Information */}
          <div>

            <h3 className="font-heading text-lg font-bold text-gold">
              Contact Us
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-gold" />

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin
                  size={21}
                  className="shrink-0 text-gold"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Business Location
                  </p>

                  <p className="mt-1 text-sm text-white/65">
                    India
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-3">

                <Phone
                  size={21}
                  className="shrink-0 text-gold"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Business Phone
                  </p>

                  <p className="mt-1 text-sm text-white/65">
                    Coming Soon
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-3">

                <Mail
                  size={21}
                  className="shrink-0 text-gold"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Business Email
                  </p>

                  <p className="mt-1 text-sm text-white/65">
                    Coming Soon
                  </p>
                </div>

              </div>

            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-gold px-6 py-3 font-bold text-primary-dark transition-colors hover:bg-gold-light"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </Container>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <Container className="py-6">

          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">

            <p className="text-sm text-white/50">
              © {currentYear} Ganpati Trader.
              All rights reserved.
            </p>

            <div className="flex items-center gap-6">

              <Link
                href="/privacy-policy"
                className="text-sm text-white/60 transition-colors hover:text-gold"
              >
                Privacy Policy
              </Link>

              <Link
                href="/contact"
                className="text-sm text-white/60 transition-colors hover:text-gold"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </Container>

      </div>

    </footer>
  );
}
