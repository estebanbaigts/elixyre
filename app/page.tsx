import { Expertises } from '@/components/home/Expertises';
import { HeroStage } from '@/components/home/HeroStage';
import { Realisations } from '@/components/home/Realisations';
import { Choreography } from '@/components/motion/Choreography';

export default function Home() {
  return (
    <>
      <HeroStage />
      <Expertises />
      <Realisations />
      <Choreography />
    </>
  );
}
