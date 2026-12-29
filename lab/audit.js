/* One measurement function shared by Playwright and the in-browser width test. */
globalThis.inspectLayout = function audit(doc) {
  'use strict';
  const win = doc.defaultView;
  const width = doc.documentElement.clientWidth;
  const round = (n) => Math.round(n * 100) / 100;
  const box = (r) => ({
    x: round(r.left + win.scrollX),
    y: round(r.top + win.scrollY),
    w: round(r.width),
    h: round(r.height),
  });
  const findings = [];
  const targets = [...doc.querySelectorAll('[data-bench]')];
  function report(type, label, px, rect, limit) {
    findings.push({ type, label, px: round(px), rect: box(rect), limit: box(limit) });
  }
  const viewport = {
    left: 0,
    top: 0,
    width,
    height: win.innerHeight,
    right: width,
    bottom: win.innerHeight,
  };
  const overflow = doc.documentElement.scrollWidth - width;
  if (overflow > 1)
    report('page-overflow', 'Page', overflow, doc.documentElement.getBoundingClientRect(), viewport);
  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    const label = el.dataset.bench || el.tagName;
    const css = win.getComputedStyle(el);
    if (rect.width === 0 || rect.height === 0 || css.visibility === 'hidden' || css.display === 'none') {
      report('missing', label, 0, rect, viewport);
      continue;
    }
    const beyond = Math.max(0, rect.right - width, -rect.left);
    if (beyond > 1) report('viewport', label, beyond, rect, viewport);
    let parent = el.parentElement;
    while (parent && parent !== doc.documentElement) {
      const outer = parent.getBoundingClientRect();
      const styles = win.getComputedStyle(parent);
      const dx = ['hidden', 'clip'].includes(styles.overflowX)
        ? Math.max(outer.left - rect.left, rect.right - outer.right)
        : 0;
      const dy = ['hidden', 'clip'].includes(styles.overflowY)
        ? Math.max(outer.top - rect.top, rect.bottom - outer.bottom)
        : 0;
      if (Math.max(dx, dy) > 1) {
        report('clipped', label, Math.max(dx, dy), rect, outer);
        break;
      }
      parent = parent.parentElement;
    }
    if (el.matches('button,a[href],input,[role=button]') && Math.min(rect.width, rect.height) < 40)
      report('small-control', label, 40 - Math.min(rect.width, rect.height), rect, rect);
    if (el.dataset.noOverlap) {
      for (const other of targets.filter((o) => o.dataset.bench === el.dataset.noOverlap)) {
        const o = other.getBoundingClientRect();
        const depth = Math.min(
          rect.right - o.left,
          o.right - rect.left,
          rect.bottom - o.top,
          o.bottom - rect.top,
        );
        if (depth > 1) report('overlap', label + ' / ' + other.dataset.bench, depth, rect, o);
      }
    }
  }
  return {
    width,
    height: win.innerHeight,
    checked: targets.length,
    findings,
    targets: targets.map((el) => ({ label: el.dataset.bench, rect: box(el.getBoundingClientRect()) })),
  };
};
