import { ScrollSmoother } from 'gsap/ScrollSmoother';

/**
 * Jump to the top of the page. Goes through ScrollSmoother when it is running,
 * because the smoother owns the scroll position and window.scrollTo fights it.
 */
export function scrollToTop(animate = false) {
  const smoother = ScrollSmoother.get();
  if (smoother) {
    if (animate) smoother.scrollTo(0, true);
    else smoother.scrollTop(0);
    return;
  }
  window.scrollTo({ top: 0, behavior: animate ? 'smooth' : 'auto' });
}
