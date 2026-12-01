export const SITE = "https://dillonghurd.com"

export type PageMeta = {
  title: string
  description: string
  path: string
  robots?: string
  keywords?: string
  ogType?: "website" | "profile"
  jsonLd?: unknown
}

export const metaSink: { current: PageMeta | null } = { current: null }

export function canonicalUrl(path: string) {
  if (path === "/") return `${SITE}/`
  return `${SITE}${path}`
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
}

export function renderHeadTags(meta: PageMeta) {
  const url = canonicalUrl(meta.path)
  const robots = meta.robots ?? "index, follow"
  const ogType = meta.ogType ?? "website"
  const image = `${SITE}/og.png`
  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<meta name="author" content="Dillon Hurd" />`,
    `<meta name="theme-color" content="#0B2545" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="Hurd &amp; Co." />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Hurd &amp; Co." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="Hurd &amp; Co." />`,
    `<link rel="describedby" href="${SITE}/llms.txt" />`,
  ]
  if (meta.keywords) {
    tags.push(`<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`)
  }
  if (ogType === "profile") {
    tags.push(`<meta property="profile:first_name" content="Dillon" />`)
    tags.push(`<meta property="profile:last_name" content="Hurd" />`)
  }
  if (meta.jsonLd) {
    const json = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags
    .map((tag) => tag.replace(/<(title|meta|link|script)\b/, "<$1 data-managed=\"\""))
    .join("\n    ")
}

export function applyMeta(meta: PageMeta) {
  document.title = meta.title
  document.head.querySelectorAll("[data-managed]").forEach((node) => node.remove())
  const html = renderHeadTags(meta)
  const template = document.createElement("template")
  template.innerHTML = html
  document.head.append(...template.content.childNodes)
}
