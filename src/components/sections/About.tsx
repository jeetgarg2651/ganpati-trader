import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Handshake,
} from "lucide-react";

import Container from "@/components/ui/Container";

const highlights = [
  "Direct Agricultural Procurement",
  "Quality-Focused Commodity Supply",
  "Reliable Bulk Trading",
  "Long-Term Business Relationships",
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "GST Registered",
    description: "Transparent Business Practices",
  },
  {
    icon: Truck,
    title: "Pan India Supply",
    description: "Reliable Commodity Distribution",
  },
  {
    icon: Handshake,
    title: "B2B Partnerships",
    description: "Built on Trust and Commitment",
  },
];

export default function About() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Company Image */}
          <div className="relative">
            <div className="relative h-[380px] overflow-hidden rounded-2xl lg:h-[520px]">
              <Image
                src="/images/gallery/about-company.jpg"
                alt="Illustrative agricultural commodity warehouse"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-primary p-6 text-white sm:right-auto">
              <p className="text-2xl font-bold text-gold">
                Ganpati Trader
              </p>
              <p className="mt-2 text-sm text-white/80">
                Your Trusted Agricultural Trading Partner
              </p>
            </div>
          </div>

          {/* Company Information */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-sm font-bold uppercase tracking-widest text-primary">
                About Our Company
              </span>
            </div>

            <h2 className="font-heading text-4xl font-extrabold leading-tight text-primary lg:text-5xl">
              Rooted in Agriculture.
              <span className="mt-2 block text-gold">
                Driven by Trust.
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-muted">
              Ganpati Trader is an agricultural commodity
              trading company connecting farmers, agricultural
              markets and industrial buyers across India.
            </p>

            <p className="mt-4 leading-relaxed text-muted">
              We focus on reliable procurement, bulk trading
              and consistent supply of agricultural commodities,
              building strong business relationships through
              quality, transparency and commitment.
            </p>

            {/* Business Highlights */}
            <div className="mt-7 space-y-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={22}
                    className="shrink-0 text-primary"
                  />
                  <span className="font-medium text-primary">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-primary px-7 py-4 font-semibold text-white transition-colors hover:bg-primary-light"
            >
              Know More About Us
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        {/* Trust Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-5 rounded-xl border border-border bg-white p-7 transition-shadow hover:shadow-lg"
            >
              <div className="rounded-xl bg-cream p-4">
                <item.icon
                  size={30}
                  className="text-primary"
                />
              </div>

              <div>
                <h3 className="font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
