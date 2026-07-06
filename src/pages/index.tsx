import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { OrderFlow } from "@/components/sections/OrderFlow";
import { Portfolio } from "@/components/sections/Portfolio";
import { About } from "@/components/sections/About";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0D1B2A]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <OrderFlow />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
