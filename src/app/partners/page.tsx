import type { Metadata } from "next";
import Partners from "@/components/sections/partners";

export const metadata: Metadata = {
  title: "Our Business Relationships",
  description:
    "Discover Ganpati Trader's industrial buyers and agricultural business relationships.",
};

export default function PartnersPage() {
  return (
    <main>
      <Partners />
    </main>
  );
}
