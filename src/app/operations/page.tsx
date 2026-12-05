import type { Metadata } from "next";
import Operations from "@/components/sections/operations";

export const metadata: Metadata = {
  title: "Business Operations",
  description:
    "Explore our agricultural procurement, commodity trading, logistics and industrial supply operations.",
};

export default function OperationsPage() {
  return (
    <main>
      <Operations />
    </main>
  );
}
