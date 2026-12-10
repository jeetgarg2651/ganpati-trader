import type { Metadata } from "next";
import Products from "@/components/sections/products";

export const metadata: Metadata = {
  title: "Bulk Agricultural Commodity Supplier in Rajasthan",
  description:
    "Ganpati Traders supplies Mustard, Wheat, Maize, Soybean, Coriander and Chana in bulk from Hadoti, Rajasthan, to oil mills, processing plants and wholesale buyers across India.",
};

export default function ProductsPage() {
  return (
    <main>
      <Products />
    </main>
  );
}
