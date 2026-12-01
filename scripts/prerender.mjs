import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const dist = path.join(root, "dist")
const templatePath = path.join(dist, "index.html")
const template = fs.readFileSync(templatePath, "utf8")

if (!template.includes("<!--head-->") || !template.includes("<!--app-->")) {
  throw new Error("Built index.html is missing <!--head--> or <!--app--> markers")
}

const serverEntry = path.join(root, ".ssr", "entry-server.js")
const { render } = await import(pathToFileURL(serverEntry).href)

const routes = [
  ["/", "index.html"],
  ["/about", "about/index.html"],
  ["/book", "book/index.html"],
  ["/thanks", "thanks/index.html"],
  ["/privacy", "privacy/index.html"],
  ["/terms", "terms/index.html"],
  ["/404", "404.html"],
]

for (const [url, file] of routes) {
  const { html, head } = render(url)
  if (!html.includes("<h1")) {
    throw new Error(`Prerender for ${url} did not include an h1`)
  }
  const page = template
    .replace("<!--head-->", head)
    .replace("<!--app-->", html)
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page)
  console.log(`prerendered ${file}`)
}
