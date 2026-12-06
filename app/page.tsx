import { Contact } from '@/components/home/Contact';
import { Expertises } from '@/components/home/Expertises';
import { HeroStage } from '@/components/home/HeroStage';
import { Realisations } from '@/components/home/Realisations';
import { APropos, Faq, Methode, Pourquoi } from '@/components/home/Studio';
import { Choreography } from '@/components/motion/Choreography';

export default function Home() {
  return (
    <>
      <HeroStage />
      <Expertises />
      <Realisations />
      <Methode />
      <Pourquoi />
      <APropos />
      <Contact />
      <Faq />
      <Choreography />
    </>
  );
}
