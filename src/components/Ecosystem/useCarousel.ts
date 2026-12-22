import {useEffect, useState, type RefObject} from 'react';

const SLIDE_MS = 10_000;

const prefersLessMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Where a slide starts, measured from the first one. */
const startOf = (slides: readonly HTMLElement[], index: number): number =>
  (slides[index]?.offsetLeft ?? 0) - (slides[0]?.offsetLeft ?? 0);

const slidesOf = (list: HTMLElement): HTMLElement[] => [...list.children] as HTMLElement[];

/**
 * Moves the band on by one product every ten seconds. It holds under a mouse, while anything inside has focus, in a
 * hidden tab and once Pause is pressed, and never starts for a reader who asked for less motion. The track is a native
 * scroller, so a swipe works without any of this.
 *
 * @param band - the whole section: a pointer or focus inside it holds the slide
 * @param track - the scrolling list
 * @returns the slide in view, whether Pause was pressed, whether it is moving, and the controls
 */
export function useCarousel(band: RefObject<HTMLElement | null>, track: RefObject<HTMLElement | null>) {
  const [at, setAt] = useState(0);
  const [isStopped, setStopped] = useState(false);
  const [isHeld, setHeld] = useState(true);

  const go = (step: 1 | -1): void => {
    const list = track.current;
    if (list === null) return;
    const slides = slidesOf(list);
    const last = slides.length - Math.max(1, Math.round(list.clientWidth / (slides[0]?.offsetWidth || list.clientWidth)));
    const next = at + step > last ? 0 : at + step < 0 ? last : at + step;
    list.scrollTo({left: startOf(slides, next), behavior: prefersLessMotion() ? 'auto' : 'smooth'});
    setAt(next);
  };

  useEffect(() => {
    const element = band.current;
    if (element === null) return undefined;
    let over = false;
    let inside = element.contains(document.activeElement);
    const settle = (): void => setHeld(over || inside || document.hidden || prefersLessMotion());
    const enter = (event: PointerEvent): void => { over = event.pointerType === 'mouse'; settle(); };
    const leave = (): void => { over = false; settle(); };
    const focusIn = (): void => { inside = true; settle(); };
    const focusOut = (event: FocusEvent): void => { inside = element.contains(event.relatedTarget as Node | null); settle(); };
    element.addEventListener('pointerenter', enter);
    element.addEventListener('pointerleave', leave);
    element.addEventListener('focusin', focusIn);
    element.addEventListener('focusout', focusOut);
    document.addEventListener('visibilitychange', settle);
    settle();
    return () => {
      element.removeEventListener('pointerenter', enter);
      element.removeEventListener('pointerleave', leave);
      element.removeEventListener('focusin', focusIn);
      element.removeEventListener('focusout', focusOut);
      document.removeEventListener('visibilitychange', settle);
    };
  }, [band]);

  /* A swipe moves the count too, and so does the position a reload restores. */
  useEffect(() => {
    const list = track.current;
    if (list === null) return undefined;
    const settle = (): void => {
      const slides = slidesOf(list);
      const distance = (index: number): number => Math.abs(startOf(slides, index) - list.scrollLeft);
      setAt(slides.reduce((near, _, index) => (distance(index) < distance(near) ? index : near), 0));
    };
    list.addEventListener('scrollend', settle);
    if (list.scrollLeft !== 0) settle();
    return () => list.removeEventListener('scrollend', settle);
  }, [track]);

  const isMoving = !isStopped && !isHeld;
  useEffect(() => {
    if (!isMoving) return undefined;
    // polling-exception: local-timer — it moves the carousel and asks for no data
    const timer = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  });

  return {at, isStopped, isMoving, go, toggle: () => setStopped((was) => !was)};
}
