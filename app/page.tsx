import { About } from "@/components/sections/about";
import { Bonuses } from "@/components/sections/bonuses";
import { Contact } from "@/components/sections/contact";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { Roadmap } from "@/components/sections/roadmap";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Features />
      <Roadmap />
      <Bonuses />
      <Contact />
    </div>
  );
}
