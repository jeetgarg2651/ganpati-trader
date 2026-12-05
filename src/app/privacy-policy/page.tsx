import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Ganpati Trader handles business enquiries and personal information.",
};

const sections = [
  {
    title: "1. Introduction",
    content:
      "Ganpati Trader respects your privacy. This Privacy Policy explains how information may be collected, used and protected when you visit our website or contact us regarding agricultural commodity trading.",
  },
  {
    title: "2. Information We Collect",
    content:
      "When you submit a business enquiry, we may collect your name, company name, phone number, email address, commodity requirements, required quantity, delivery location and additional business information provided by you.",
  },
  {
    title: "3. How We Use Your Information",
    content:
      "Information submitted through our website may be used to respond to business enquiries, provide quotations, communicate regarding commodity supply and coordinate business transactions.",
  },
  {
    title: "4. Information Sharing",
    content:
      "Business information may be shared with relevant service providers, logistics partners or authorities when necessary for business operations or legal compliance.",
  },
  {
    title: "5. Data Security",
    content:
      "We aim to implement appropriate security measures to protect personal and business information against unauthorized access, misuse or disclosure.",
  },
  {
    title: "6. Cookies and Website Usage",
    content:
      "Our website may use essential cookies or similar technologies to support website functionality. Additional information will be provided if analytics or advertising technologies are introduced.",
  },
  {
    title: "7. Data Retention",
    content:
      "Business information may be retained for as long as necessary to respond to enquiries, maintain business records and comply with applicable legal requirements.",
  },
  {
    title: "8. Your Rights",
    content:
      "You may contact us to request access, correction or deletion of your personal information, subject to applicable legal and business record requirements.",
  },
  {
    title: "9. Changes to This Policy",
    content:
      "This Privacy Policy may be updated to reflect changes in our website, business operations or applicable legal requirements.",
  },
  {
    title: "10. Contact Us",
    content:
      "For questions regarding this Privacy Policy or the handling of your information, please contact Ganpati Trader through our Contact Us page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-cream">

      {/* Page Header */}
      <section className="bg-primary-dark py-20 text-white">
        <Container className="text-center">

          <ShieldCheck
            size={60}
            className="mx-auto mb-6 text-gold"
          />

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">
            Your Privacy Matters
          </p>

          <h1 className="font-heading text-4xl font-extrabold lg:text-6xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-white/70">
            Our approach to protecting personal and
            business information.
          </p>

        </Container>
      </section>

      {/* Policy Content */}
      <section className="py-16 lg:py-24">
        <Container>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-white p-8 shadow-sm lg:p-12">

            <div className="mb-10 border-b border-border pb-6">

              <h2 className="font-heading text-3xl font-bold text-primary">
                Ganpati Trader
              </h2>

              <p className="mt-3 text-sm text-muted">
                Website Privacy Policy
              </p>

            </div>

            <div className="space-y-10">

              {sections.map((section) => (
                <article key={section.title}>

                  <h2 className="font-heading text-xl font-bold text-primary">
                    {section.title}
                  </h2>

                  <p className="mt-4 leading-relaxed text-muted">
                    {section.content}
                  </p>

                </article>
              ))}

            </div>

            <div className="mt-12 border-t border-border pt-8">

              <Link
                href="/contact"
                className="inline-flex rounded-lg bg-primary px-7 py-4 font-bold text-white transition-colors hover:bg-primary-light"
              >
                Contact Ganpati Trader
              </Link>

            </div>

          </div>

        </Container>
      </section>

    </main>
  );
}
