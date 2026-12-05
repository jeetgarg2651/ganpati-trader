"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Truck,
  Handshake,
  Pause,
  Play,
} from "lucide-react";

import Container from "@/components/ui/Container";

const slides = [
  "/images/hero/wheat-field.jpg",
  "/images/hero/wheat-field-2.jpg",
  "/images/hero/wheat-field-3.jpg",
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-primary-dark text-white">
      {/* Background Slider */}
      {slides.map((slide, index) => (
        <Image
          key={slide}
          src={slide}
          alt=""
          fill
          priority={index === 0}
          loading={index === 0 ? undefined : "eager"}
          sizes="100vw"
          className={`-z-20 object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
            currentSlide === index
              ? "opacity-100"
              : "opacity-0"
          }`}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-dark/95 via-primary-dark/75 to-primary-dark/20" />

      <Container className="py-24">
        {/* Eyebrow */}
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-10 bg-gold" />

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
            Connecting Agriculture with Industries
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="max-w-4xl font-heading text-5xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
          From Indian Farms.

          <span className="mt-2 block text-gold">
            To Industrial Excellence.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
          Your reliable partner in agricultural commodity
          procurement, bulk trading and supply across India.
          Connecting farmers with industries through quality,
          commitment and trusted relationships.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-lg bg-gold px-7 py-4 font-bold text-primary-dark transition-colors hover:bg-gold-light"
          >
            Request a Quote
            <ArrowUpRight size={20} />
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center gap-3 rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Explore Products
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/20 pt-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-gold" size={22} />

            <span className="text-sm font-medium">
              GST Registered
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Truck className="text-gold" size={22} />

            <span className="text-sm font-medium">
              Pan India Supply
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Handshake className="text-gold" size={22} />

            <span className="text-sm font-medium">
              B2B Trading
            </span>
          </div>
        </div>
      </Container>

      {/* Slider Controls */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-pressed={currentSlide === index}
            onClick={() => {
              setCurrentSlide(index);
              setIsPlaying(false);
            }}
            className={`h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "w-10 bg-gold"
                : "w-3 bg-white/50 hover:bg-white"
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? "Pause slider" : "Play slider"}
          className="ml-2 rounded-full border border-white/30 p-2 text-white hover:bg-white/20"
        >
          {isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}
        </button>
      </div>
    </section>
  );
}
