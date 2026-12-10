
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Trash2,
  Loader2,
  AlertTriangle,
  X,
} from "lucide-react";

interface DeleteEnquiryProps {
  id: string;
  name: string;
}

export default function DeleteEnquiry({
  id,
  name,
}: DeleteEnquiryProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/enquiries/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to delete enquiry"
        );
      }

      setIsOpen(false);
      router.refresh();

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      {/* Delete Button */}

      <button
        type="button"
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
      >
        <Trash2 size={15} />
        Delete
      </button>

      {/* Confirmation Popup */}

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <div
            role="alertdialog"
            aria-modal="true"
            aria-label="Confirm enquiry deletion"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >

            <div className="flex items-center justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <AlertTriangle
                  size={25}
                  className="text-red-600"
                />
              </div>

              <button
                type="button"
                aria-label="Close"
                disabled={isDeleting}
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              Delete Enquiry?
            </h2>

            <p className="mt-3 whitespace-normal text-sm leading-relaxed text-gray-600">
              Are you sure you want to delete the enquiry
              from <strong>{name}</strong>?
            </p>

            <p className="mt-3 whitespace-normal text-sm font-medium text-red-600">
              This record will be permanently deleted
              from the database. This action cannot be undone.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-4 whitespace-normal rounded-lg bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            <div className="mt-6 flex gap-3">

              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Yes, Delete
                  </>
                )}
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
