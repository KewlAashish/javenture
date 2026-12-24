import { Suspense, useEffect, useState } from "react"

import Sidebar from "./components/layout/Sidebar"

import { pages } from "./modules"

import "./App.css"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    function navigate() {
      setHash(window.location.hash)
      setSidebarOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", navigate)
    return () => window.removeEventListener("hashchange", navigate)
  }, [])

  const active = hash ? pages.find(page => page.path === hash) : pages[0]
  useEffect(() => {
    document.title = (active?.lesson.title ?? "Lesson unavailable") + " | Javenture"
  }, [active])

  if (!active) return <p>Lesson unavailable. <a href="./">Open the course</a></p>
  const Page = active.lesson.Page

  return (
    <div className="app-layout">
      <Sidebar
        active={active}
        key={active.path}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-content">
        <div className="top-navigation">
          <button
            className="mobile-navigation-button"
            onClick={() => setSidebarOpen(true)}
            aria-expanded={sidebarOpen}
          >
            ☰ Lessons
          </button>

          <div className="breadcrumbs">
            <span>{active.module.title}</span>

            <span className="breadcrumb-separator">
              /
            </span>

            <span>{active.chapter.title}</span>
          </div>

          <div className="lesson-number">
            Lesson {active.lessonNumber}
          </div>
        </div>

        <Suspense fallback={<p role="status">Loading lesson…</p>}>
          <Page
            key={active.path}
            title={active.lesson.title}
            chapterTitle={active.chapter.title}
            chapterNumber={active.chapterNumber}
          />
        </Suspense>
      </main>
    </div>
  )
}

export default App