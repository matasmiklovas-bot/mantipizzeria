import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Reasons from "@/components/Reasons";
import Projects from "@/components/Projects";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Header />
      <main id="turinys">
        <Hero />
        <Services />
        <Reasons />
        <Stats />
        <Process />
        <Projects />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
