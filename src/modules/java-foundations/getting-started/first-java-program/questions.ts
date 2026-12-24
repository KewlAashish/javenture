import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [
  {
    id: "late-line",
    title: "A missing departure",
    description: 'A working Main.java prints "Arrivals" inside main. You add System.out.println("Departures"); between the brace that closes main and the brace that closes the class. What happens when you compile and run this new version?',
    hint: "Which pair of braces surrounds the new instruction?",
    correctOptionId: "compile",
    options: [
      { id: "skip", text: "Only Arrivals appears.", explanation: "A misplaced statement breaks compilation. Java cannot simply skip that line and run the rest of this version." },
      { id: "compile", text: "Compilation fails before either line appears.", explanation: "The new statement sits directly in the class. Move it above the closing brace of main so both lines can run." },
      { id: "both", text: "Arrivals appears, then Departures.", explanation: "Being in the same file is insufficient. Check where main ends before tracing the two lines." }
    ]
  },
  {
    id: "notice",
    title: "Read a notice with the spacing removed",
    description: 'Inside main, two statements share a line. System.out.println("B"); System.out.println("12"); What appears on the console?',
    hint: "Count the calls to println. What does each one do after displaying its text?",
    correctOptionId: "two",
    options: [
      { id: "one", text: "B12 on one line", explanation: "The source fits on one line, but the first println ends its output line after B." },
      { id: "two", text: "B on one line and 12 on the next", explanation: "The statements run left to right. Each println finishes its own line, regardless of the layout of the source." },
      { id: "error", text: "Compilation fails", explanation: "Each statement has its own semicolon. Java allows both statements on one source line." }
    ]
  },
  {
    id: "repair",
    title: "Fix the parcel label",
    description: "Three println statements inside main print Mumbai, India and Aashish in that order. The label needs Aashish first, then Mumbai, then India. Which single edit works?",
    hint: "Keep the city before the country. Which instruction needs to run first?",
    correctOptionId: "move",
    options: [
      { id: "swap", text: "Swap the first and last statements.", explanation: "That gives Aashish, India, Mumbai. Trace the middle line too." },
      { id: "indent", text: "Remove the indentation from the last statement.", explanation: "Spaces at the start of a statement help people read it. Its position in the sequence stays the same." },
      { id: "move", text: "Move the last statement just above the first inside main.", explanation: "Aashish now prints first. Moving a single statement preserves the order of Mumbai and India." }
    ]
  }
]
