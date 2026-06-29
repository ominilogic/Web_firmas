/**
 * Auditoría completa de assets y enlaces.
 */
(() => {
  const issues = [];

  // 1. Verificar que todos los assets carguen (img, link[rel], etc.)
  const allImgs = Array.from(document.querySelectorAll('img'));
  allImgs.forEach((img) => {
    if (!img.complete || img.naturalWidth === 0) {
      issues.push({ type: 'broken-img', src: img.src.substring(0, 80) });
    }
  });

  // 2. Verificar favicon
  const favicon = document.querySelector('link[rel="icon"], link[rel="shortcut icon"]');
  if (!favicon) issues.push({ type: 'no-favicon' });

  // 3. Verificar manifest
  const manifest = document.querySelector('link[rel="manifest"]');
  if (!manifest) issues.push({ type: 'no-manifest' });

  // 4. Verificar theme-color
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (!themeColor) issues.push({ type: 'no-theme-color' });

  // 5. Verificar canonical
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) issues.push({ type: 'no-canonical' });

  // 6. Verificar OG tags
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDesc = document.querySelector('meta[property="og:description"]');
  const ogImage = document.querySelector('meta[property="og:image"]');
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogTitle || !ogDesc || !ogImage || !ogUrl) {
    issues.push({ type: 'missing-og', missing: { title: !ogTitle, desc: !ogDesc, image: !ogImage, url: !ogUrl } });
  }

  // 7. JSON-LD schemas
  const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
  const ldTypes = ldScripts.map(s => {
    try { return JSON.parse(s.textContent)['@type']; } catch { return 'invalid-json'; }
  });

  // 8. Verificar lang attribute
  const lang = document.documentElement.lang;
  if (!lang) issues.push({ type: 'no-lang' });

  // 9. Verificar viewport meta
  const viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) issues.push({ type: 'no-viewport' });

  // 10. Title length
  const title = document.title;
  if (title.length < 30 || title.length > 60) {
    issues.push({ type: 'title-length', length: title.length, title });
  }

  return JSON.stringify({
    totalIssues: issues.length,
    issues,
    stats: {
      imgs: allImgs.length,
      ldSchemas: ldTypes,
      lang,
      title,
      titleLength: title.length,
      canonical: canonical?.href,
      ogUrl: ogUrl?.content,
      ogImage: ogImage?.content,
      themeColor: themeColor?.content,
      manifest: manifest?.href,
    }
  }, null, 2);
})()
