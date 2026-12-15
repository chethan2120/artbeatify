'use client';

import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { scrollToHash } from '@/lib/scrollToTop';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Site-wide motion. One mount, no per-component wrappers.
 * Everything is opt-in through `data-reveal` on the element itself.
 *   text     — rise + fade (default)
 *   stagger  — children rise in sequence
 *   image    — soft scale-down settle
 *   pulse    — the signature stroke draws itself
 *   parallax — slow vertical drift while in view
 */
export default function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    // Every route opens at the top. The smoother owns the scroll position once
    // it exists, so reset the window first and the smoother again below.
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.reveal', { opacity: 1, y: 0, clearProps: 'transform' });
      });

      // Three separate blocks, added in page order, so crossing the rail's
      // breakpoint only rebuilds the rail and not the smoother around it.
      mm.add(MOTION_OK, () => {
        gsap.defaults({ ease: 'power3.out', duration: 1 });

        // Smooth scrolling on pointer devices only. Touch keeps the native
        // momentum it already has — smoothing it makes phones feel laggy.
        const smoother = ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.1,
          smoothTouch: 0,
          effects: true,
          normalizeScroll: true,
        });
        smoother.scrollTop(0);

        // #hash links, find-in-page and scrollIntoView scroll the fixed wrapper
        // itself, which the visitor can never scroll back. Hand that distance
        // to the smoother: same place on screen, and the page still scrolls.
        const wrapper = smoother.wrapper();
        const onWrapperScroll = () => {
          const distance = wrapper.scrollTop;
          if (!distance) return;
          wrapper.scrollTop = 0;
          smoother.scrollTop(smoother.scrollTop() + distance);
        };
        wrapper.addEventListener('scroll', onWrapperScroll);

        // Hero: the painting settles, then the words arrive under it.
        const hero = document.querySelector('[data-hero]');
        if (hero) {
          gsap
            .timeline()
            .from(hero.querySelector('.hero-media img'), { scale: 1.12, duration: 1.8 })
            .from(
              hero.querySelectorAll('[data-hero-line]'),
              { yPercent: 110, opacity: 0, duration: 1.2, stagger: 0.12 },
              0.35,
            );
        }

        return () => wrapper.removeEventListener('scroll', onWrapperScroll);
      });

      mm.add(`(min-width: 901px) and ${MOTION_OK}`, () => {
        // Selected works: pin the section and pull the rail sideways with
        // the scrollbar. Narrow screens keep the native snap-scroller (CSS).
        const rail = document.querySelector<HTMLElement>('[data-track-rail]');
        if (rail) {
          const distance = () => rail.scrollWidth - window.innerWidth + 32;
          gsap.to(rail, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: rail.parentElement,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              // Measured first: the pin pushes everything below it down.
              refreshPriority: 1,
            },
          });
        }
      });

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          const kind = el.dataset.reveal || 'text';
          const from =
            kind === 'image'
              ? { opacity: 0, scale: 1.04 }
              : { opacity: 0, y: 26 };

          if (kind === 'pulse') {
            const path = el.querySelector('path') as SVGPathElement | null;
            if (!path) return;
            const len = path.getTotalLength();
            gsap.set(el, { opacity: 1 });
            gsap.fromTo(
              path,
              { strokeDasharray: len, strokeDashoffset: len },
              {
                strokeDashoffset: 0,
                duration: 1.6,
                ease: 'power2.inOut',
                scrollTrigger: { trigger: el, start: 'top 88%' },
              },
            );
            return;
          }

          if (kind === 'stagger') {
            gsap.set(el, { opacity: 1 });
            gsap.from(el.children, {
              opacity: 0,
              y: 34,
              duration: 1.1,
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: 'top 85%' },
            });
            return;
          }

          gsap.fromTo(el, from, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });

        // Gentle image drift. Never enough to make the gallery hard to read.
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, scrub: true },
            },
          );
        });
      });
    });

    ScrollTrigger.refresh();
    if (window.location.hash) scrollToHash(window.location.hash);
    return () => {
      ctx.revert();
      ScrollSmoother.get()?.kill();
    };
  }, [pathname]);

  return null;
}
