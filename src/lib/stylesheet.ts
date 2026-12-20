// Swiper's CSS ships as dist/well-waterfall.css and is linked from here, rather than compiled into
// the script and written into the page as an inline <style>. A site with a strict Content
// Security Policy (no 'unsafe-inline' for styles) blocks inline styles, so sliders would render
// unstyled; a <link> to an allowed host is fine.

const STYLESHEET = "well-waterfall.css";

// Swapped for the stylesheet's SRI by the build (stylesheetIntegrity in vite.config.ts), once the
// CSS has been emitted and can be hashed. Same length as an sha256 SRI, so source maps stay exact.
const INTEGRITY = "__WTF_CSS_INTEGRITY_PLACEHOLDER____________________";

// Read while the script first runs: document.currentScript is null once it has finished.
const scriptSrc = (document.currentScript as HTMLScriptElement | null)?.src;

// Next to the script when it was loaded by its full dist path (the pinned Wellspring install, or a
// self-hosted copy). Otherwise - a module script, a bare `well-waterfall@x.y.z` URL, a bundler -
// the same version on jsDelivr.
function stylesheetUrl(): string {
  if (scriptSrc && /\/well-waterfall\.(umd|es)\.js([?#]|$)/.test(scriptSrc)) {
    return new URL(STYLESHEET, scriptSrc).href;
  }
  return `https://cdn.jsdelivr.net/npm/well-waterfall@${APP_VERSION}/dist/${STYLESHEET}`;
}

export function linkStylesheet() {
  // A site that links the stylesheet itself keeps its own.
  if (document.querySelector(`link[rel~="stylesheet"][href*="${STYLESHEET}"]`)) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = stylesheetUrl();
  // Leave integrity off if the build did not fill it in, rather than block the stylesheet.
  if (!INTEGRITY.startsWith("__")) link.integrity = INTEGRITY;
  link.crossOrigin = "anonymous";
  (document.head || document.documentElement).appendChild(link);
}
