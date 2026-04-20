import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AboutStory } from "@/components/sections/AboutStory";
import { ProfessionalPath } from "@/components/sections/ProfessionalPath";
import { Services } from "@/components/sections/Services";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <AboutStory />
      <ProfessionalPath />
      <Services />
      <WorkGallery />
      <Contact />
    </>
  );
}
