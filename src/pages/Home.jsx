import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustedCompanies from "../components/TrustedCompanies";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Projects from "../components/Projects";
import Stats from "../components/Stats";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Team from "../components/Team";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="overflow-hidden bg-white text-slate-900">
      <Navbar />

      <main>
        <Hero />
        <TrustedCompanies />
        <About />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Stats />
        <Pricing />
        <Testimonials />
        <Team />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default Home;