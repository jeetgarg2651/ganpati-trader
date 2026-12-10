import { ShieldCheck, UserRound } from "lucide-react";

interface AdminHeaderProps {
  email: string;
}

export default function AdminHeader({
  email,
}: AdminHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5">

      <div>
        <h1 className="text-xl font-bold text-[#143d2b]">
          Admin Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your business from one place.
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-medium text-green-700 sm:flex">
          <ShieldCheck size={16} />
          Secure Session
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full bg-[#143d2b] p-3 text-white">
            <UserRound size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Administrator
            </p>

            <p className="break-all text-xs text-gray-500">
              {email}
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
