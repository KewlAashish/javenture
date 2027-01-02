import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [
  {
    id: "repeat",
    title: "Two sounds, one button",
    description: "main calls ring(), prints Pause, then calls ring() again. The method ring prints Ding once. A method named buzz is declared above main but nobody calls it. Which lines appear in order?",
    hint: "After the first ring finishes, which instruction in main is next?",
    correctOptionId: "twice",
    options: [
      { id: "once", text: "Ding, Pause", explanation: "A declaration can run through many calls. Trace the second ring after Pause." },
      { id: "twice", text: "Ding, Pause, Ding", explanation: "Both calls enter ring. Each finishes and returns to main. There is no call to buzz." },
      { id: "group", text: "Ding, Ding, Pause", explanation: "The calls are separated by a print in main. Each call happens at its own position." }
    ]
  },
  {
    id: "case",
    title: "A change of style",
    description: "A working program calls showTime(). A teammate renames only the declaration to ShowTime and keeps the call unchanged. What happens when you rebuild?",
    hint: "Compare the names letter by letter. Which name does the call request?",
    correctOptionId: "missing",
    options: [
      { id: "style", text: "The compiler rejects every method starting with a capital letter.", explanation: "A capital letter is allowed. The usual lowercase start is a convention." },
      { id: "same", text: "The program works because both spellings mean the same thing.", explanation: "Java treats those spellings as different names. The original call cannot find its helper." },
      { id: "missing", text: "Compilation fails because the old name no longer exists.", explanation: "The call still asks for showTime. Make the two names match to repair it." }
    ]
  }
]
