import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

function cleanPreviewUrls() {
  return {
    name: "clean-preview-urls",
    configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) return next()
        const [pathname, query] = req.url.split("?")
        if (pathname !== "/" && !pathname.endsWith("/") && !pathname.includes(".")) {
          req.url = `${pathname}/${query ? `?${query}` : ""}`
        }
        next()
      })
    },
  }
}

export default defineConfig({
  appType: "mpa",
  plugins: [react(), cleanPreviewUrls()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  ssr: {
    noExternal: true,
  },
})
