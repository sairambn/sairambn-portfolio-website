import { Nav } from '@/components/nav';
import { Hero } from '@/components/sections/hero';
import { Marquee } from '@/components/sections/marquee';
import { Work } from '@/components/sections/work';
import { EngineeringLab } from '@/components/sections/engineering-lab';
import { Keyboard } from '@/components/sections/keyboard';
import { Experience } from '@/components/sections/experience';
import { Approach } from '@/components/sections/approach';
import { Stack } from '@/components/sections/stack';
import { Contact } from '@/components/sections/contact';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee
          items={[
            'SHIPS SYSTEMS PEOPLE USE',
            'OPERATING SYSTEMS EDUCATOR',
            'CONSTRAINT SOLVERS',
            'EXAM-CELL AUTOMATION',
            'DAILY DSA · NEETCODE 250',
            'CEG ANNA UNIVERSITY ’25',
          ]}
        />
        <Work />
        <EngineeringLab />
        <Keyboard />
        <Experience />
        <Approach />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
