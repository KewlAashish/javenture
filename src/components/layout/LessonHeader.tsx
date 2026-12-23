import MountainLandscape from "../visualizations/MountainLandscape"

import "./LessonHeader.css"

interface LessonHeaderProps {
  chapterNumber: string
  chapterTitle: string
  title: string
  introduction: string
  description: string
  duration: number
}

function LessonHeader({
  chapterNumber,
  chapterTitle,
  title,
  introduction,
  description,
  duration
}: LessonHeaderProps) {
  return (
    <header className="lesson-header">
      <MountainLandscape />

      <div className="lesson-header-content">
        <div className="lesson-header-meta">
          Chapter {chapterNumber}

          <span>/</span>

          {chapterTitle}
        </div>

        <h1>{title}</h1>

        <p>
          <strong>{introduction}</strong>{" "}
          {description}
        </p>

        <div className="lesson-duration">
          {duration} min lesson
        </div>
      </div>
    </header>
  )
}

export default LessonHeader