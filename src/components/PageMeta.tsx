import { useEffect } from "react"
import { applyMeta, metaSink, type PageMeta as PageMetaData } from "@/lib/meta"

export function PageMeta(props: PageMetaData) {
  if (typeof window === "undefined") {
    metaSink.current = props
  }

  useEffect(() => {
    applyMeta(props)
  }, [props.title, props.description, props.path, props.robots, props.ogType, props.keywords, props])

  return null
}
