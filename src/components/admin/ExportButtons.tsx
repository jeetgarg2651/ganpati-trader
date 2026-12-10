"use client";

import { useState } from "react";

import {
  FileSpreadsheet,
  Download,
  Loader2,
} from "lucide-react";

import type { EnquiryData } from "./EnquiriesTable";

import {
  exportToExcel,
  exportToCSV,
} from "@/lib/exportEnquiries";

interface ExportButtonsProps {
  enquiries: EnquiryData[];
}

export default function ExportButtons({
  enquiries,
}: ExportButtonsProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleExcelExport() {
    if (loading || enquiries.length === 0) return;

    setLoading(true);
    setError("");

    try {
      await exportToExcel(enquiries);
    } catch {
      setError("Excel export failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCSVExport() {
    if (enquiries.length === 0) return;

    setError("");

    try {
      exportToCSV(enquiries);
    } catch {
      setError("CSV export failed. Please try again.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">

        <button
          type="button"
          onClick={handleExcelExport}
          disabled={loading || enquiries.length === 0}
          className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
        >
          {loading ? (
            <Loader2
              size={18}
              className="animate-spin"
            />
          ) : (
            <FileSpreadsheet size={18} />
          )}

          {loading ? "Exporting..." : "Export Excel"}
        </button>

        <button
          type="button"
          onClick={handleCSVExport}
          disabled={loading || enquiries.length === 0}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <Download size={18} />

          Export CSV
        </button>

      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
        
      )}
    </div>
  );
}
