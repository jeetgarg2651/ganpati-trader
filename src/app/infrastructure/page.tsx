import type { Metadata } from "next";
import Infrastructure from "@/components/sections/infrastructure";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Explore Ganpati Trader's procurement network, commodity handling and logistics capabilities.",
};

export default function InfrastructurePage() {
  return (
    <main>
      <Infrastructure />
    </main>
  );
}
