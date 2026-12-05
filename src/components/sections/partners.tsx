import Image from "next/image";
import Link from "next/link";

import {
  Building2,
  Handshake,
  ShieldCheck,
  Factory,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import { partners } from "@/data/partners";

const values = [
  {
    icon: Handshake,
    title: "Long-Term Relationships",
    description: "Building lasting business connections.",
  },
  {
    icon: ShieldCheck,
    title: "Business Transparency",
    description: "Commitment to responsible trading.",
  },
  {
    icon: Factory,
    title: "Industrial Supply",
    description: "Connecting agriculture with industries.",
  },
];

export default function Partners() {
  return (
    <section
      id="partners"
      className="bg-white py-20 lg:py-28"
    >
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-px w-10 bg-gold" />

            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Business Relationships
            </span>

            <span className="h-px w-10 bg-gold" />

          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-primary lg:text-5xl">

            Trusted by Industry.

            <span className="mt-2 block text-gold">
              Built on Relationships.
            </span>

          </h2>

          <p className="mt-6 leading-relaxed text-muted">
            Connecting agricultural markets with industrial
            buyers across India through reliable commodity
            supply, transparency and long-term business
            relationships.
          </p>

        </div>

        {/* Company Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {partners.map((partner) => (
            <article
              key={partner.id}
              className="group flex min-h-64 flex-col items-center justify-center rounded-2xl border border-border bg-cream/50 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-xl"
            >

              {/* Company Logo or Default Icon */}
              <div className="relative mb-6 flex h-24 w-44 items-center justify-center">

                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="176px"
                    className="object-contain"
                  />
                ) : (
                  <div className="rounded-2xl bg-white p-5 shadow-sm">

                    <Building2
                      size={42}
                      className="text-primary transition-transform duration-300 group-hover:scale-110"
                    />

                  </div>
                )}

              </div>

              {/* Company Name */}
              <h3 className="font-heading text-2xl font-bold text-primary">
                {partner.name}
              </h3>

              <p className="mt-3 text-sm font-medium text-muted">
                {partner.category}
              </p>

              <div className="mt-6 h-1 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-20" />

            </article>
          ))}

        </div>

        {/* Business Values */}
        <div className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-3">

          {values.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >

              <div className="mb-5 rounded-full bg-cream p-5">

                <item.icon
                  size={32}
                  className="text-primary"
                />

              </div>

              <h3 className="text-lg font-bold text-primary">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-muted">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        {/* Business Enquiry */}
        <div className="mt-16 flex flex-col items-center justify-between gap-8 rounded-2xl bg-primary p-8 text-white md:flex-row lg:p-12">

          <div>

            <h3 className="font-heading text-3xl font-bold">
              Let's Grow Together.
            </h3>

            <p className="mt-3 max-w-xl text-white/75">
              Looking for a reliable agricultural commodity
              supplier? Connect with Ganpati Trader to discuss
              your industrial procurement requirements.
            </p>

          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-gold px-8 py-4 font-bold text-primary-dark transition-colors hover:bg-gold-light"
          >
            Become a Business Partner
            <ArrowUpRight size={21} />
          </Link>

        </div>

      </Container>
    </section>
  );
}
