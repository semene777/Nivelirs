import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Courses from "@/components/sections/Courses";
import HowWeTeach from "@/components/sections/HowWeTeach";
import Services from "@/components/sections/Services";
import Instructor from "@/components/sections/Instructor";
import Clients from "@/components/sections/Clients";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Courses />
      <HowWeTeach />
      <Clients />
      <Projects />
      <Testimonials />
      <Services />
      <Instructor />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;
