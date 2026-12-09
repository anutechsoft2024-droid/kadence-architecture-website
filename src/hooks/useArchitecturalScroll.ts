import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SCENE_TARGETS = [
  { id: 'home', label: '01 Home', theme: 'transparent' as const, settledAt: 0 },
  { id: 'about', label: '02 About', theme: 'white' as const, settledAt: 2.45 },
  { id: 'philosophy', label: '03 Philosophy', theme: 'charcoal' as const, settledAt: 4.95 },
  { id: 'projects', label: '04 Projects', theme: 'white' as const, settledAt: 7.45 },
  { id: 'services', label: '05 Expertise', theme: 'white' as const, settledAt: 11.45 },
  { id: 'inspiration', label: '06 Inspiration', theme: 'white' as const, settledAt: 18.85 },
  { id: 'approach', label: '07 Approach', theme: 'charcoal' as const, settledAt: 23.1 },
  { id: 'founder', label: '08 Founder', theme: 'white' as const, settledAt: 27.65 },
  { id: 'faq', label: '09 FAQ', theme: 'white' as const, settledAt: 30.15 },
  { id: 'cta', label: '10 Dialogue', theme: 'charcoal' as const, settledAt: 32.55 },
  { id: 'contact', label: '11 Contact', theme: 'white' as const, settledAt: 34.95 },
  { id: 'footer', label: '12 Studio', theme: 'charcoal' as const, settledAt: 37.4 },
] as const;

const SUB_TARGETS: Record<string, number> = {
  'projects-0': 7.45,
  'projects-1': 9.15,
  'service-0': 11.45,
  'service-1': 14.1,
  'service-2': 16.4,
  'inspiration-0': 18.85,
  'inspiration-1': 20.55,
};

export function useArchitecturalScroll(revealStarted: boolean) {
  const heroPlayedRef = useRef(false);
  const masterStRef = useRef<ScrollTrigger | null>(null);
  const masterTlRef = useRef<gsap.core.Timeline | null>(null);

  // Sync ScrollTrigger with font loading and asynchronous architectural images
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.set(
      '.navbar__brand, .navbar__nav, .navbar__toggle, .hero__eyebrow, .hero__line, .hero__supporting, .hero__cta, .hero__meta, .hero__scroll-indicator',
      { opacity: 0 }
    );

    const refreshOnReady = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshOnReady);
    document.fonts?.ready.then(refreshOnReady);

    return () => {
      window.removeEventListener('load', refreshOnReady);
    };
  }, []);

  // Measured initial Hero reveal animation
  useEffect(() => {
    if (!revealStarted || heroPlayedRef.current) return;
    heroPlayedRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(
        '.navbar__brand, .navbar__nav, .navbar__toggle, .hero__eyebrow, .hero__line, .hero__supporting, .hero__cta, .hero__meta, .hero__scroll-indicator',
        { clearProps: 'all' }
      );
      return;
    }

    const heroTl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gsap.set(
          '.navbar__brand, .navbar__nav, .navbar__toggle, .hero__eyebrow, .hero__line, .hero__supporting, .hero__cta, .hero__meta, .hero__scroll-indicator',
          { clearProps: 'opacity,transform' }
        );
      },
    });

    heroTl
      .fromTo(
        '.navbar__brand, .navbar__nav, .navbar__toggle',
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 }
      )
      .fromTo(
        '.hero__eyebrow',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.25'
      )
      .fromTo(
        '.hero__line',
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
        '-=0.25'
      )
      .fromTo(
        '.hero__supporting',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45 },
        '-=0.35'
      )
      .fromTo(
        '.hero__cta',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, stagger: 0.08 },
        '-=0.28'
      )
      .fromTo(
        '.hero__meta, .hero__scroll-indicator',
        { opacity: 0 },
        { opacity: 1, duration: 0.35 },
        '-=0.3'
      );
  }, [revealStarted]);

  // Master Full-Screen 100vh Pinned 3D Parallax Experience (Desktop/Laptop >= 1024px)
  // Mobile & Tablet (<= 1023px): natural vertical flow with lightweight parallax & zero trapping
  useEffect(() => {
    if (!revealStarted) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isStageActive: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isCompactFlow: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isStageActive } = context.conditions as {
          isStageActive: boolean;
          isCompactFlow: boolean;
        };

        const stage = document.querySelector<HTMLElement>('.js-parallax-stage');
        if (!stage) return;

        if (isStageActive) {
          stage.classList.add('parallax-stage--active');

          const scenes = gsap.utils.toArray<HTMLElement>('.scene-slide');
          scenes.forEach((s, idx) => {
            gsap.set(s, {
              zIndex: idx + 1,
              autoAlpha: idx === 0 ? 1 : 0,
              clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
            });
          });

          const serviceRows = gsap.utils.toArray<HTMLElement>('.js-service-row');
          const serviceTabs = gsap.utils.toArray<HTMLElement>('.js-service-tab');
          const approachStages = gsap.utils.toArray<HTMLElement>('.js-approach-stage');

          let lastServiceTab = -1;
          const setServiceTab = (idx: number) => {
            if (idx === lastServiceTab) return;
            lastServiceTab = idx;
            serviceTabs.forEach((tab, i) => tab.classList.toggle('is-active', i === idx));
          };

          let lastSceneIndex = -1;
          let lastApproachIdx = -1;
          let lastProjectsSheet: 0 | 1 = 0;
          let lastInspirationSheet: 0 | 1 = 0;

          const masterTl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              // Generous scroll range (~26x viewport) for slow, deliberate, high-control parallax transitions
              end: () => `+=${Math.round(window.innerHeight * 26)}`,
              pin: true,
              scrub: 1.5,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const currentTime = self.progress * masterTl.duration();

                // Sync active scene for Navbar theme & right progress rail midway through transitions
                let activeIdx = 0;
                for (let i = SCENE_TARGETS.length - 1; i >= 0; i--) {
                  if (currentTime >= SCENE_TARGETS[i].settledAt - 0.75) {
                    activeIdx = i;
                    break;
                  }
                }
                if (activeIdx !== lastSceneIndex) {
                  lastSceneIndex = activeIdx;
                  window.dispatchEvent(
                    new CustomEvent('kadence:scene-change', {
                      detail: {
                        index: activeIdx,
                        theme: SCENE_TARGETS[activeIdx].theme,
                      },
                    })
                  );
                }

                // Sync Projects spread (01-03 vs 04-06) across t=7.2..10.2
                if (currentTime >= 7.0 && currentTime < 10.3) {
                  const pSheet: 0 | 1 = currentTime >= 8.65 ? 1 : 0;
                  if (pSheet !== lastProjectsSheet) {
                    lastProjectsSheet = pSheet;
                    window.dispatchEvent(
                      new CustomEvent('kadence:projects-sheet', { detail: { index: pSheet } })
                    );
                  }
                }

                // Sync Services active pillar tab cleanly across t=10.5..17.6
                if (currentTime >= 10.5 && currentTime < 17.6) {
                  const sIdx = currentTime < 12.9 ? 0 : currentTime < 15.3 ? 1 : 2;
                  setServiceTab(sIdx);
                }

                // Sync Inspiration spread (FOLIO 01-03 vs 04-06) across t=18.5..21.6
                if (currentTime >= 18.4 && currentTime < 21.7) {
                  const iSheet: 0 | 1 = currentTime >= 20.1 ? 1 : 0;
                  if (iSheet !== lastInspirationSheet) {
                    lastInspirationSheet = iSheet;
                    window.dispatchEvent(
                      new CustomEvent('kadence:inspiration-sheet', { detail: { index: iSheet } })
                    );
                  }
                }

                // Sync Approach active stage cleanly across t=22.0..26.5
                if (currentTime >= 22.0 && currentTime < 26.5) {
                  const p = Math.max(0, Math.min(1, (currentTime - 22.7) / 3.2));
                  const aIdx = p < 0.25 ? 0 : p < 0.55 ? 1 : p < 0.8 ? 2 : 3;
                  if (aIdx !== lastApproachIdx) {
                    lastApproachIdx = aIdx;
                    window.dispatchEvent(
                      new CustomEvent('kadence:approach-stage', { detail: { index: aIdx } })
                    );
                  }
                }
              },
            },
          });

          masterTlRef.current = masterTl;
          masterStRef.current = masterTl.scrollTrigger ?? null;

          // Edge-to-edge full-bleed 3D transition helper:
          // Keeps outgoing slide full width (zero dark side bars or text overlap) while incoming slides rise with smooth depth
          const enterScene = (
            prevEl: string,
            nextEl: string,
            startTime: number,
            duration = 1.2
          ) => {
            masterTl
              .to(
                prevEl,
                {
                  yPercent: -6,
                  z: -65,
                  rotateX: 1.4,
                  ease: 'power1.inOut',
                  duration,
                },
                startTime
              )
              .to(prevEl, { autoAlpha: 0, duration: 0.05 }, startTime + duration - 0.05)
              .fromTo(
                nextEl,
                {
                  autoAlpha: 1,
                  clipPath: 'inset(100% 0% 0% 0%)',
                  yPercent: 5,
                  z: 30,
                },
                {
                  autoAlpha: 1,
                  clipPath: 'inset(0% 0% 0% 0%)',
                  yPercent: 0,
                  z: 0,
                  ease: 'power1.inOut',
                  duration,
                },
                startTime
              );
          };

          // --- SCENE 01: HERO (0.0 -> 2.15) ---
          masterTl
            .fromTo(
              '.hero__bg-img',
              { scale: 1, yPercent: -4, z: 0, rotateX: 0 },
              { scale: 1.12, yPercent: 14, z: -70, rotateX: 2.2, duration: 1.85 },
              0
            )
            .to('.hero__headline', { yPercent: -22, z: 50, duration: 1.4 }, 0)
            .to('.hero__supporting', { yPercent: -14, z: 24, duration: 1.4 }, 0)
            // Dissolve hero foreground copy cleanly ahead of About's upward wipe so text never collides
            .to('.hero__content', { autoAlpha: 0, yPercent: -8, duration: 0.75 }, 0.65);

          // --- 01 HERO -> 02 ABOUT (0.95 -> 2.15), plateau 2.15 -> 3.4 ---
          enterScene('#home', '#about', 0.95, 1.2);
          masterTl
            .fromTo(
              '.js-intro-3d-frame',
              { rotateY: -4.5, rotateX: 2, z: -50, clipPath: 'inset(10% 0% 10% 0%)' },
              { rotateY: 1, rotateX: 0, z: 16, clipPath: 'inset(0% 0% 0% 0%)', duration: 2.1 },
              1.15
            )
            .fromTo(
              '.js-intro-parallax',
              { yPercent: -10, scale: 1.1 },
              { yPercent: 8, scale: 1.02, duration: 2.2 },
              1.15
            )
            .fromTo('.js-intro-heading', { y: 26 }, { y: -12, duration: 2.0 }, 1.15);

          // --- 02 ABOUT -> 03 PHILOSOPHY (3.4 -> 4.6), plateau 4.6 -> 6.0 ---
          enterScene('#about', '#philosophy', 3.4, 1.2);
          masterTl
            .fromTo('.js-philosophy-headline', { xPercent: 3 }, { xPercent: -4, duration: 2.2 }, 3.6)
            .fromTo(
              '.js-philosophy-bg',
              { yPercent: -10, scale: 1.1, rotateX: 2 },
              { yPercent: 10, scale: 1.02, rotateX: 0, duration: 2.2 },
              3.6
            )
            .fromTo(
              '.js-philosophy-fg-wrap',
              { y: 55, z: 24, rotateY: 3.5, clipPath: 'inset(14% 0% 0% 0%)' },
              { y: -32, z: 68, rotateY: -1.5, clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2 },
              3.6
            )
            .fromTo(
              '.js-philosophy-accent',
              { y: -24, rotateX: -2.5, clipPath: 'inset(0% 0% 14% 0%)' },
              { y: 26, rotateX: 1.5, clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2 },
              3.6
            );

          // --- 03 PHILOSOPHY -> 04 PROJECTS (6.0 -> 7.2), 3-column grid spread 01-03 -> 04-06 ---
          enterScene('#philosophy', '#projects', 6.0, 1.2);
          masterTl.fromTo(
            '.js-project-frame',
            { rotateY: 2.2, scale: 1.03 },
            { rotateY: -1.5, scale: 1, stagger: 0.14, duration: 2.4 },
            6.5
          );

          // --- 04 PROJECTS -> 05 EXPERTISE / SERVICES (10.0 -> 11.2), 3 generous beats (11.2 -> 17.4) ---
          enterScene('#projects', '#services', 10.0, 1.2);
          if (serviceRows.length === 3) {
            masterTl
              // Beat 01: Architecture settled comfortably by t=11.15
              .fromTo(
                serviceRows[0],
                { autoAlpha: 0, y: 18 },
                { autoAlpha: 1, y: 0, duration: 0.65 },
                10.5
              )
              .fromTo(
                serviceRows[0].querySelector('.js-service-frame'),
                { rotateY: -3.5, clipPath: 'inset(8% 0% 8% 0%)' },
                { rotateY: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4 },
                10.55
              )
              .fromTo(
                serviceRows[0].querySelector('.js-service-img'),
                { yPercent: -6, scale: 1.08 },
                { yPercent: 6, scale: 1.02, duration: 1.75 },
                10.55
              )
              // Transition 01 -> 02 (12.6 -> 13.6)
              .to(serviceRows[0], { autoAlpha: 0, y: -16, duration: 0.55 }, 12.6)
              .fromTo(
                serviceRows[1],
                { autoAlpha: 0, y: 20 },
                { autoAlpha: 1, y: 0, duration: 0.65 },
                13.0
              )
              .fromTo(
                serviceRows[1].querySelector('.js-service-frame'),
                { rotateY: 3.5, clipPath: 'inset(8% 0% 8% 0%)' },
                { rotateY: -1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45 },
                13.0
              )
              .fromTo(
                serviceRows[1].querySelector('.js-service-img'),
                { yPercent: -6, scale: 1.08 },
                { yPercent: 6, scale: 1.02, duration: 1.75 },
                13.0
              )
              // Transition 02 -> 03 (15.0 -> 16.0)
              .to(serviceRows[1], { autoAlpha: 0, y: -16, duration: 0.55 }, 15.0)
              .fromTo(
                serviceRows[2],
                { autoAlpha: 0, y: 20 },
                { autoAlpha: 1, y: 0, duration: 0.65 },
                15.4
              )
              .fromTo(
                serviceRows[2].querySelector('.js-service-frame'),
                { rotateY: -3.5, clipPath: 'inset(8% 0% 8% 0%)' },
                { rotateY: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45 },
                15.4
              )
              .fromTo(
                serviceRows[2].querySelector('.js-service-img'),
                { yPercent: -6, scale: 1.08 },
                { yPercent: 6, scale: 1.02, duration: 1.75 },
                15.4
              );
          }

          // --- 05 EXPERTISE -> 06 INSPIRATION (17.4 -> 18.6), 3-column folio 01-03 -> 04-06 ---
          enterScene('#services', '#inspiration', 17.4, 1.2);
          masterTl.fromTo(
            '.js-gallery-frame',
            { rotateY: -2.2, rotateX: 1.5, scale: 1.03 },
            { rotateY: 1.5, rotateX: -0.8, scale: 1, stagger: 0.14, duration: 2.4 },
            17.9
          );

          // --- 06 INSPIRATION -> 07 DESIGN APPROACH (21.4 -> 22.6), plateau 22.6 -> 26.2 ---
          enterScene('#inspiration', '#approach', 21.4, 1.2);
          masterTl
            .fromTo('.js-approach-rail', { scaleY: 0 }, { scaleY: 1, duration: 3.1 }, 22.7)
            .fromTo(
              '.js-approach-3d',
              { rotateY: 3, rotateX: -1.5 },
              { rotateY: -2, rotateX: 1.5, duration: 3.1 },
              22.7
            )
            .fromTo(
              approachStages,
              { opacity: 0.45, x: 16 },
              { opacity: 1, x: 0, stagger: 0.65, duration: 2.1 },
              22.65
            );

          // --- 07 APPROACH -> 08 FOUNDER (26.2 -> 27.4), plateau 27.4 -> 28.8 ---
          enterScene('#approach', '#founder', 26.2, 1.2);
          masterTl
            .fromTo(
              '.js-founder-portrait',
              { y: 32, rotateY: 3.5, z: 24 },
              { y: -24, rotateY: -1.5, z: -12, duration: 1.8 },
              26.6
            )
            .fromTo('.js-founder-copy', { y: -14 }, { y: 12, duration: 1.8 }, 26.6);

          // --- 08 FOUNDER -> 09 FAQ (28.8 -> 29.9), plateau 29.9 -> 31.2 ---
          enterScene('#founder', '#faq', 28.8, 1.1);

          // --- 09 FAQ -> 10 CTA (31.2 -> 32.3), plateau 32.3 -> 33.6 ---
          enterScene('#faq', '#cta', 31.2, 1.1);
          masterTl
            .fromTo(
              '.js-cta-bg',
              { scale: 1.12, yPercent: -8, rotateX: 2 },
              { scale: 1, yPercent: 8, rotateX: 0, duration: 1.9 },
              31.5
            )
            .fromTo('.js-cta-headline', { y: 26, z: 28 }, { y: -20, z: 0, duration: 1.9 }, 31.5);

          // --- 10 CTA -> 11 CONTACT (33.6 -> 34.7), plateau 34.7 -> 36.1 ---
          enterScene('#cta', '#contact', 33.6, 1.1);
          masterTl
            .fromTo(
              '.contact__visual',
              { clipPath: 'inset(10% 0% 10% 0%)', rotateY: -3 },
              { clipPath: 'inset(0% 0% 0% 0%)', rotateY: 0, duration: 1.6 },
              33.9
            )
            .fromTo(
              '.js-contact-img',
              { yPercent: -8, scale: 1.08 },
              { yPercent: 8, scale: 1.02, duration: 1.8 },
              33.9
            );

          // --- 11 CONTACT -> 12 FOOTER (36.1 -> 37.4) ---
          enterScene('#contact', '#footer', 36.1, 1.3);
          masterTl.fromTo(
            '.js-footer-reveal',
            { y: 24, z: 20 },
            { y: 0, z: 0, duration: 1.2 },
            36.2
          );

          const onFilterRefresh = () => ScrollTrigger.refresh();
          window.addEventListener('kadence:projects-filter', onFilterRefresh);
          window.addEventListener('kadence:gallery-filter', onFilterRefresh);

          return () => {
            window.removeEventListener('kadence:projects-filter', onFilterRefresh);
            window.removeEventListener('kadence:gallery-filter', onFilterRefresh);
            stage.classList.remove('parallax-stage--active');
            scenes.forEach((s) => gsap.set(s, { clearProps: 'all' }));
            masterStRef.current = null;
            masterTlRef.current = null;
          };
        }

        // TABLET & MOBILE (<= 1023px): Touch-friendly editorial layout with lightweight parallax & zero pinning traps
        stage.classList.remove('parallax-stage--active');

        gsap.fromTo(
          '.hero__bg-img',
          { yPercent: -4, scale: 1 },
          {
            yPercent: 10,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.9 },
          }
        );

        gsap.utils.toArray<HTMLElement>('.parallax-frame img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.07 },
            {
              yPercent: 5,
              scale: 1.01,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement || img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        });

        const mobileStages = gsap.utils.toArray<HTMLElement>('.js-approach-stage');
        mobileStages.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            onEnter: () =>
              window.dispatchEvent(
                new CustomEvent('kadence:approach-stage', { detail: { index: idx } })
              ),
          });
        });

        return undefined;
      }
    );

    return () => {
      mm.revert();
    };
  }, [revealStarted]);

  // Smooth deterministic navigation directly to any pinned scene plateau or sub-service beat
  const scrollToTarget = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const st = masterStRef.current;
    const tl = masterTlRef.current;

    if (st && tl && window.innerWidth >= 1024) {
      const subTime = SUB_TARGETS[id];
      const scene = SCENE_TARGETS.find((s) => s.id === id);
      const targetTime = typeof subTime === 'number' ? subTime : scene?.settledAt;

      if (typeof targetTime === 'number') {
        const progress = Math.max(0, Math.min(1, targetTime / tl.duration()));
        const targetScroll = st.start + (st.end - st.start) * progress;
        window.scrollTo({ top: Math.round(targetScroll), behavior: 'smooth' });
        return;
      }
    }

    const domId = id.startsWith('service-')
      ? 'services'
      : id.startsWith('projects-')
        ? 'projects'
        : id.startsWith('inspiration-')
          ? 'inspiration'
          : id;
    const target = document.getElementById(domId);
    if (!target) return;
    const offset = domId === 'home' ? 0 : 80;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  return { scrollToTarget };
}
