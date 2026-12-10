
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  BadgeCheck,
  Truck,
  ArrowUpRight,
} from "lucide-react";

import { products } from "@/data/products";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,

    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.image],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const { registration } = siteConfig;

  return (
    <main className="min-h-screen bg-white">

      {/* Product Details */}
      <Container className="py-16 lg:py-24">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={product.image}
              alt={`${product.name} bulk supplier in Rajasthan`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product Information */}
          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-gold">
              {product.category}
            </span>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-primary-dark lg:text-5xl">
              {product.seoTitle}
            </h1>

            <p className="mt-3 text-xl text-gray-500">
              {product.name} | {product.hindiName}
            </p>

            <p className="mt-6 leading-relaxed text-gray-600">
              {product.description}
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
              Ganpati Traders, based in Aklera,
              Jhalawar, Rajasthan, caters to bulk
              agricultural commodity requirements
              across India.
            </p>

            {/* Business Highlights */}
            <div className="mt-8 space-y-4">

              {registration.gstRegistered && (
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-primary-dark" />
                  <span>
                    GST Registered — {registration.gstin}
                  </span>
                </div>
              )}

              {registration.udyamRegistered && (
                <div className="flex items-center gap-3">
                  <BadgeCheck className="text-primary-dark" />
                  <span>Udyam Registered Enterprise</span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Truck className="text-primary-dark" />
                <span>Bulk Supply Across India</span>
              </div>

            </div>

            {/* Enquiry Button */}
            <Link
              href={`/contact?product=${product.id}`}
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-primary-dark px-7 py-4 font-semibold text-white transition hover:opacity-90"
            >
              Request Bulk Quotation
              <ArrowUpRight size={20} />
            </Link>

          </div>
        </div>

      </Container>

      {/* Bulk Supply Section */}
      <section className="bg-gray-50">
        <Container className="py-16">

          <h2 className="text-3xl font-bold text-primary-dark">
            Wholesale {product.name} Supply
          </h2>

          <p className="mt-5 max-w-4xl leading-relaxed text-gray-600">
            Contact Ganpati Traders for bulk {product.name}
            requirements in Rajasthan, Hadoti, Kota,
            Baran, Bundi and Jhalawar. Share your required
            quantity, quality specifications and delivery
            location to receive a quotation.
          </p>

          <Link
            href={`/contact?product=${product.id}`}
            className="mt-6 inline-flex font-semibold text-primary-dark hover:underline"
          >
            Contact Our Sales Team
          </Link>

        </Container>
      </section>

    </main>
  );
}
