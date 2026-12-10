import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/products";
import Operations from "@/components/sections/operations";
import Infrastructure from "@/components/sections/infrastructure";
import Partners from "@/components/sections/partners";
import GlobalTrade from "@/components/sections/GlobalTrade";
import Contact from "@/components/sections/Contact";
import BusinessSchema from "@/components/seo/BusinessSchema";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Operations />
      <Infrastructure />
      <Partners />
      <GlobalTrade />
      <Contact />
    </main>
  );
}
