
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Handshake,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";

import Container from "@/components/ui/Container";
import EnquiryForm from "@/components/forms/EnquireyForm";
import { siteConfig } from "@/config/site";

interface Props {
  initialProduct?: string;
  initialType?: string;
}

export default function Contact({
  initialProduct = "",
  initialType = "domestic",
}: Props) {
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
    <section id="contact" className="bg-cream py-20 lg:py-28">

      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-widest text-gold">
            Contact Us
          </span>

          <h2 className="mt-4 font-heading text-4xl font-extrabold text-primary lg:text-5xl">
            Let's Build a Business Relationship
          </h2>

          <p className="mt-5 leading-relaxed text-muted">
            Connect with Ganpati Trader for agricultural
            commodity procurement, bulk supply and
            long-term business opportunities across India.
          </p>

        </div>

        <div className="grid items-start gap-8 lg:grid-cols-5">

          {/* Business Contact Information */}
          <div className="min-w-0 rounded-2xl bg-primary-dark p-7 text-white shadow-lg sm:p-9 lg:col-span-2">

            <Handshake size={40} className="text-gold" />

            <h3 className="mt-5 font-heading text-2xl font-bold">
              Get in Touch
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Our team is ready to assist you with
              commodity requirements and business enquiries.
            </p>

            <div className="my-8 h-px bg-white/10" />

            <div className="space-y-7">

              {/* Office Address */}
              <div className="flex items-start gap-4">

                <div className="shrink-0 rounded-lg bg-gold/10 p-3">
                  <MapPin size={22} className="text-gold" />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Office Address
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {fullAddress}
                  </p>

                  {address.googleMapsUrl && (
                    <a
                      href={address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
                    >
                      Get Directions
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">

                <div className="shrink-0 rounded-lg bg-gold/10 p-3">
                  <Phone size={22} className="text-gold" />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Call Us
                  </h4>

                  {contact.phone && (
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="mt-2 block text-sm text-white/65 hover:text-gold"
                    >
                      {contact.phone}
                    </a>
                  )}

                  {contact.alternatePhone && (
                    <a
                      href={`tel:${contact.alternatePhone.replace(/\s/g, "")}`}
                      className="mt-2 block text-sm text-white/65 hover:text-gold"
                    >
                      {contact.alternatePhone}
                    </a>
                  )}

                </div>

              </div>

              {/* Business Email */}
              <div className="flex items-start gap-4">

                <div className="shrink-0 rounded-lg bg-gold/10 p-3">
                  <Mail size={22} className="text-gold" />
                </div>

                <div className="min-w-0">
                  <h4 className="font-semibold">
                    Email Us
                  </h4>

                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-2 block break-all text-sm text-white/65 hover:text-gold"
                  >
                    {contact.email}
                  </a>
                </div>

              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4">

                <div className="shrink-0 rounded-lg bg-gold/10 p-3">
                  <Clock size={22} className="text-gold" />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Business Hours
                  </h4>

                  <p className="mt-2 text-sm text-white/65">
                    {contact.businessHours}
                  </p>
                </div>

              </div>

            </div>

            {/* WhatsApp Button */}
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Ganpati Trader, I would like to enquire about agricultural commodities.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] px-5 py-4 font-bold text-[#073b1b] transition-colors hover:bg-[#20bd5a]"
              >
                <MessageCircle size={22} />
                Chat on WhatsApp
                <ArrowUpRight size={18} />
              </a>
            )}

            {/* Registration Details */}
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">

              {registration.gstRegistered && (
                <div className="flex items-center gap-3">
                  <ShieldCheck
                    size={21}
                    className="shrink-0 text-gold"
                  />
                  <span className="text-sm text-white/80">
                    GST Registered Business
                  </span>
                </div>
              )}

              {registration.udyamRegistered && (
                <div className="flex items-center gap-3">
                  <BadgeCheck
                    size={21}
                    className="shrink-0 text-gold"
                  />
                  <span className="text-sm text-white/80">
                    Udyam Registered Enterprise
                  </span>
                </div>
              )}

            </div>

          </div>

          {/* Existing Enquiry Form */}
          <div className="min-w-0 lg:col-span-3">

            <EnquiryForm
              initialProduct={initialProduct}
              initialType={initialType}
            />

          </div>

        </div>

      </Container>

    </section>
  );
}
