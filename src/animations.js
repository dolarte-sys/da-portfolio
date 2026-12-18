import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * All page animations. Called from App inside useGSAP, so everything created
 * here is reverted automatically on unmount / hot reload.
 * Visitors who prefer reduced motion get the static page.
 */
export function setupAnimations() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.defaults({ ease: 'power3.out', duration: 0.9 });

    // ---------- Scroll progress bar ----------
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });

    // ---------- Hero intro ----------
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
    intro
      .from('.nav', { y: -30, autoAlpha: 0, duration: 0.7 })
      .from('.hero-kicker', { y: 20, autoAlpha: 0, duration: 0.6 }, '-=0.3')
      .from('.hero h1 .word', { yPercent: 110, duration: 1, stagger: 0.06 }, '-=0.3')
      .from('.hero-lede', { y: 24, autoAlpha: 0 }, '-=0.6')
      .from('.hero .hero-actions .btn', { y: 20, autoAlpha: 0, stagger: 0.1 }, '-=0.6')
      .from('.portrait', { clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 1.3, ease: 'expo.out' }, 0.4)
      .from('.portrait img', { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0.4)
      .from('.hero-card', { x: -60, rotate: -6, autoAlpha: 0, duration: 1.1 }, 0.9)
      .from('.hero-badge', { scale: 0, rotate: -90, duration: 0.9, ease: 'back.out(1.8)' }, 1.1);


    // Gentle idle float on the code card and badge.
    gsap.to('.hero-card', { y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
    gsap.to('.hero-badge', { rotate: 8, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });

    // Mouse parallax on the hero visuals (only on devices with a real pointer).
    const visual = document.querySelector('.hero-visual');
    let onMove;
    if (visual && window.matchMedia('(pointer: fine)').matches) {
      const layers = gsap.utils.toArray('.hero-visual [data-depth]').map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(el, 'yPercent', { duration: 0.8, ease: 'power3' }),
      }));
      onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * 18 * l.depth);
          l.y(ny * 2 * l.depth);
        });
      };
      window.addEventListener('mousemove', onMove);
    }

    // Hero drifts away as you scroll past it.
    gsap.to('.hero-visual', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    // ---------- Marquee ----------
    const loop = gsap.to('.marquee-track', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        // Speed up briefly with scroll velocity, then ease back to normal.
        const boost = gsap.utils.clamp(1, 5, Math.abs(self.getVelocity()) / 300);
        gsap.timeline()
          .to(loop, { timeScale: boost, duration: 0.2, overwrite: true })
          .to(loop, { timeScale: 1, duration: 1 });
      },
    });

    // ---------- Section headings ----------
    gsap.utils.toArray('.section-head').forEach((head) => {
      gsap.from(head.children, {
        y: 40,
        autoAlpha: 0,
        stagger: 0.12,
        scrollTrigger: { trigger: head, start: 'top 85%' },
      });
    });

    // ---------- Projects ----------
    gsap.utils.toArray('.project').forEach((card, i) => {
      gsap.from(card, {
        y: 80,
        autoAlpha: 0,
        duration: 1.1,
        delay: i * 0.12,
        scrollTrigger: { trigger: card, start: 'top 88%' },
      });
      const media = card.querySelector('.project-media');
      const img = card.querySelector('.project-media img');
      gsap.from(media, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 1.3,
        ease: 'expo.out',
        delay: i * 0.12 + 0.15,
        scrollTrigger: { trigger: card, start: 'top 88%' },
      });
      gsap.fromTo(
        img,
        { yPercent: -6 },
        { yPercent: 6, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true } }
      );
      gsap.from(card.querySelectorAll('.flow li, .ticks li, .chips li'), {
        y: 14,
        autoAlpha: 0,
        stagger: 0.035,
        duration: 0.6,
        scrollTrigger: { trigger: card.querySelector('.flow'), start: 'top 88%' },
      });
    });

    // ---------- Experience timeline ----------
    gsap.fromTo(
      '.timeline-progress',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
      }
    );
    gsap.utils.toArray('.job').forEach((job) => {
      gsap.from(job, {
        x: -40,
        autoAlpha: 0,
        scrollTrigger: { trigger: job, start: 'top 82%' },
      });
    });
    gsap.from('.extra', {
      y: 40,
      autoAlpha: 0,
      stagger: 0.12,
      scrollTrigger: { trigger: '.extras', start: 'top 88%' },
    });

    // ---------- Skills ----------
    gsap.utils.toArray('.skill-group').forEach((group) => {
      gsap.from(group.querySelectorAll('h3, li'), {
        y: 18,
        scale: 0.9,
        autoAlpha: 0,
        stagger: 0.04,
        duration: 0.6,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: group, start: 'top 88%' },
      });
    });

    // ---------- Contact ----------
    const contact = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 70%' } });
    contact
      .from('.contact .eyebrow', { y: 20, autoAlpha: 0, duration: 0.6 })
      .from('.contact h2 .word', { yPercent: 110, stagger: 0.035, duration: 0.9, ease: 'power4.out' }, '-=0.3')
      .from('.contact p, .contact .btn', { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.7 }, '-=0.5');

    return () => {
      if (onMove) window.removeEventListener('mousemove', onMove);
    };
  });

  return mm;
}
