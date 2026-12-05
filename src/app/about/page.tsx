import type { Metadata } from "next";
import About from "@/components/sections/About";
import Operations from "@/components/sections/operations";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ganpati Trader, our agricultural procurement and industrial commodity supply business.",
};

export default function AboutPage() {
  return (
    <main>
      <About />
      <Operations />
    </main>
  );
}
