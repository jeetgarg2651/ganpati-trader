import { siteConfig } from "@/config/site";
import { products } from "@/data/products";

export default function BusinessSchema() {
  const { contact, address, registration } = siteConfig;

  const baseUrl = "https://ganpati-trader.vercel.app";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,

    name: "Ganpati Traders",
    url: baseUrl,

    description:
      "Bulk supplier of soybean, mustard, maize, wheat, coriander and chana in Rajasthan, Hadoti and across India.",

    telephone: contact.phone,
    email: contact.email,
    taxID: registration.gstin,

    address: {
      "@type": "PostalAddress",
      streetAddress: address.office,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.pincode,
      addressCountry: "IN",
    },

    areaServed: {
      "@type": "Country",
      name: "India",
    },

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Bulk Agricultural Commodities",

      itemListElement: products.map((product) => ({
        "@type": "Offer",
        url: `${baseUrl}/products/${product.id}`,

        itemOffered: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: `${baseUrl}${product.image}`,
          category: product.category,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
