import { defineConfig, type Plugin } from "vite";
import { resolve } from "path";
import { createHash } from "crypto";
import dts from "vite-plugin-dts";

// The runtime links dist/well-waterfall.css with an integrity attribute (src/lib/stylesheet.ts),
// but its hash only exists once the CSS has been emitted. This fills it in, in every chunk that
// carries the placeholder. The two are the same length, so source map columns do not move.
const CSS_FILE = "well-waterfall.css";
const CSS_INTEGRITY_PLACEHOLDER = "__WTF_CSS_INTEGRITY_PLACEHOLDER__" + "_".repeat(18);

function stylesheetIntegrity(): Plugin {
  return {
    name: "waterfall-stylesheet-integrity",
    enforce: "post",
    generateBundle(_options, bundle) {
      const css = bundle[CSS_FILE];
      if (!css || css.type !== "asset") this.error(`${CSS_FILE} was not emitted`);
      const integrity = "sha256-" + createHash("sha256").update(css.source).digest("base64");
      if (integrity.length !== CSS_INTEGRITY_PLACEHOLDER.length) this.error("integrity and placeholder lengths differ");

      let filled = 0;
      for (const file of Object.values(bundle)) {
        if (file.type !== "chunk" || !file.code.includes(CSS_INTEGRITY_PLACEHOLDER)) continue;
        file.code = file.code.split(CSS_INTEGRITY_PLACEHOLDER).join(integrity);
        filled++;
      }
      if (filled === 0) this.error("no chunk carries the stylesheet integrity placeholder");
    },
  };
}

export default defineConfig(({ mode }) => {
  // `vite build --mode attributes` builds well-waterfall/attributes: just the attribute and element name constants,
  // without Swiper or the runtime, for tools like the Wellspring App. Its types come from the main build.
  if (mode === "attributes") {
    return {
      build: {
        lib: {
          entry: "src/attributes.ts",
          formats: ["es"],
          fileName: () => "attributes.js",
        },
        outDir: "dist",
        emptyOutDir: false,
        sourcemap: true,
      },
    };
  }

  return {
    server: {
      // demo.html loads the built bundle from dist/, which sits outside Vite's watch, so its ETag
      // can go stale and a rebuild keeps serving the old file until a hard refresh.
      headers: { "Cache-Control": "no-store" },
    },
    plugins: [
      stylesheetIntegrity(),
      dts({
        insertTypesEntry: true,
        exclude: ["**/*.test.ts", "**/*.spec.ts"],
      }),
    ],
    build: {
      lib: {
        entry: "src/index.ts", // your current entry
        name: "Waterfall",
        formats: ["es", "umd"],
        fileName: (format) => (format === "umd" ? "well-waterfall.umd.js" : "well-waterfall.es.js"),
        // Swiper's CSS as its own file, linked at runtime by src/lib/stylesheet.ts.
        cssFileName: "well-waterfall",
      },
      outDir: "dist",
      sourcemap: true,
      rollupOptions: {
        // Ensure external dependencies are not bundled
        external: [],
        output: {
          globals: {},
        },
      },
    },
    resolve: {
      alias: {
        lib: resolve(__dirname, "src/lib"),
      },
    },
    define: {
      APP_VERSION: JSON.stringify(process.env.npm_package_version),
    },
  };
});
