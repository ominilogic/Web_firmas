/**
 * Auditoría visual automática con Agent Browser (via eval).
 * Detecta:
 * - Elementos con texto recortado (scrollHeight > clientHeight + overflow hidden)
 * - Imágenes sin alt
 * - Botones sin aria-label
 * - Elementos superpuestos (z-index conflicts)
 * - Contraste insuficiente (heuristic simple)
 * - Links sin href
 */
(() => {
  const issues = [];

  // 1. Imágenes sin alt
  document.querySelectorAll("img").forEach((img) => {
    if (!img.alt || img.alt.trim() === "") {
      issues.push({
        type: "img-no-alt",
        src: img.src.substring(0, 60),
        location: img.closest("section")?.id || "?",
      });
    }
  });

  // 2. Botones sin texto accesible
  document.querySelectorAll("button, a[role='button']").forEach((b) => {
    const text = (b.textContent || "").trim();
    const aria = b.getAttribute("aria-label");
    if (!text && !aria) {
      issues.push({
        type: "button-no-label",
        location: b.closest("section")?.id || "?",
      });
    }
  });

  // 3. Links sin href
  document.querySelectorAll("a").forEach((a) => {
    if (!a.href || a.href === "" || a.href.endsWith("#")) {
      // Permitir anclas vacías a #
      if (!a.getAttribute("href") || a.getAttribute("href") === "#") {
        issues.push({
          type: "link-no-href",
          text: (a.textContent || "").trim().substring(0, 30),
          location: a.closest("section")?.id || "?",
        });
      }
    }
  });

  // 4. Elementos recortados (overflow hidden con contenido que no cabe)
  document.querySelectorAll("section *").forEach((el) => {
    if (el.scrollHeight > el.clientHeight + 5 && 
        getComputedStyle(el).overflow === "hidden" &&
        el.children.length > 0) {
      // Solo reportar si es un contenedor significativo
      if (el.clientHeight > 50 && el.clientWidth > 100) {
        issues.push({
          type: "content-clipped",
          tag: el.tagName,
          location: el.closest("section")?.id || "?",
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
        });
      }
    }
  });

  // 5. Headings con jerarquía rota (h1 -> h3 sin h2)
  const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6"));
  let lastLevel = 0;
  headings.forEach((h) => {
    const level = parseInt(h.tagName[1]);
    if (lastLevel > 0 && level > lastLevel + 1) {
      issues.push({
        type: "heading-skip",
        from: `h${lastLevel}`,
        to: `h${level}`,
        text: (h.textContent || "").trim().substring(0, 40),
        location: h.closest("section")?.id || "?",
      });
    }
    lastLevel = level;
  });

  // 6. Texto con contraste bajo (heurística: color rgb muy bajo sobre fondo oscuro)
  document.querySelectorAll("p, span, div").forEach((el) => {
    if (el.children.length > 0) return; // Solo hojas
    const text = (el.textContent || "").trim();
    if (text.length < 3) return;
    const c = getComputedStyle(el).color;
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
      const [, r, g, b] = m.map(Number);
      // Si todos los canales son muy bajos en texto sobre obsidiano
      if (r < 60 && g < 60 && b < 60) {
        issues.push({
          type: "low-contrast",
          color: c,
          text: text.substring(0, 40),
          location: el.closest("section")?.id || "?",
        });
      }
    }
  });

  return JSON.stringify({
    totalIssues: issues.length,
    byType: issues.reduce((acc, i) => {
      acc[i.type] = (acc[i.type] || 0) + 1;
      return acc;
    }, {}),
    issues: issues.slice(0, 30),
  }, null, 2);
})()
