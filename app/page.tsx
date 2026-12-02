import About from "@/components/sections/about";
import Cases from "@/components/sections/cases";
import Certificates from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import Creation from "@/components/sections/creation";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Services from "@/components/sections/services";
import { ScrollScene } from "@/components/layout/Motion";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-x-hidden">
      <Hero />

      <ScrollScene>
        <Creation />
      </ScrollScene>

      <ScrollScene>
        <About />
      </ScrollScene>

      <ScrollScene>
        <Services />
      </ScrollScene>

      <ScrollScene>
        <Experience />
      </ScrollScene>
      <ScrollScene>
        <Cases />
      </ScrollScene>
      <ScrollScene>
        <Projects />
      </ScrollScene>
      <ScrollScene>
        <Certificates />
      </ScrollScene>
      <ScrollScene>
        <Contact />
      </ScrollScene>
    </main>
  );
}
