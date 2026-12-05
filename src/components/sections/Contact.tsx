"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { products } from "@/data/products";

interface Props {
  initialProduct?: string;
  initialType?: string;
}

const inputClass =
  "mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";

export default function EnquiryForm({
  initialProduct = "",
  initialType = "domestic",
}: Props) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Enquiry form validation successful. Submission service is not connected yet."
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-white p-6 shadow-lg sm:p-10"
    >
      <h3 className="font-heading text-3xl font-bold text-primary">
        Request a Quote
      </h3>

      <p className="mt-3 text-sm text-muted">
        Tell us about your commodity requirements.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Business Enquiry Type

          <select
            name="type"
            defaultValue={initialType}
            className={inputClass}
          >
            <option value="domestic">Domestic Business</option>
            <option value="international">International Business</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-primary">
          Full Name *

          <input
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary">
          Company Name *

          <input
            name="company"
            placeholder="Enter company name"
            autoComplete="organization"
            required
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary">
          Mobile Number *

          <input
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            autoComplete="tel"
            required
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary">
          Email Address

          <input
            name="email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary">
          Select Commodity *

          <select
            name="product"
            defaultValue={initialProduct}
            required
            className={inputClass}
          >
            <option value="">Select commodity</option>

            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}

            <option value="other">Other</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-primary">
          Required Quantity (MT) *

          <input
            name="quantity"
            type="number"
            min="0.01"
            step="any"
            placeholder="e.g. 100"
            required
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Delivery Location *

          <input
            name="location"
            placeholder="City, State, Country"
            required
            className={inputClass}
          />
        </label>

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Additional Requirements

          <textarea
            name="requirements"
            rows={4}
            placeholder="Quality specifications, delivery schedule and other requirements..."
            className={inputClass}
          />
        </label>

      </div>

      <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-bold text-white transition-colors hover:bg-primary-light"
      >
        Submit Business Enquiry
        <Send size={19} />
      </button>

      {message && (
        <div
          role="status"
          className="mt-5 rounded-lg border border-gold/30 bg-cream p-4 text-sm text-primary"
        >
          {message}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted">
        Please provide accurate business and contact details.
      </p>

    </form>
  );
}
