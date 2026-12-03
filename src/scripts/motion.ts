import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

const motionOk = '(prefers-reduced-motion: no-preference)';
const mm = gsap.matchMedia();

// Rolagem suave
mm.add(motionOk, () => {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});

// Projetos: passagem horizontal fixa no desktop, com o card em foco no centro.
// Criada antes dos gatilhos das seções seguintes, pois altera a altura da página.
mm.add(`(min-width: 1024px) and (min-height: 640px) and ${motionOk}`, () => {
  const section = document.querySelector<HTMLElement>('[data-projects]')!;
  const viewport = section.querySelector<HTMLElement>('[data-viewport]')!;
  const track = section.querySelector<HTMLElement>('[data-track]')!;
  const cards = $$('[data-project]', track);
  gsap.set(section, { height: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '4rem', paddingBottom: 0, scrollMarginTop: 0 });
  gsap.set(viewport, { width: '100%' });
  gsap.set(cards, { width: '32rem', minHeight: '23rem' });
  // As margens laterais permitem centralizar o primeiro e o último card.
  gsap.set(track, { flexDirection: 'row', width: 'max-content', paddingInline: 'calc(50vw - 16rem)' });
  const offset = (card: HTMLElement) => card.offsetLeft - cards[0].offsetLeft;
  const distance = () => offset(cards[cards.length - 1]);

  const focusCenter = () => {
    const x = -Number(gsap.getProperty(track, 'x'));
    cards.forEach((card) => {
      const away = Math.min(1, Math.abs(offset(card) - x) / card.offsetWidth);
      gsap.set(card, { opacity: 1 - away * 0.65, scale: 1 - away * 0.08 });
    });
  };

  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    onUpdate: focusCenter,
    scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true, onRefresh: focusCenter },
  });
  focusCenter();

  // Navegação por teclado: leva a rolagem até o card focado.
  const onFocus = (e: FocusEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-project]');
    const st = tween.scrollTrigger;
    if (!card || !st) return;
    section.scrollLeft = 0;
    window.scrollTo(0, st.start + offset(card));
  };
  track.addEventListener('focusin', onFocus);
  return () => {
    track.removeEventListener('focusin', onFocus);
    gsap.set(cards, { clearProps: 'opacity,scale,transform' });
  };
});

mm.add(motionOk, () => {
  // Abertura (menos de 2 s)
  const split = new SplitText('[data-name] > span', { type: 'chars', mask: 'chars', aria: 'none' });
  document.documentElement.classList.remove('anim');

  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.035 })
    .from('[data-intro]:not([data-name]):not([data-diagram])', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.07 }, 0.35)
    .from('[data-diagram]', { scale: 0.9, autoAlpha: 0, duration: 1 }, 0.3)
    .from('[data-wire]', { drawSVG: '0%', duration: 0.8, stagger: 0.08 }, 0.7)
    .from('[data-node]', { scale: 0.6, autoAlpha: 0, duration: 0.4, stagger: 0.08 }, 0.8);

  // Pulsos de dados percorrendo as conexões
  $$<SVGPathElement>('[data-pulse]').forEach((path, i) => {
    gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.6 + i * 0.55 })
      .set(path, { drawSVG: '0% 0%', opacity: 1 })
      .to(path, { drawSVG: '25% 55%', duration: 0.7, ease: 'none' })
      .to(path, { drawSVG: '100% 100%', duration: 0.9, ease: 'none' })
      .set(path, { opacity: 0 });
  });
  // Processador: pinos piscando e linha de varredura sobre o chip
  gsap.to('[data-pin]', {
    opacity: 1, duration: 0.18, repeat: -1, yoyo: true, repeatDelay: 2.4, delay: 1.6,
    stagger: { each: 0.09, from: 'random' },
  });
  gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 1.8 })
    .fromTo('[data-scan]', { top: '0%', opacity: 0.8 }, { top: '100%', duration: 1.4, ease: 'power1.inOut', immediateRender: false })
    .set('[data-scan]', { opacity: 0 });

  // Revelação no scroll
  gsap.set('[data-reveal]', { y: 32, autoAlpha: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 96%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  // Linha de fluxo da trajetória, acendendo cada etapa
  gsap.fromTo('[data-flow-line]', { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '[data-flow]', start: 'top 65%', end: 'bottom 65%', scrub: true },
  });
  $$('[data-flow-item]').forEach((item) => {
    const card = item.querySelector('[data-flow-card]')!;
    const dot = item.querySelector('[data-flow-dot]')!;
    const light = (on: boolean) => {
      card.classList.toggle('is-lit', on);
      dot.classList.toggle('!bg-accent', on);
    };
    ScrollTrigger.create({ trigger: item, start: 'top 60%', onEnter: () => light(true), onLeaveBack: () => light(false) });
  });

  return () => split.revert();
});

// Cursor reativo e botões magnéticos: só com mouse. O ponteiro do sistema é mantido.
mm.add(`(hover: hover) and (pointer: fine) and ${motionOk}`, () => {
  const abort = new AbortController();
  const { signal } = abort;
  const glow = document.querySelector<HTMLElement>('[data-glow]')!;
  const lock = document.querySelector<HTMLElement>('[data-lock]')!;
  gsap.set(glow, { xPercent: -50, yPercent: -50 });
  const x = gsap.quickTo(glow, 'x', { duration: 0.5, ease: 'power3' });
  const y = gsap.quickTo(glow, 'y', { duration: 0.5, ease: 'power3' });

  let target: Element | null = null;
  let settled = false;
  const frame = () => {
    const r = target!.getBoundingClientRect();
    return { x: r.left - 5, y: r.top - 5, width: r.width + 10, height: r.height + 10 };
  };
  const setTarget = (el: Element | null) => {
    if (el === target) return;
    target = el;
    settled = false;
    if (!el) {
      gsap.to(lock, { opacity: 0, scale: 1.15, duration: 0.2, overwrite: true });
      return;
    }
    const to = frame();
    gsap.fromTo(lock,
      { x: to.x - 12, y: to.y - 12, width: to.width + 24, height: to.height + 24, scale: 1, opacity: 0 },
      { ...to, opacity: 1, duration: 0.35, ease: 'power3.out', overwrite: true, onComplete: () => { settled = true; } });
  };
  // Acompanha o elemento durante a rolagem e o efeito magnético.
  const follow = () => { if (target && settled) gsap.set(lock, frame()); };
  gsap.ticker.add(follow);

  window.addEventListener('pointermove', (e) => {
    x(e.clientX);
    y(e.clientY);
    gsap.to(glow, { opacity: 1, duration: 0.3, overwrite: 'auto' });
    setTarget((e.target as Element).closest('a[href]'));
  }, { signal });
  window.addEventListener('scroll', () => {
    if (target && !target.matches(':hover')) setTarget(null);
  }, { signal, passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    setTarget(null);
    gsap.to(glow, { opacity: 0, duration: 0.3, overwrite: 'auto' });
  }, { signal });

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 });
    }, { signal });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' }), { signal });
  });
  return () => {
    abort.abort();
    gsap.ticker.remove(follow);
    gsap.set([glow, lock], { opacity: 0 });
  };
});

// Aba ativa e barra de progresso (funcionam mesmo sem animação)
const tabs = $$('[data-tab]');
const nav = document.querySelector<HTMLElement>('header nav')!;
const setActive = (id: string) => tabs.forEach((t) => {
  const active = t.dataset.tab === id;
  t.setAttribute('aria-current', String(active));
  if (active) nav.scrollTo({ left: t.offsetLeft - (nav.clientWidth - t.offsetWidth) / 2 });
});
setActive('home');
$$('main section[id]').forEach((section) => {
  const parent = section.parentElement!;
  ScrollTrigger.create({
    trigger: parent.classList.contains('pin-spacer') ? parent : section,
    start: 'top 50%', end: 'bottom 50%',
    onToggle: (self) => self.isActive && setActive(section.id),
  });
});
gsap.to('[data-progress]', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

document.fonts.ready.then(() => ScrollTrigger.refresh());
