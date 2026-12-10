"use client";

import StatusSelect from "./StatusSelect";
import { useState } from "react";
import EnquiryDetails from "./EnquiryDetails";
import ExportButtons from "./ExportButtons";
import DeleteEnquiry from "./DeleteEnquiry";
import {
  Search,
  Phone,
  Mail,
  Inbox,
} from "lucide-react";

export interface EnquiryData {
  _id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  quantity: number;
  location: string;
  requirements: string;
  type: string;
  status: string;
  createdAt: string;
}

interface EnquiriesTableProps {
  enquiries: EnquiryData[];
}

const statusColors: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-purple-100 text-purple-700",
  negotiation: "bg-yellow-100 text-yellow-700",
  completed: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function EnquiriesTable({
  enquiries,
}: EnquiriesTableProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filteredEnquiries = enquiries.filter((item) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.name,
      item.company,
      item.phone,
      item.email,
      item.product,
      item.location,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(searchValue)
    );

    const matchesStatus =
      status === "all" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-gray-200 p-6">
        <h2 className="text-xl font-bold text-[#143d2b]">
          Business Enquiries
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          View and manage enquiries from your website.
        </p>
        <div className="mt-5">
         <ExportButtons enquiries={filteredEnquiries} />
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row">

          {/* Search */}

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-3.5 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search buyer, company, product..."
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#143d2b]"
            />
          </div>

          {/* Status Filter */}

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="negotiation">Negotiation</option>
            <option value="completed">Completed</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Table */}

      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">

          <thead className="bg-gray-50 text-gray-600">
            <tr>
              {[
                "Date",
                "Buyer",
                "Company",
                "Contact",
                "Product",
                "Quantity",
                "Location",
                "Type",
                "Status",
                "Requirements",
                "Actions"
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-6 py-4 font-semibold"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredEnquiries.map((item) => (
              <tr
                key={item._id}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                <StatusSelect
                id={item._id}
                status={item.status}
                />
                </td>

                <td className="px-6 py-4 font-semibold">
                  {item.name}
                </td>

                <td className="px-6 py-4">
                  {item.company}
                </td>

                <td className="space-y-2 px-6 py-4">
                  <a
                    href={`tel:${item.phone}`}
                    className="flex items-center gap-2 text-green-700"
                  >
                    <Phone size={14} />
                    {item.phone}
                  </a>

                  {item.email && (
                    <a
                      href={`mailto:${item.email}`}
                      className="flex items-center gap-2 text-blue-600"
                    >
                      <Mail size={14} />
                      {item.email}
                    </a>
                  )}
                </td>

                <td className="px-6 py-4 font-medium capitalize">
                  {item.product}
                </td>

                <td className="px-6 py-4">
                  {item.quantity} MT
                </td>

                <td className="px-6 py-4">
                  {item.location}
                </td>

                <td className="px-6 py-4 capitalize">
                  {item.type}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      statusColors[item.status] ||
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="max-w-xs whitespace-normal px-6 py-4">
                  {item.requirements || "-"}
                </td>
                
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">

                          <EnquiryDetails enquiry={item} />

                          <DeleteEnquiry
                            id={item._id}
                            name={item.name}
                          />

                        </div>
                      </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredEnquiries.length === 0 && (
          <div className="flex flex-col items-center py-16 text-gray-400">
            <Inbox size={48} />
            <p className="mt-4 font-medium">
              No enquiries found
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 px-6 py-4 text-sm text-gray-500">
        Showing {filteredEnquiries.length} of{" "}
        {enquiries.length} loaded enquiries
      </div>
    </section>
  );
}
