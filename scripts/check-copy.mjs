import fs from "node:fs"
import path from "node:path"

const root = process.cwd()

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist" || entry.name === ".ssr") {
      continue
    }
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else if (/\.(html|tsx?|jsx?|mjs|css|md|txt|xml|json)$/.test(entry.name)) acc.push(full)
  }
  return acc
}

const dollar = "$"
const priceAndProduct = [
  new RegExp("\\" + dollar + "50", "i"),
  new RegExp("50 dollars", "i"),
  new RegExp("fifty dollars", "i"),
  new RegExp("\\" + dollar + "4,000", "i"),
  new RegExp("\\" + dollar + "4000", "i"),
  new RegExp("\\" + dollar + "100\\b", "i"),
  new RegExp("100 per hour", "i"),
  new RegExp("100/hour", "i"),
  new RegExp("100/hr", "i"),
  new RegExp(["dillon", "ai"].join("\\."), "i"),
  new RegExp(["dillon", "ai"].join(""), "i"),
  new RegExp(["ai", "dillonghurd"].join("\\."), "i"),
  new RegExp(["personal", "finance"].join(" "), "i"),
  new RegExp("phoresis", "i"),
  new RegExp("phronesis", "i"),
]

const grainOnMarketing = [/grain/i, /dryer/i, /dri-?stack/i, /apex/i, /\bmoisture\b/i, /shivvers/i, /post-harvest/i]

function scan(file, patterns) {
  const text = fs.readFileSync(file, "utf8")
  const hits = []
  for (const pattern of patterns) {
    if (pattern.test(text)) hits.push(pattern.toString())
  }
  return hits
}

const failures = []

for (const file of walk(root)) {
  if (file.endsWith(`${path.sep}scripts${path.sep}check-copy.mjs`)) continue
  const hits = scan(file, priceAndProduct)
  if (hits.length) failures.push(`${path.relative(root, file)}: ${hits.join(", ")}`)
}

const dist = path.join(root, "dist")
for (const file of walk(dist)) {
  const hits = scan(file, priceAndProduct)
  if (hits.length) failures.push(`${path.relative(root, file)}: ${hits.join(", ")}`)
}

const marketingHtml = [
  "index.html",
  "book/index.html",
  "thanks/index.html",
  "privacy/index.html",
  "terms/index.html",
  "404.html",
]

for (const rel of marketingHtml) {
  const file = path.join(dist, rel)
  if (!fs.existsSync(file)) {
    failures.push(`missing ${rel}`)
    continue
  }
  const hits = scan(file, grainOnMarketing)
  if (hits.length) failures.push(`${rel} grain terms: ${hits.join(", ")}`)
  const html = fs.readFileSync(file, "utf8")
  if (!html.includes("<h1")) failures.push(`${rel} missing h1`)
  if (!html.includes("<title")) failures.push(`${rel} missing title`)
  if (html.includes("<!--app-->") || html.includes("<!--head-->")) failures.push(`${rel} still has template markers`)
}

const home = fs.readFileSync(path.join(dist, "index.html"), "utf8")
const about = fs.readFileSync(path.join(dist, "about/index.html"), "utf8")
const book = fs.readFileSync(path.join(dist, "book/index.html"), "utf8")

if (!home.includes("Senior engineering for companies that build real things.")) {
  failures.push("home is not using headline A")
}
if (home.includes("From prototype to product, without hiring a department.")) {
  failures.push("headline B is visible on home")
}
if (!home.includes("independent consulting practice")) {
  failures.push("home is missing the independence statement")
}
if (!home.includes("confidentiality agreements, and intellectual property protections are always honored")) {
  failures.push("home is missing the confidentiality sentence")
}
if (home.includes("confirm before launch") || home.includes("not active yet")) {
  failures.push("home still has a launch placeholder")
}
if (!about.includes("Dillon Gene Hurd")) failures.push("about is missing the name variant")
if (!about.includes("application/ld+json")) failures.push("about is missing JSON-LD")
if (!about.includes("W-PINN")) failures.push("about is missing W-PINN")
if (!book.includes("https://cal.com/dillon-hurd/setup-meeting")) failures.push("book is missing the Cal.com URL")
const privacy = fs.readFileSync(path.join(dist, "privacy/index.html"), "utf8")
const terms = fs.readFileSync(path.join(dist, "terms/index.html"), "utf8")
if (!privacy.includes("Last updated: December 1, 2026")) failures.push("privacy is missing the updated date")
if (!privacy.includes("Cloudflare")) failures.push("privacy is missing the hosting note")
if (!privacy.includes("https://cal.com/privacy")) failures.push("privacy is missing the Cal.com policy link")
if (!privacy.includes('href="/book"')) failures.push("privacy is missing the book link")
if (!terms.includes("An intro call does not start a project.")) {
  failures.push("terms is missing the intro-call paragraph")
}
if (!terms.includes("Independence and intellectual property")) {
  failures.push("terms is missing the independence heading")
}
if (!terms.includes("If these terms and a signed agreement differ, the signed agreement controls.")) {
  failures.push("terms is missing the signed-agreement sentence")
}
if (!terms.includes("Work product created for a client belongs to the client")) {
  failures.push("terms is missing the work-product sentence")
}
if (!terms.includes('href="/book"')) failures.push("terms is missing the book link")
for (const [name, html] of [["privacy", privacy], ["terms", terms]]) {
  if (html.includes("Draft placeholder") || html.includes("Placeholder")) {
    failures.push(`${name} still has a placeholder banner`)
  }
}
if (!fs.readFileSync(path.join(dist, "thanks/index.html"), "utf8").includes("noindex")) {
  failures.push("thanks should be noindex")
}

const publishedInbox = /mailto:|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/
const inboxCopy = ["not active yet", "this inbox", "confirm before launch"]
for (const file of walk(dist)) {
  if (!/\.(html|js)$/.test(file)) continue
  const text = fs.readFileSync(file, "utf8")
  const rel = path.relative(dist, file)
  if (publishedInbox.test(text)) failures.push(`${rel} publishes an email address`)
  for (const phrase of inboxCopy) {
    if (text.includes(phrase)) failures.push(`${rel} still says “${phrase}”`)
  }
}

const llmsFiles = ["llms.txt", "llms-full.txt"]
for (const rel of llmsFiles) {
  const file = path.join(dist, rel)
  if (!fs.existsSync(file)) {
    failures.push(`missing ${rel}`)
    continue
  }
  const text = fs.readFileSync(file, "utf8")
  if (!text.includes("Hurd & Co.")) failures.push(`${rel} is missing the practice name`)
  if (!text.includes("https://dillonghurd.com/book")) failures.push(`${rel} is missing the book link`)
  const grainHits = scan(file, grainOnMarketing)
  if (grainHits.length) failures.push(`${rel} grain terms: ${grainHits.join(", ")}`)
  if (publishedInbox.test(text)) failures.push(`${rel} publishes an email address`)
}

const robots = fs.readFileSync(path.join(dist, "robots.txt"), "utf8")
for (const agent of ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot"]) {
  if (!robots.includes(`User-agent: ${agent}`)) failures.push(`robots.txt is missing ${agent}`)
}
if (!robots.includes("Sitemap: https://dillonghurd.com/sitemap.xml")) {
  failures.push("robots.txt is missing the sitemap")
}

const jsonLdPattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
const homeLd = [...home.matchAll(jsonLdPattern)].map((match) => JSON.parse(match[1]))
const homeGraph = homeLd.flatMap((node) => node["@graph"] ?? [node])
const homeTypes = homeGraph.flatMap((node) => [].concat(node["@type"] ?? []))
for (const type of ["ProfessionalService", "Organization", "WebSite", "Person", "BreadcrumbList", "OfferCatalog", "Service"]) {
  if (!homeTypes.includes(type) && !JSON.stringify(homeGraph).includes(`"${type}"`)) {
    failures.push(`home JSON-LD is missing ${type}`)
  }
}
const homeJson = JSON.stringify(homeGraph)
if (!homeJson.includes("USDA")) failures.push("home JSON-LD is missing the USDA engagement")
for (const banned of ["streetAddress", "postalCode", "telephone", "email"]) {
  if (homeJson.includes(`"${banned}"`)) failures.push(`home JSON-LD includes ${banned}`)
}
if (/"price"\s*:/.test(homeJson)) failures.push("home JSON-LD includes a price")

const aboutJson = [...about.matchAll(jsonLdPattern)]
  .map((match) => match[1])
  .join("\n")
for (const url of [
  "https://www.linkedin.com/in/dillon-g-hurd",
  "https://scholar.google.com/citations?user=CdxiJikAAAAJ",
  "https://orcid.org/0000-0003-3648-3262",
  "https://github.com/dghurd",
]) {
  if (!aboutJson.includes(url)) failures.push(`about JSON-LD is missing ${url}`)
}
if (!aboutJson.includes("Dillon G. Hurd")) failures.push("about JSON-LD is missing the alternate name")
if (!aboutJson.includes("Iowa State University")) failures.push("about JSON-LD is missing Iowa State")
if (!aboutJson.includes("BreadcrumbList")) failures.push("about JSON-LD is missing a breadcrumb")

const analytics = /google-analytics|googletagmanager|cloudflareinsights|plausible|gtag\(/i
for (const rel of ["index.html", "about/index.html", "book/index.html"]) {
  if (analytics.test(fs.readFileSync(path.join(dist, rel), "utf8"))) {
    failures.push(`${rel} includes an analytics script`)
  }
}

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}

console.log("copy checks passed")
