"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { products } from "@/data/products";

interface EnquiryFormProps {
  initialProduct?: string;
  initialType?: string;
}

export default function EnquiryForm({
  initialProduct = "",
  initialType = "domestic",
}: EnquiryFormProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  const inputClass =
    "mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";

  const labelClass =
    "text-sm font-semibold text-primary";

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
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      product: String(formData.get("product") || ""),
      quantity: Number(formData.get("quantity")),
      location: String(formData.get("location") || ""),
      requirements: String(
        formData.get("requirements") || ""
      ),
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
            "Enquiry submission failed."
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
      className="space-y-6"
    >
      {/* Enquiry Type */}

      <div>
        <label htmlFor="type" className={labelClass}>
          Enquiry Type *
        </label>

        <select
          id="type"
          name="type"
          defaultValue={
            initialType === "international"
              ? "international"
              : "domestic"
          }
          className={inputClass}
          required
        >
          <option value="domestic">
            Domestic Business Enquiry
          </option>

          <option value="international">
            International Business Enquiry
          </option>
        </select>
      </div>

      {/* Name and Company */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name *
          </label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            className={inputClass}
            minLength={2}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company Name *
          </label>

          <input
            id="company"
            type="text"
            name="company"
            placeholder="Enter company name"
            className={inputClass}
            minLength={2}
            maxLength={150}
            required
          />
        </div>
      </div>

      {/* Phone and Email */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Mobile Number *
          </label>

          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            className={inputClass}
            maxLength={20}
            required
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter business email"
            className={inputClass}
            maxLength={254}
          />
        </div>
      </div>

      {/* Commodity and Quantity */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="product" className={labelClass}>
            Select Commodity *
          </label>

          <select
            id="product"
            name="product"
            defaultValue={initialProduct}
            className={inputClass}
            required
          >
            <option value="" disabled>
              Select commodity
            </option>

            {products.map((product) => (
              <option
                key={product.id}
                value={product.id}
              >
                {product.name}
              </option>
            ))}

            <option value="other">
              Other Commodity
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className={labelClass}>
            Required Quantity (MT) *
          </label>

          <input
            id="quantity"
            type="number"
            name="quantity"
            min="0.01"
            step="any"
            placeholder="Enter quantity in MT"
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Delivery Location */}

      <div>
        <label htmlFor="location" className={labelClass}>
          Delivery Location *
        </label>

        <input
          id="location"
          type="text"
          name="location"
          placeholder="City, State or Country"
          className={inputClass}
          minLength={2}
          maxLength={200}
          required
        />
      </div>

      {/* Additional Requirements */}

      <div>
        <label
          htmlFor="requirements"
          className={labelClass}
        >
          Additional Requirements
        </label>

        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          maxLength={2000}
          placeholder="Mention quality, delivery schedule or other requirements..."
          className={inputClass}
        />
      </div>

      {/* Submit Button */}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2
              size={20}
              className="animate-spin"
            />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Business Enquiry
            <Send size={20} />
          </>
        )}
      </button>

      {/* Success and Error Message */}

      {message && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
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

      <p className="text-center text-xs text-muted">
        Please provide accurate business and contact
        details.
      </p>
    </form>
  );
}
