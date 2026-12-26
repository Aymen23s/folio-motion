const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const stickyTop = (viewport, height) => Math.min(0, viewport - height);
export const step = (index, delta, length) => clamp(index + delta, 0, Math.max(0, length - 1));
export const swipe = (dx, dy) => Math.abs(dx) > Math.max(32, Math.abs(dy)*1.2) ? -Math.sign(dx) : 0;
export function depth(distance) {
  const d = Math.min(2.6, Math.abs(distance));
  return {
    transform: 'translateZ('+(-120*d)+'px) rotateY('+(-Math.sign(distance)*Math.min(58,42*d))+'deg) scale('+(1-.06*d)+')',
    opacity: 1-.28*d, zIndex: 10-Math.ceil(d)
  };
}
export function observePanels(root, active) {
  const panels = Array.from(root.children).filter(x => x.matches('[data-panel]'));
  let frame = 0;
  function measure() {
    frame = 0;
    const vh = Math.max(1, window.innerHeight);
    const rows = panels.map(p => ({top:p.getBoundingClientRect().top, height:p.offsetHeight}));
    let index = 0;
    rows.forEach(({top,height}, i) => {
      if (top <= vh * .45) index = i;
      const progress = rows[i+1] ? clamp(1 - rows[i+1].top/vh, 0, 1) : 0;
      const s = panels[i].style;
      s.setProperty('--pin', stickyTop(vh,height)+'px');
      s.setProperty('--scale', String(1 - progress*.1));
      s.setProperty('--angle', (progress*7)+'deg');
      s.setProperty('--shade', String(progress*.6));
    });
    if (panels.length) active(index);
  }
  function schedule(){ if (!frame) frame = requestAnimationFrame(measure); }
  const ro = new ResizeObserver(schedule);
  panels.forEach(p => ro.observe(p));
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  measure();
  return () => {
    ro.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}
