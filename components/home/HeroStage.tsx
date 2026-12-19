'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useRef } from 'react';
import { Chevron } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { layers } from '@/content/layers';
import { STAGE_QUERY } from './stage-query';
import './stage.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);


function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function cssFont(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export function HeroStage() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      (window as Window & { __elxStage?: boolean }).__elxStage = true;
      const mm = gsap.matchMedia();

      mm.add(STAGE_QUERY, (context) => {
        const stage = stageRef.current!;
        const canvas = canvasRef.current!;
        if (!hasWebGL()) {
          root.classList.remove('has-3d');
          return;
        }
        root.classList.add('has-3d');
        let disposed = false;
        let teardown: (() => void) | undefined;

        import('./stack')
          .then(async ({ createStack, loadFonts }) => {
            const fonts = { sans: cssFont('--font-inter', 'sans-serif'), mono: cssFont('--font-jbm', 'monospace') };
            await loadFonts(fonts);
            if (disposed) return;
            const stack = createStack(canvas, { fonts });
            context.add(() => {
              teardown = setupStage(stage, canvas, stack);
            });
          })
          .catch(() => {
            // Échec du chargement ou du contexte WebGL : on revient à la version statique.
            root.classList.remove('has-3d');
            ScrollTrigger.refresh();
          });

        return () => {
          disposed = true;
          teardown?.();
          root.classList.remove('has-3d');
        };
      });
    },
    { scope: stageRef },
  );

  return (
    <>
      <div>
        <section ref={stageRef} id="accueil" aria-labelledby="hero-title" className="stage">
          <canvas ref={canvasRef} aria-hidden="true" className="stage-canvas" />
          <div className="hero-copy">
            <p className="eyebrow">Studio digital &amp; tech</p>
            <h1 id="hero-title" className="h1">
              Du design au développement.{' '}
              <span className="muted block">De l’automatisation à l’intelligence artificielle.</span>
            </h1>
            <p className="lead mx-auto mt-6 max-w-[680px]">
              Nous construisons les solutions numériques dont votre entreprise a besoin. Sites internet sur mesure,
              applications métier, automatisations intelligentes et expériences digitales.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Link href="#expertises" className="btn">
                Découvrir nos expertises
              </Link>
              <Link href="#contact" className="lnk text-[17px]">
                Parler de votre projet <Chevron />
              </Link>
            </div>
          </div>
          <Picture
            name="hero"
            priority
            className="hero-poster"
            sizes="(min-width: 1080px) 1080px, 100vw"
            alt="Quatre plaques empilées : l’interface d’un site, son code, ses flux d’automatisation et un agent IA."
          />
          <div className="stage-title" aria-hidden="true">
            <p className="eyebrow">Un projet, quatre couches</p>
            <p className="h2">
              Ce que vos clients voient.
              <br />
              <span className="muted">Et tout ce qui fonctionne derrière.</span>
            </p>
          </div>
          <ol className="stage-labels" aria-hidden="true">
            {layers.map((l) => (
              <li key={l.name} className="stage-label">
                <div className="stage-label-in">
                  <span className="stage-line" />
                  <div className="stage-text">
                    <b>{l.name}</b>
                    <span>
                      {l.text} <em>{l.expertise}</em>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="couches-title" className="layers-static band bg-tile">
        <div className="wrap">
          <div className="text-center">
            <p className="eyebrow">Un projet, quatre couches</p>
            <h2 id="couches-title" className="h2" data-highlight>
              Ce que vos clients voient.
              <br />
              <span className="muted">Et tout ce qui fonctionne derrière.</span>
            </h2>
          </div>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <div data-zoom>
              <Picture
                name="layers"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="mx-auto w-full max-w-[560px]"
                alt="La même pile dépliée : interface, code, flux d’automatisation et intelligence artificielle, de haut en bas."
              />
            </div>
            <div className="vrail" data-rail="y">
              <span className="vrail-track" aria-hidden="true">
                <i data-rail-bar />
              </span>
              <ol>
                {layers.map((l) => (
                  <li key={l.name} className="is-on border-t border-line py-4 first:border-0" data-rail-step>
                    <b className="block text-[19px] font-[650] tracking-[-0.02em]">{l.name}</b>
                    <span className="mt-1 block text-[15px] leading-[1.45] text-ink-2">
                      {l.text} <em>{l.expertise}</em>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

type StackApi = import('./stack').Stack;

/**
 * Une seule scène épinglée : le texte du hero s’efface, la pile se déplie
 * et se décale à gauche, puis chaque couche s’annonce à droite.
 */
function setupStage(stage: HTMLElement, canvas: HTMLCanvasElement, stack: StackApi) {
  const copy = stage.querySelector<HTMLElement>('.hero-copy')!;
  const title = stage.querySelector<HTMLElement>('.stage-title')!;
  const labelBodies = gsap.utils.toArray<HTMLElement>('.stage-label-in', stage);
  const labels = gsap.utils.toArray<HTMLElement>('.stage-label', stage);
  const lines = labels.map((l) => l.querySelector<HTMLElement>('.stage-line')!);
  const S = stack.state;

  let W = 0;
  let H = 0;
  let hero = { e: 0, dx: 0, dy: 0, zoom: 1 };
  let unfolded = { e: 1, dx: -0.17, dy: 0.095, zoom: 0.76 };

  function layout() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    stack.resize(W, H);
    // La pile commence 32 px sous le texte ; elle peut déborder un peu en bas, comme un objet posé.
    const top = copy.offsetTop + copy.offsetHeight + 32;
    const saved = { ...S };
    Object.assign(S, { e: 0, dx: 0, dy: 0, zoom: 0.9, tx: 0, ty: 0 });
    let b = stack.bounds();
    const zoom = gsap.utils.clamp(0.42, 1, (0.9 * (H - top)) / ((b.y1 - b.y0) * 0.75));
    S.zoom = zoom;
    b = stack.bounds();
    hero = { e: 0, dx: 0, zoom, dy: (top - b.y0) / H };
    Object.assign(S, saved);
    unfolded = { e: 1, zoom: 0.76, dy: 0.095, dx: W / H > 1.45 ? -0.17 : -0.2 };
  }
  layout();
  Object.assign(S, hero);

  function placeLabels() {
    const a = stack.anchors();
    const col = Math.max(W * 0.56, Math.max(...a.map((p) => p.x)) + 56);
    labels.forEach((l, i) => {
      const p = a[i]!;
      l.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
      lines[i]!.style.width = `${Math.max(24, col - p.x).toFixed(0)}px`;
    });
  }

  let progress = 0;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: stage,
      start: 'top top',
      end: '+=240%',
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      // Épinglée avant tout le reste : les déclencheurs situés plus bas en dépendent.
      refreshPriority: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progress = self.progress;
      },
    },
  });
  tl.to(copy, { y: -90, autoAlpha: 0, duration: 0.18, ease: 'power1.in' }, 0)
    .to(
      S,
      { e: 1, dx: () => unfolded.dx, dy: () => unfolded.dy, zoom: () => unfolded.zoom, duration: 0.66, ease: 'power2.inOut' },
      0.06,
    )
    .fromTo(title, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.24)
    .fromTo(
      labelBodies,
      { autoAlpha: 0, x: 24 },
      { autoAlpha: 1, x: 0, duration: 0.12, stagger: 0.09, ease: 'power2.out' },
      0.5,
    )
    .to({}, { duration: 0.1 });

  // Inclinaison au pointeur (3° au plus), seulement tant que le hero est visible.
  const tilt = { x: 0, y: 0 };
  const onMove = (ev: PointerEvent) => {
    tilt.y = (ev.clientX / innerWidth - 0.5) * 0.1;
    tilt.x = (ev.clientY / innerHeight - 0.5) * 0.05;
  };
  addEventListener('pointermove', onMove, { passive: true });

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
  });
  io.observe(stage);

  const tick = () => {
    if (!visible || document.hidden) return;
    const k = 1 - gsap.utils.clamp(0, 1, progress * 6);
    S.tx += (tilt.x * k - S.tx) * 0.08;
    S.ty += (tilt.y * k - S.ty) * 0.08;
    if (stack.render()) placeLabels();
  };
  gsap.ticker.add(tick);
  stack.render(true);
  placeLabels();
  gsap.to(canvas, { autoAlpha: 1, duration: 0.8, ease: 'power2.out' });

  const onRefresh = () => {
    layout();
    if (progress === 0) Object.assign(S, { dx: hero.dx, dy: hero.dy, zoom: hero.zoom });
  };
  ScrollTrigger.addEventListener('refreshInit', onRefresh);
  ScrollTrigger.refresh();

  return () => {
    gsap.ticker.remove(tick);
    removeEventListener('pointermove', onMove);
    ScrollTrigger.removeEventListener('refreshInit', onRefresh);
    io.disconnect();
    stack.dispose();
  };
}
