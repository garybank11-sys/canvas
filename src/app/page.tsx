import Hero from "@/components/sections/Hero";
import Principles from "@/components/sections/Principles";
import OurSchool from "@/components/sections/OurSchool";
import Programmes from "@/components/sections/Programmes";
import Approach from "@/components/sections/Approach";
import Everywhere from "@/components/sections/Everywhere";
import DayAtCanvas from "@/components/sections/DayAtCanvas";
import Principal from "@/components/sections/Principal";
import Facilities from "@/components/sections/Facilities";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Events from "@/components/sections/Events";
import Admissions from "@/components/sections/Admissions";
import Contact from "@/components/sections/Contact";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Principles />
      <OurSchool />
      <Programmes />
      <Approach />
      <Everywhere />
      <DayAtCanvas />
      <Principal />
      <Facilities />
      <Testimonials />
      <Gallery />
      <Events />
      <Admissions />
      <Contact />
      <FinalCTA />
    </main>
  );
}
