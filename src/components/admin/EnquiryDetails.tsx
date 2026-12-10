"use client";

import { useRef } from "react";
import {
  Eye,
  X,
  Phone,
  Mail,
  MessageCircle,
  UserRound,
} from "lucide-react";

import type { EnquiryData } from "./EnquiriesTable";

interface EnquiryDetailsProps {
  enquiry: EnquiryData;
}

export default function EnquiryDetails({
  enquiry,
}: EnquiryDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Format WhatsApp number

  let phone = enquiry.phone.replace(/\D/g, "");

  if (
    phone.length === 10 &&
    enquiry.type === "domestic"
  ) {
    phone = `91${phone}`;
  }

  if (phone.startsWith("00")) {
    phone = phone.slice(2);
  }

  const validWhatsApp =
    /^[1-9]\d{7,14}$/.test(phone) &&
    (
      enquiry.type === "domestic" ||
      enquiry.phone.trim().startsWith("+") ||
      enquiry.phone.trim().startsWith("00")
    );

  const message = `Hello ${enquiry.name},

Greetings from Ganpati Trader.

Thank you for your enquiry regarding ${enquiry.quantity} MT of ${enquiry.product}.

We would like to discuss your requirements, pricing and delivery details.

Regards,
Ganpati Trader`;

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
    message
  )}`;

  const details = [
    {
      label: "Product",
      value: enquiry.product,
    },
    {
      label: "Quantity",
      value: `${enquiry.quantity} MT`,
    },
    {
      label: "Location",
      value: enquiry.location,
    },
    {
      label: "Enquiry Type",
      value: enquiry.type,
    },
    {
      label: "Phone Number",
      value: enquiry.phone,
    },
    {
      label: "Email Address",
      value: enquiry.email || "Not provided",
    },
    {
      label: "Enquiry Date",
      value: new Date(
        enquiry.createdAt
      ).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
      }),
    },
    {
      label: "Status",
      value: enquiry.status,
    },
  ];

  return (
    <>
      {/* View Details Button */}

      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-[#143d2b] transition hover:bg-green-100"
      >
        <Eye size={16} />
        View Details
      </button>

      {/* Details Popup */}

      <dialog
        ref={dialogRef}
        aria-label="Enquiry Details"
        className="fixed inset-0 m-auto max-h-[90vh] w-[95%] max-w-2xl overflow-y-auto whitespace-normal rounded-2xl bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60"
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-gray-200 p-6">

          <div>
            <h2 className="text-xl font-bold text-[#143d2b]">
              Enquiry Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Ganpati Trader
            </p>
          </div>

          <button
            type="button"
            aria-label="Close enquiry details"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={22} />
          </button>

        </div>

        <div className="space-y-6 p-6">

          {/* Buyer Profile */}

          <div className="flex items-center gap-4">

            <div className="rounded-full bg-[#143d2b] p-4 text-white">
              <UserRound size={28} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-bold">
                {enquiry.name}
              </h3>

              <p className="break-words text-sm text-gray-500">
                {enquiry.company}
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
              {enquiry.status}
            </span>

          </div>

          {/* Enquiry Information */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {details.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-gray-50 p-4"
              >
                <p className="text-xs font-medium text-gray-500">
                  {item.label}
                </p>

                <p className="mt-2 break-words text-sm font-semibold text-gray-900">
                  {item.value}
                </p>
              </div>
            ))}

          </div>

          {/* Requirements */}

          <div>
            <h3 className="mb-3 font-semibold text-[#143d2b]">
              Buyer Requirements
            </h3>

            <div className="whitespace-pre-wrap break-words rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
              {enquiry.requirements ||
                "No additional requirements provided."}
            </div>
          </div>

          {/* Contact Buttons */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

            {validWhatsApp && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            )}

            <a
              href={`tel:${enquiry.phone}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#143d2b] px-4 py-3 text-sm font-semibold text-white hover:bg-[#24573e]"
            >
              <Phone size={18} />
              Call Buyer
            </a>

            {enquiry.email && (
              <a
                href={`mailto:${enquiry.email}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Mail size={18} />
                Send Email
              </a>
            )}

          </div>

        </div>

      </dialog>
    </>
  );
}
