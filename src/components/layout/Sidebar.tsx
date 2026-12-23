import { modules, pathFor, twoDigits } from "../../modules"
import type { ActivePage } from "../../modules"
import "./Sidebar.css"

interface SidebarProps {
  active: ActivePage
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ active, isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
    >
      <div className="sidebar-brand">
        <svg
          width="38"
          height="34"
          viewBox="0 0 40 34"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 30L16 5L29 30H2ZM19 11L25 2L38 30H28M10 18L16 15L22 19"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>

        <span>Javenture</span>
      </div>


      <nav aria-label="Course curriculum">
        {modules.map((module, m) => {
          const label = (
            <>
              <span className="sidebar-module-number">Module {twoDigits(m + 1)}</span>
              <span className="module-title">{module.title}</span>
            </>
          )
          const available = module.chapters.some(c => c.lessons.some(l => l.available))
          if (!available) return (
            <button disabled className="module-heading" key={module.id}>
              {label}<small>Coming soon</small>
            </button>
          )
          return (
            <details key={module.id} open={module.id === active.module.id}>
              <summary className="module-heading">{label}</summary>
              {module.chapters.map((chapter, c) => {
                const heading = (
                  <>
                    <span className="chapter-number">{twoDigits(c + 1)}</span>
                    {chapter.title}
                  </>
                )
                if (!chapter.lessons.some(l => l.available)) return (
                  <button className="chapter-button" disabled key={chapter.id}>
                    {heading}
                  </button>
                )
                return (
                  <details className="sidebar-chapter" key={chapter.id}
                    open={module === active.module && chapter === active.chapter}>
                    <summary className="chapter-button">{heading}</summary>
                    <div className="sidebar-lessons">
                      {chapter.lessons.map(lesson => {
                        if (!lesson.available) return (
                          <button className="lesson-link" disabled key={lesson.id}>
                            {lesson.title}
                          </button>
                        )
                        const path = pathFor(module.id, chapter.id, lesson.id)
                        const current = active.path === path
                        return (
                          <a key={lesson.id} href={path}
                            className={current ? "lesson-link lesson-active" : "lesson-link"}
                            aria-current={current ? "page" : undefined}
                            onClick={() => {
                              onClose()
                              if (current) window.scrollTo(0, 0)
                            }}>
                            {lesson.title}
                          </a>
                        )
                      })}
                    </div>
                  </details>
                )
              })}
            </details>
          )
        })}
      </nav>
      <div className="sidebar-footer">
        Java field guide · Vol. 01
      </div>
    </aside>
  )
}

export default Sidebar