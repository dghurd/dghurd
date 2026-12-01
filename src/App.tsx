import { Route, Routes } from "react-router-dom"
import { Layout } from "@/components/layout/Layout"
import { About } from "@/pages/About"
import { Book } from "@/pages/Book"
import { Home } from "@/pages/Home"
import { NotFound } from "@/pages/NotFound"
import { Privacy } from "@/pages/Privacy"
import { Terms } from "@/pages/Terms"
import { Thanks } from "@/pages/Thanks"

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="book" element={<Book />} />
        <Route path="thanks" element={<Thanks />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
