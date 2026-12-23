import type { ComponentType } from "react"

export interface LessonProps {
  chapterNumber: string
  chapterTitle: string
  title: string
}

export type Lesson = {
  id: string
  title: string
} & (
  | { available: false }
  | { available: true; Page: ComponentType<LessonProps> }
)

export interface Chapter {
  id: string
  title: string
  lessons: Lesson[]
}

export interface Module {
  id: string
  title: string
  chapters: Chapter[]
}

export interface QuestionOption {
  id: string
  text: string
  explanation: string
}

export interface Question {
  id: string
  title: string
  description: string
  options: QuestionOption[]
  correctOptionId: string
  hint: string
}