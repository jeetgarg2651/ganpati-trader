import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Ganpati Trader for bulk agricultural commodity supply and business enquiries.",
};

interface Props {
  searchParams: Promise<{
    product?: string;
    type?: string;
  }>;
}

export default async function ContactPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  return (
    <main>
      <Contact
        initialProduct={params.product}
        initialType={
          params.type === "international"
            ? "international"
            : "domestic"
        }
      />
    </main>
  );
}
