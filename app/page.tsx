import {
  Navbar,
  Hero,
  Services,
  WhyElixyre,
  Method,
  Realizations,
  About,
  Contact,
  Footer,
} from "@/components/elixyre";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <WhyElixyre />
      <Method />
      <Realizations />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
