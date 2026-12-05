import Image from "next/image";
import Link from "next/link";

import {
  Globe,
  Ship,
  ShieldCheck,
  Handshake,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import Container from "@/components/ui/Container";

const capabilities = [
  {
    icon: Globe,
    title: "Global Market Expansion",
    description:
      "Exploring international markets and new opportunities for agricultural commodity trading.",
  },
  {
    icon: Ship,
    title: "Export Vision",
    description:
      "Working towards international supply of quality Indian agricultural commodities.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Compliance",
    description:
      "Preparing for international quality standards, documentation and trade requirements.",
  },
  {
    icon: Handshake,
    title: "Global Partnerships",
    description:
      "Building future business relationships with international buyers and trading partners.",
  },
];

export default function GlobalTrade() {
  return (
    <section
      id="global-trade"
      className="relative overflow-hidden bg-primary-dark py-20 text-white lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

      <Container>

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>

            <div className="mb-6 flex items-center gap-3">

              <span className="h-px w-10 bg-gold" />

              <span className="text-sm font-bold uppercase tracking-widest text-gold">
                Global Trade & Export Vision
              </span>

            </div>

            <h2 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

              Rooted in India.

              <span className="mt-3 block text-gold">
                Looking Beyond Borders.
              </span>

            </h2>

            <p className="mt-7 text-base leading-relaxed text-white/75">
              Ganpati Trader is focused on expanding its
              vision beyond domestic agricultural commodity
              trading towards international business
              opportunities.
            </p>

            <p className="mt-4 text-base leading-relaxed text-white/75">
              With a strong foundation in agricultural
              procurement and industrial supply, we aim to
              connect Indian agricultural commodities with
              global markets through quality, reliability
              and trusted business relationships.
            </p>

            {/* Location Badge */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/10 px-5 py-3">

              <MapPin size={20} className="text-gold" />

              <span className="text-sm font-medium text-gold">
                India to Global Markets — Our Vision
              </span>

            </div>

            {/* Enquiry Button */}
            <div className="mt-9">

              <Link
                href="/contact?type=international"
                className="inline-flex items-center gap-3 rounded-lg bg-gold px-7 py-4 font-bold text-primary-dark transition-all duration-300 hover:-translate-y-1 hover:bg-gold-light"
              >
                International Business Enquiry

                <ArrowUpRight size={21} />

              </Link>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="group relative h-[400px] overflow-hidden rounded-3xl border border-white/10 sm:h-[500px]">

              <Image
                src="/images/gallery/global-trade.jpg"
                alt="Illustrative international shipping and global trade"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-primary-dark/90 via-transparent to-transparent" />

              <span className="absolute right-4 top-4 rounded-md bg-black/50 px-3 py-1 text-xs text-white">
                Illustrative Image
              </span>

              <div className="absolute bottom-8 left-8 right-8">

                <Globe
                  size={45}
                  className="mb-4 text-gold"
                />

                <h3 className="font-heading text-3xl font-bold">
                  Indian Agriculture.
                </h3>

                <p className="mt-2 text-xl font-semibold text-gold">
                  Global Ambitions.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Global Trade Capabilities */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {capabilities.map((item) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-gold/50 hover:bg-white/10"
            >

              <div className="mb-6 inline-flex rounded-xl bg-gold/10 p-4">

                <item.icon
                  size={30}
                  className="text-gold transition-transform duration-300 group-hover:scale-110"
                />

              </div>

              <h3 className="font-heading text-xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/65">
                {item.description}
              </p>

              <div className="mt-6 h-1 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-20" />

            </article>
          ))}

        </div>

      </Container>
    </section>
  );
}
