import { useState } from "react"

import { javaFoundations } from "../../content/curriculum"

import "./Sidebar.css"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [expandedChapters, setExpandedChapters] =
    useState<string[]>(["getting-started"])

  function toggleChapter(chapterId: string) {
    setExpandedChapters((previous) => {
      if (previous.includes(chapterId)) {
        return previous.filter((id) => id !== chapterId)
      }

      return [...previous, chapterId]
    })
  }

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

      <div className="sidebar-module">
        <span className="sidebar-module-number">
          Module 01
        </span>

        <h2>{javaFoundations.title}</h2>
      </div>

      <nav aria-label="Course curriculum">
        {javaFoundations.chapters.map((chapter, index) => {
          const isExpanded =
            expandedChapters.includes(chapter.id)

          const hasLessons = chapter.lessons.length > 0

          return (
            <div
              className="sidebar-chapter"
              key={chapter.id}
            >
              <button
                className="chapter-button"
                onClick={() => toggleChapter(chapter.id)}
                aria-expanded={isExpanded}
                disabled={!hasLessons}
              >
                <span className="chapter-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{chapter.title}</span>

                <span className="chapter-toggle">
                  {hasLessons
                    ? isExpanded
                      ? "−"
                      : "+"
                    : ""}
                </span>
              </button>

              {isExpanded && (
                <div className="sidebar-lessons">
                  {chapter.lessons.map((lesson) => {
                    const isCurrent =
                      lesson.id === "what-is-programming"

                    return (
                      <button
                        key={lesson.id}
                        className={`lesson-link ${
                          isCurrent ? "lesson-active" : ""
                        }`}
                        disabled={!lesson.available}
                        aria-current={
                          isCurrent ? "page" : undefined
                        }
                        onClick={() => {
                          window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                          })

                          onClose()
                        }}
                      >
                        {lesson.title}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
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