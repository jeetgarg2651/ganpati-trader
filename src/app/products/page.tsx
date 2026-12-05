import type { Metadata } from "next";
import Products from "@/components/sections/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore Mustard, Wheat, Maize, Soybean, Coriander and Chana available for bulk supply from Ganpati Trader.",
};

export default function ProductsPage() {
  return (
    <main>
      <Products />
    </main>
  );
}
