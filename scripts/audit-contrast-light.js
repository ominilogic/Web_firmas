/**
 * Auditoría de contraste para light mode.
 * Detecta texto claro sobre fondo claro (invisible).
 */
(() => {
  const issues = [];
  const all = document.querySelectorAll('*');

  all.forEach((el) => {
    if (el.children.length > 0) return;
    const text = (el.textContent || '').trim();
    if (text.length < 3) return;

    const style = getComputedStyle(el);
    const color = style.color;
    const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return;
    const [, r, g, b, a = 1] = m.map(Number);

    // Calcular luminosidad
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Si el texto es muy claro (lum > 0.8) y el fondo es claro, es invisible
    if (lum > 0.85 && a > 0.3) {
      // Verificar el fondo del padre
      const parent = el.parentElement;
      if (parent) {
        const parentBg = getComputedStyle(parent).backgroundColor;
        const pm = parentBg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (pm) {
          const [, pr, pg, pb] = pm.map(Number);
          const parentLum = (0.299 * pr + 0.587 * pg + 0.114 * pb) / 255;
          if (parentLum > 0.8) {
            issues.push({
              tag: el.tagName,
              text: text.substring(0, 40),
              color: color,
              lum: lum.toFixed(3),
              parentLum: parentLum.toFixed(3),
              cls: (el.className || '').toString().substring(0, 50),
            });
          }
        }
      }
    }
  });

  return JSON.stringify({
    mode: document.documentElement.className,
    totalIssues: issues.length,
    issues: issues.slice(0, 15),
  }, null, 2);
})()
