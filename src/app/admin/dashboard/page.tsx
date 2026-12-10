import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import DashboardStats from "@/components/admin/DashboardStats";
import EnquiriesTable, {
  type EnquiryData,
} from "@/components/admin/EnquiriesTable";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function AdminDashboard() {
  // Verify admin session before accessing data

  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  // Connect MongoDB

  await connectDB();

  // Fetch recent enquiries and overall statistics

  const [
    records,
    total,
    newEnquiries,
    contacted,
    negotiation,
    completed,
    rejected,
  ] = await Promise.all([
    Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean(),

    Enquiry.countDocuments(),

    Enquiry.countDocuments({ status: "new" }),

    Enquiry.countDocuments({ status: "contacted" }),

    Enquiry.countDocuments({ status: "negotiation" }),

    Enquiry.countDocuments({ status: "completed" }),

    Enquiry.countDocuments({ status: "rejected" }),
  ]);

  // Convert MongoDB records into serializable data

  const enquiries: EnquiryData[] = records.map(
    (item) => ({
      _id: String(item._id),
      name: String(item.name ?? ""),
      company: String(item.company ?? ""),
      phone: String(item.phone ?? ""),
      email: String(item.email ?? ""),
      product: String(item.product ?? ""),
      quantity: Number(item.quantity ?? 0),
      location: String(item.location ?? ""),
      requirements: String(item.requirements ?? ""),
      type: String(item.type ?? "domestic"),
      status: String(item.status ?? "new"),
      createdAt: new Date(item.createdAt).toISOString(),
    })
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7f6] lg:flex-row">

      <AdminSidebar />

      <div className="min-w-0 flex-1">

        <AdminHeader email={session.email} />

        <main className="space-y-8 p-6 lg:p-8">

          {/* Welcome Section */}

          <div className="rounded-2xl bg-[#143d2b] p-8 text-white">
            <p className="text-sm font-semibold text-[#c5a052]">
              GANPATI TRADER
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Business Overview
            </h2>

            <p className="mt-2 text-green-100">
              Monitor your business enquiries and buyer
              relationships.
            </p>
          </div>

          {/* Live Statistics */}

          <DashboardStats
            total={total}
            newEnquiries={newEnquiries}
            contacted={contacted}
            negotiation={negotiation}
            completed={completed}
            rejected={rejected}
          />

          {/* Enquiries Table */}

          <EnquiriesTable enquiries={enquiries} />

        </main>

      </div>

    </div>
  );
}
