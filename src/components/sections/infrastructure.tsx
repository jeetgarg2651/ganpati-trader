import Image from "next/image";
import Link from "next/link";
import {
  Warehouse,
  Truck,
  ClipboardCheck,
  Network,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";

const infrastructure = [
  {
    id: "warehouse",
    icon: Warehouse,
    title: "Warehousing & Storage",
    image: "/images/infrastructure/warehouse.jpg",
    description:
      "Coordinating agricultural commodity storage and handling to support reliable bulk supply and business requirements.",
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Transportation & Logistics",
    image: "/images/infrastructure/logistics.jpg",
    description:
      "Coordinating transportation and logistics for efficient movement of agricultural commodities across India.",
  },
  {
    id: "quality",
    icon: ClipboardCheck,
    title: "Quality Assessment",
    image: "/images/infrastructure/quality.jpg",
    description:
      "Focusing on commodity quality, product specifications and industrial buyer requirements throughout procurement.",
  },
  {
    id: "procurement",
    icon: Network,
    title: "Procurement Network",
    image: "/images/infrastructure/procurement.jpg",
    description:
      "Connecting farmers, agricultural markets and trading partners to support consistent commodity procurement.",
  },
];

export default function Infrastructure() {
  return (
    <section
      id="infrastructure"
      className="bg-cream py-20 lg:py-28"
    >
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />

            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Infrastructure
            </span>

            <span className="h-px w-10 bg-gold" />
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-primary lg:text-5xl">
            Built for
            <span className="mt-2 block text-gold">
              Reliable Supply
            </span>
          </h2>

          <p className="mt-6 leading-relaxed text-muted">
            Supporting agricultural commodity trading through
            efficient procurement, coordinated logistics,
            quality-focused operations and reliable supply
            chain management.
          </p>

        </div>

        {/* Infrastructure Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {infrastructure.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Infrastructure Image */}
              <div className="relative h-64 overflow-hidden sm:h-72">

                <Image
                  src={item.image}
                  alt={`Illustrative image of ${item.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-primary-dark/60 to-transparent" />

                {/* Icon */}
                <div className="absolute bottom-5 left-6 rounded-xl bg-gold p-4 shadow-lg">
                  <item.icon
                    size={30}
                    className="text-primary-dark"
                  />
                </div>

                <span className="absolute right-3 top-3 rounded-md bg-black/50 px-3 py-1 text-xs text-white">
                  Illustrative Image
                </span>

              </div>

              {/* Card Content */}
              <div className="p-8">

                <h3 className="font-heading text-2xl font-bold text-primary">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-gold transition-all duration-500 group-hover:w-24" />

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Button */}
        <div className="mt-14 text-center">

          <Link
            href="/infrastructure"
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-8 py-4 font-bold text-white transition-colors hover:bg-primary-light"
          >
            Explore Our Infrastructure
            <ArrowUpRight size={21} />
          </Link>

        </div>

      </Container>
    </section>
  );
}
