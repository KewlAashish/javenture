import { javaFoundations } from "./java-foundations"
import { objectOrientedJava } from "./object-oriented-java"

export const modules = [javaFoundations, objectOrientedJava]

export const twoDigits = (number: number) => String(number).padStart(2, "0")

export const pathFor = (moduleId: string, chapterId: string, lessonId: string) =>
  "#/" + [moduleId, chapterId, lessonId].join("/")

export const pages = modules.flatMap(module =>
  module.chapters.flatMap((chapter, chapterIndex) =>
    chapter.lessons.flatMap((lesson, lessonIndex) => {
      if (!lesson.available) return []
      return [{
        module, chapter, lesson,
        chapterNumber: twoDigits(chapterIndex + 1),
        lessonNumber: twoDigits(lessonIndex + 1),
        path: pathFor(module.id, chapter.id, lesson.id)
      }]
    })
  )
)

export type ActivePage = typeof pages[number]
