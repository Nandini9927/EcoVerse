import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DashboardPreview from "../components/DashboardPreview";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

function Home() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <Stats />

      <section id="features">
        <Features />
      </section>

      <HowItWorks />

      <section id="dashboard">
        <DashboardPreview />
      </section>

      <Testimonials />

      <CTA />

      <section id="contact">
        <Contact />
      </section>

      <Footer />
      <BackToTop />
    </>
  );
}

export default Home;