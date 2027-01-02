import { lazy } from "react"
import type { Chapter } from "../../../types/curriculum"

export const gettingStarted: Chapter = {
  id: "getting-started",

  title: "Getting Started",

  lessons: [
    {
      id: "what-is-programming",
      title: "What is programming?",
      available: true,
      Page: lazy(() => import("./what-is-programming/WhatIsProgramming"))
    },
    {
      id: "meet-java",
      title: "Meet Java",
      available: true,
      Page: lazy(() => import("./meet-java/MeetJava"))
    },
    {
      id: "first-java-program",
      title: "Your first Java program",
      available: true,
      Page: lazy(() => import("./first-java-program/FirstJavaProgram"))
    },
    {
      id: "java-execution",
      title: "How Java executes",
      available: true,
      Page: lazy(() => import("./java-execution/JavaExecution"))
    },
    {
      id: "jdk-jre-jvm",
      title: "JDK, JRE and JVM",
      available: true,
      Page: lazy(() => import("./jdk-jre-jvm/JavaEnvironment"))
    },
    {
      id: "program-structure",
      title: "Program structure",
      available: true,
      Page: lazy(() => import("./program-structure/ProgramStructure"))
    },
    {
      id: "printing-output",
      title: "Printing output",
      available: false
    },
    {
      id: "escape-sequences",
      title: "Escape sequences",
      available: false
    },
    {
      id: "comments",
      title: "Comments",
      available: false
    },
    {
      id: "errors",
      title: "Understanding errors",
      available: false
    },
    {
      id: "local-setup",
      title: "Setting up Java",
      available: false
    },
    {
      id: "boarding-pass",
      title: "The broken boarding pass",
      available: false
    }
  ]
}
