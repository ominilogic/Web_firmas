/**
 * Auditoría visual profunda: overflow, layout, contrastes.
 */
(() => {
  const issues = [];

  // 1. Overflow horizontal
  const docWidth = document.documentElement.scrollWidth;
  const winWidth = window.innerWidth;
  if (docWidth > winWidth + 5) {
    issues.push({
      type: 'horizontal-overflow',
      docWidth,
      winWidth,
      diff: docWidth - winWidth,
    });
  }

  // 2. Elementos que sobresalen del viewport derecho
  const all = document.querySelectorAll('*');
  all.forEach((el) => {
    if (el.children.length > 5) return; // skip containers grandes
    const r = el.getBoundingClientRect();
    if (r.right > winWidth + 2 && r.width < 500 && r.width > 0) {
      issues.push({
        type: 'element-overflow-right',
        tag: el.tagName,
        right: Math.round(r.right),
        width: Math.round(r.width),
        text: (el.textContent || '').substring(0, 30).trim(),
      });
    }
  });

  // 3. Texto sin contraste suficiente (mejorado)
  const textSamples = [];
  document.querySelectorAll('p, span, div, h1, h2, h3, h4, h5, h6').forEach((el) => {
    if (el.children.length > 0) return;
    const text = (el.textContent || '').trim();
    if (text.length < 3) return;
    const c = getComputedStyle(el).color;
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return;
    const [, r, g, b, a] = m.map(Number);
    // Calcular luminosidad relativa
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    // Sobre fondo oscuro (obsidian ~10), texto con lum < 0.1 es muy bajo contraste
    if (lum < 0.08 && !el.className.includes('text-stroke')) {
      textSamples.push({
        text: text.substring(0, 40),
        color: c,
        lum: lum.toFixed(3),
        tag: el.tagName,
        cls: (el.className || '').toString().substring(0, 40),
      });
    }
  });

  // 4. Botones/links sin hover state
  const interactiveNoHover = [];
  document.querySelectorAll('button, a').forEach((el) => {
    const text = (el.textContent || '').trim();
    if (text.length < 3) return;
    const cls = (el.className || '').toString();
    // Si no tiene transition ni hover en clase, marcarlo
    if (!cls.includes('hover') && !cls.includes('transition') && !cls.includes('group')) {
      interactiveNoHover.push({ text: text.substring(0, 30), tag: el.tagName });
    }
  });

  // 5. Imágenes sin alt
  const imgNoAlt = [];
  document.querySelectorAll('img').forEach((img) => {
    if (!img.alt || img.alt.trim() === '') {
      imgNoAlt.push({ src: img.src.substring(0, 50) });
    }
  });

  // 6. Headings sin jerarquía
  const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  const headingIssues = [];
  let lastLevel = 0;
  headings.forEach((h) => {
    const level = parseInt(h.tagName[1]);
    if (lastLevel > 0 && level > lastLevel + 1) {
      headingIssues.push({
        type: 'skip',
        from: `h${lastLevel}`,
        to: `h${level}`,
        text: (h.textContent || '').trim().substring(0, 30),
      });
    }
    lastLevel = level;
  });

  return JSON.stringify({
    overflow: issues.slice(0, 10),
    lowContrast: textSamples.slice(0, 5),
    noHover: interactiveNoHover.slice(0, 5),
    imgNoAlt: imgNoAlt.slice(0, 5),
    headingIssues: headingIssues.slice(0, 5),
    stats: {
      totalHeadings: headings.length,
      totalInteractive: document.querySelectorAll('button, a').length,
      totalImgs: document.querySelectorAll('img').length,
      docHeight: document.documentElement.scrollHeight,
    }
  }, null, 2);
})()
