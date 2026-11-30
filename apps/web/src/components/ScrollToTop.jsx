import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Handles route-change scroll resets, smooth anchor scrolling, and
 * interpolated wheel scrolling across website pages while preserving
 * native nested scroll containers and reduced-motion preferences.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const scrollStateRef = useRef({
    targetY: 0,
    currentY: 0,
    rafId: null,
    active: false,
  });

  useLayoutEffect(() => {
    const state = scrollStateRef.current;
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    state.active = false;

    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    state.targetY = 0;
    state.currentY = 0;
  }, [pathname, hash]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const state = scrollStateRef.current;
    state.currentY = window.scrollY;
    state.targetY = window.scrollY;

    const isInsideScrollable = (el) => {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const canScrollY =
          (overflowY === 'auto' || overflowY === 'scroll') &&
          node.scrollHeight > node.clientHeight + 2;
        if (canScrollY) return true;
        node = node.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = state.targetY - state.currentY;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo({ top: Math.round(state.targetY), left: window.scrollX, behavior: 'instant' });
        state.currentY = state.targetY;
        state.active = false;
        state.rafId = null;
        return;
      }

      state.currentY += diff * 0.16;
      window.scrollTo({ top: state.currentY, left: window.scrollX, behavior: 'instant' });
      state.rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isInsideScrollable(e.target)) return;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScroll <= 0) return;

      e.preventDefault();

      if (!state.active) {
        state.currentY = window.scrollY;
        state.targetY = window.scrollY;
      }

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      state.targetY = Math.max(0, Math.min(maxScroll, state.targetY + delta));

      if (!state.active) {
        state.active = true;
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!state.active) {
        state.currentY = window.scrollY;
        state.targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
    };
  }, []);

  return null;
};

export default ScrollToTop;
