import Link from "next/link";
import {
  Sprout,
  ClipboardCheck,
  Warehouse,
  Truck,
  Factory,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";

const operations = [
  {
    number: "01",
    icon: Sprout,
    title: "Agricultural Procurement",
    description:
      "Sourcing agricultural commodities from farmers and agricultural markets through trusted business relationships.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Quality Assessment",
    description:
      "Focusing on commodity quality and specifications according to industrial buyer requirements.",
  },
  {
    number: "03",
    icon: Warehouse,
    title: "Bulk Trading & Handling",
    description:
      "Managing bulk agricultural commodity requirements and coordinating efficient product handling.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Transportation & Logistics",
    description:
      "Coordinating transportation and logistics for reliable commodity delivery across India.",
  },
  {
    number: "05",
    icon: Factory,
    title: "Industrial Supply",
    description:
      "Connecting agricultural markets with processing plants, manufacturing units and industrial buyers.",
  },
  {
    number: "06",
    icon: Handshake,
    title: "Business Partnerships",
    description:
      "Building long-term business relationships through transparency, commitment and mutual growth.",
  },
];

export default function Operations() {
  return (
    <section
      id="operations"
      className="relative overflow-hidden bg-primary-dark py-20 text-white lg:py-28"
    >
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />

            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              How We Operate
            </span>

            <span className="h-px w-10 bg-gold" />
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight lg:text-5xl">
            From Farms to
            <span className="mt-2 block text-gold">
              Industries
            </span>
          </h2>

          <p className="mt-6 leading-relaxed text-white/70">
            Connecting agricultural producers with industrial
            buyers through reliable procurement, bulk trading
            and coordinated supply chain operations.
          </p>

        </div>

        {/* Operations Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {operations.map((operation) => (
            <article
              key={operation.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-gold/50 hover:bg-white/10"
            >

              {/* Icon and Step Number */}
              <div className="mb-7 flex items-center justify-between">

                <div className="rounded-xl border border-gold/20 bg-gold/10 p-4 transition-colors group-hover:bg-gold/20">
                  <operation.icon
                    size={32}
                    className="text-gold"
                  />
                </div>

                <span className="text-5xl font-extrabold text-white/10 transition-colors group-hover:text-gold/30">
                  {operation.number}
                </span>

              </div>

              {/* Operation Title */}
              <h3 className="font-heading text-xl font-bold text-white">
                {operation.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                {operation.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 h-1 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-20" />

            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 md:flex-row">

          <div>
            <h3 className="font-heading text-2xl font-bold">
              Your Reliable Supply Chain Partner
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Connecting agriculture with industrial opportunities.
            </p>
          </div>

          <Link
            href="/operations"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-gold px-7 py-4 font-bold text-primary-dark transition-colors hover:bg-gold-light"
          >
            Explore Our Operations
            <ArrowUpRight size={20} />
          </Link>

        </div>

      </Container>
    </section>
  );
}
