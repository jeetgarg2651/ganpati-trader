import type { Metadata } from "next";
import GlobalTrade from "@/components/sections/GlobalTrade";

export const metadata: Metadata = {
  title: "Global Trade & Export Vision",
  description:
    "Explore Ganpati Trader's vision for international agricultural commodity trading and global business opportunities.",
};

export default function GlobalTradePage() {
  return (
    <main>
      <GlobalTrade />
    </main>
  );
}
