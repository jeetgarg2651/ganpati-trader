"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  // Backend API Integration

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setMessage("");
    setIsError(false);

    const data = {
      type: String(formData.get("type") || "domestic"),
      name: String(formData.get("name") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      product: String(formData.get("product") || ""),
      quantity: Number(formData.get("quantity")),
      location: String(formData.get("location") || "").trim(),
      requirements: String(
        formData.get("requirements") || ""
      ).trim(),
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        const fieldErrors = result.errors
          ? Object.values(result.errors).flat().join(". ")
          : "";

        throw new Error(
          fieldErrors ||
            result.message ||
            "Unable to submit enquiry."
        );
      }

      setMessage(
        "Thank you! Your business enquiry has been submitted successfully. Our team will contact you shortly."
      );

      form.reset();
    } catch (error) {
      setIsError(true);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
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

        {/* Business Enquiry Type */}

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Business Enquiry Type

          <select
            name="type"
            defaultValue={initialType}
            className={inputClass}
            required
          >
            <option value="domestic">
              Domestic Business
            </option>

            <option value="international">
              International Business
            </option>
          </select>
        </label>

        {/* Full Name */}

        <label className="text-sm font-semibold text-primary">
          Full Name *

          <input
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            className={inputClass}
          />
        </label>

        {/* Company Name */}

        <label className="text-sm font-semibold text-primary">
          Company Name *

          <input
            name="company"
            placeholder="Enter company name"
            autoComplete="organization"
            minLength={2}
            maxLength={150}
            required
            className={inputClass}
          />
        </label>

        {/* Mobile Number */}

        <label className="text-sm font-semibold text-primary">
          Mobile Number *

          <input
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            autoComplete="tel"
            maxLength={20}
            required
            className={inputClass}
          />
        </label>

        {/* Email Address */}

        <label className="text-sm font-semibold text-primary">
          Email Address

          <input
            name="email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            maxLength={254}
            className={inputClass}
          />
        </label>

        {/* Commodity Selection */}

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

        {/* Quantity */}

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

        {/* Delivery Location */}

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Delivery Location *

          <input
            name="location"
            placeholder="City, State, Country"
            minLength={2}
            maxLength={200}
            required
            className={inputClass}
          />
        </label>

        {/* Additional Requirements */}

        <label className="text-sm font-semibold text-primary sm:col-span-2">
          Additional Requirements

          <textarea
            name="requirements"
            rows={4}
            maxLength={2000}
            placeholder="Quality specifications, delivery schedule and other requirements..."
            className={inputClass}
          />
        </label>

      </div>

      {/* Submit Button */}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-bold text-white transition-colors hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            Submitting Enquiry...
            <Loader2
              size={19}
              className="animate-spin"
            />
          </>
        ) : (
          <>
            Submit Business Enquiry
            <Send size={19} />
          </>
        )}
      </button>

      {/* Success and Error Message */}

      {message && (
        <div
          role="status"
          className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isError
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
        >
          {isError ? (
            <AlertCircle
              size={22}
              className="shrink-0"
            />
          ) : (
            <CheckCircle2
              size={22}
              className="shrink-0"
            />
          )}

          <p>{message}</p>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted">
        Please provide accurate business and contact details.
      </p>

    </form>
  );
}
