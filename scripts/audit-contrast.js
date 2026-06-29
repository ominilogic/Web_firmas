/**
 * Solo low-contrast + otros
 */
(() => {
  const issues = [];
  document.querySelectorAll("p, span, div, h1, h2, h3, h4, h5, h6, button, a").forEach((el) => {
    if (el.children.length > 0) return;
    const text = (el.textContent || "").trim();
    if (text.length < 3) return;
    const c = getComputedStyle(el).color;
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
      const [, r, g, b] = m.map(Number);
      if (r < 60 && g < 60 && b < 60) {
        issues.push({
          tag: el.tagName,
          color: c,
          text: text.substring(0, 50),
          location: el.closest("section")?.id || "?",
          cls: el.className?.toString().substring(0, 50),
        });
      }
    }
  });
  return JSON.stringify(issues.slice(0, 30), null, 2);
})()
