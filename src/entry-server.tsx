import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router"
import { App } from "@/App"
import { metaSink, renderHeadTags } from "@/lib/meta"

export function render(url: string) {
  metaSink.current = null
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
  const meta = metaSink.current
  if (!meta) throw new Error(`No page meta for ${url}`)
  return { html, head: renderHeadTags(meta) }
}
