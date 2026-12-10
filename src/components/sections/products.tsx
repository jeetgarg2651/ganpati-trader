
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  PackageCheck,
} from "lucide-react";

import Container from "@/components/ui/Container";
import { products } from "@/data/products";

export default function Products() {
  return (
    <section id="products" className="bg-white py-20 lg:py-28">
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />

            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Product Portfolio
            </span>

            <span className="h-px w-10 bg-gold" />
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-primary lg:text-5xl">
            Quality Agricultural
            <span className="mt-2 block text-gold">
              Commodities
            </span>
          </h2>

          <p className="mt-6 leading-relaxed text-muted">
            Connecting agricultural markets with industrial
            buyers through reliable procurement, bulk trading
            and consistent commodity supply across India.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Clickable Product Image */}
              <Link
                href={`/products/${product.id}`}
                aria-label={`View ${product.name} bulk supply details`}
                className="relative block h-64 overflow-hidden"
              >

                <Image
                  src={product.image}
                  alt={`${product.name} agricultural commodity`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

                {/* Category */}
                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary">
                  {product.category}
                </span>

              </Link>

              {/* Product Information */}
              <div className="flex flex-1 flex-col p-7">

                <div className="flex items-center justify-between gap-3">

                  {/* Clickable Product Name */}
                  <h3 className="font-heading text-2xl font-bold text-primary">
                    <Link
                      href={`/products/${product.id}`}
                      className="transition-colors hover:text-gold"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <span className="text-sm font-medium text-muted">
                    {product.hindiName}
                  </span>

                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {product.description}
                </p>

                {/* Bulk Supply */}
                <div className="mt-6 flex items-center gap-2">

                  <PackageCheck
                    size={20}
                    className="text-primary"
                  />

                  <span className="text-sm font-semibold text-primary">
                    Available for Bulk Supply
                  </span>

                </div>

                {/* Product Action Buttons */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5">

                  {/* View Details */}
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-3 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                  {/* Enquire Now */}
                  <Link
                    href={`/contact?product=${product.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-light"
                  >
                    Enquire Now
                    <ArrowUpRight size={16} />
                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Explore Products Button */}
        <div className="mt-14 text-center">

          <Link
            href="/products"
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-8 py-4 font-bold text-white transition-colors hover:bg-primary-light"
          >
            Explore All Products
            <ArrowRight size={21} />
          </Link>

        </div>

      </Container>
    </section>
  );
}
