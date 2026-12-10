"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface StatusSelectProps {
  id: string;
  status: string;
}

const statuses = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "negotiation", label: "Negotiation" },
  { value: "completed", label: "Completed" },
  { value: "rejected", label: "Rejected" },
];

const colors: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-purple-100 text-purple-700",
  negotiation: "bg-yellow-100 text-yellow-700",
  completed: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function StatusSelect({
  id,
  status,
}: StatusSelectProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function updateStatus(newStatus: string) {
    if (loading || newStatus === status) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/enquiries/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Update failed"
        );
      }

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Update failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        <select
          aria-label="Enquiry status"
          value={status}
          disabled={loading}
          onChange={(e) =>
            updateStatus(e.target.value)
          }
          className={`cursor-pointer rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none disabled:opacity-50 ${
            colors[status] ||
            "bg-gray-100 text-gray-700"
          }`}
        >
          {statuses.map((item) => (
            <option
              key={item.value}
              value={item.value}
            >
              {item.label}
            </option>
          ))}
        </select>

        {loading && (
          <Loader2
            size={16}
            className="animate-spin"
          />
        )}
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
