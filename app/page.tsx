import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Timeline } from "@/components/sections/timeline";
import { Services } from "@/components/sections/services";
import { WhyMe } from "@/components/sections/why-me";
import { GithubStats } from "@/components/sections/github-stats";
import { Certifications } from "@/components/sections/certifications";
import { Education } from "@/components/sections/education";
import { Languages } from "@/components/sections/languages";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Services />
      <WhyMe />
      <GithubStats />
      <Certifications />
      <Education />
      <Languages />
      <Contact />
    </>
  );
}
