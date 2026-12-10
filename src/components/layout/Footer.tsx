
import Link from "next/link";

import {
  Wheat,
  ShieldCheck,
  BadgeCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import { navigation } from "@/config/Navigation";
import { products } from "@/data/products";
import { siteConfig } from "@/config/site";
import Logo from "@/components/ui/logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const { contact, address, registration } = siteConfig;

  const fullAddress = [
    address.office,
    address.city,
    address.district,
    address.state,
    address.pincode,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="bg-primary-dark text-white">

      {/* Main Footer */}
      <Container className="py-16 lg:py-20">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div>

            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Ganpati Trader Home"
            >
              <Logo variant="dark" />
            </Link>

            <p className="mt-6 text-sm leading-relaxed text-white/65">
              {siteConfig.description}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Committed to quality, reliability and
              long-term business relationships.
            </p>

            {/* Business Registrations */}
            <div className="mt-6 flex flex-col gap-3">

              {registration.gstRegistered && (
                <div className="flex items-center gap-3 rounded-lg border border-gold/20 bg-gold/10 px-4 py-3">

                  <ShieldCheck
                    size={22}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-xs font-semibold text-gold">
                      GST Registered Business
                    </p>

                    {registration.gstin && (
                      <p className="mt-1 break-all text-xs text-white/65">
                        GSTIN: {registration.gstin}
                      </p>
                    )}
                  </div>

                </div>
              )}

              {registration.udyamRegistered && (
                <div className="flex items-center gap-3 rounded-lg border border-gold/20 bg-gold/10 px-4 py-3">

                  <BadgeCheck
                    size={22}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-xs font-semibold text-gold">
                      Udyam Registered Enterprise
                    </p>

                    {registration.udyamNumber && (
                      <p className="mt-1 break-all text-xs text-white/65">
                        {registration.udyamNumber}
                      </p>
                    )}
                  </div>

                </div>
              )}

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
          <div className="min-w-0">

            <h3 className="font-heading text-lg font-bold text-gold">
              Contact Us
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-gold" />

            <div className="space-y-5">

              {/* Office Address */}
              <div className="flex items-start gap-3">

                <MapPin size={21} className="shrink-0 text-gold" />

                <div>
                  <p className="text-sm font-semibold">
                    Office Address
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    {fullAddress}
                  </p>

                  {address.googleMapsUrl && (
                    <a
                      href={address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                    >
                      Get Directions
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-3">

                <Phone size={21} className="shrink-0 text-gold" />

                <div>
                  <p className="text-sm font-semibold">
                    Business Phone
                  </p>

                  {contact.phone && (
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="mt-1 block text-sm text-white/65 transition-colors hover:text-gold"
                    >
                      {contact.phone}
                    </a>
                  )}

                  {contact.alternatePhone && (
                    <a
                      href={`tel:${contact.alternatePhone.replace(/\s/g, "")}`}
                      className="mt-1 block text-sm text-white/65 transition-colors hover:text-gold"
                    >
                      {contact.alternatePhone}
                    </a>
                  )}

                </div>

              </div>

              {/* Business Email */}
              <div className="flex items-start gap-3">

                <Mail size={21} className="shrink-0 text-gold" />

                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    Business Email
                  </p>

                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 block break-all text-sm text-white/65 transition-colors hover:text-gold"
                    >
                      {contact.email}
                    </a>
                  )}

                </div>

              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-3">

                <Clock size={21} className="shrink-0 text-gold" />

                <div>
                  <p className="text-sm font-semibold">
                    Business Hours
                  </p>

                  <p className="mt-1 text-sm text-white/65">
                    {contact.businessHours}
                  </p>
                </div>

              </div>

              {/* WhatsApp */}
              {contact.whatsapp && (
                <div className="flex items-start gap-3">

                  <MessageCircle
                    size={21}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      WhatsApp
                    </p>

                    <a
                      href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Ganpati Trader, I would like to enquire about agricultural commodities.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-gold"
                    >
                      Chat on WhatsApp
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                </div>
              )}

            </div>

            {/* Quote Button */}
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
              © {currentYear} {siteConfig.name}.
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
