import {
  Mail,
  Bell,
  PhoneCall,
  Handshake,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface DashboardStatsProps {
  total: number;
  newEnquiries: number;
  contacted: number;
  negotiation: number;
  completed: number;
  rejected: number;
}

export default function DashboardStats(
  props: DashboardStatsProps
) {
  const stats = [
    {
      title: "Total Enquiries",
      value: props.total,
      icon: Mail,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "New Enquiries",
      value: props.newEnquiries,
      icon: Bell,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Contacted",
      value: props.contacted,
      icon: PhoneCall,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Negotiation",
      value: props.negotiation,
      icon: Handshake,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Completed",
      value: props.completed,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Rejected",
      value: props.rejected,
      icon: XCircle,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`rounded-xl p-4 ${stat.color}`}
              >
                <Icon size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
