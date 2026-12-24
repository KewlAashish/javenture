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
  },
  {
    id: "receipt",
    title: "A receipt that needs punctuation",
    description: 'A receipt must show Total followed by a semicolon on the same output line. Inside main you wrote System.out.println("Total;") with no punctuation after the closing parenthesis. Which edit makes it work?',
    hint: "Separate the characters you want the customer to see from the characters the compiler needs.",
    correctOptionId: "add",
    options: [
      { id: "move", text: "Move the semicolon from inside the quotes to after the closing parenthesis.", explanation: "The statement now compiles, but the text contains only Total. Keep the punctuation needed on the receipt inside the quotes." },
      { id: "newline", text: "Keep the text and insert a line break after the closing parenthesis.", explanation: "A new source line changes the layout. The compiler still expects a semicolon after the call." },
      { id: "add", text: "Keep the text and add another semicolon after the closing parenthesis.", explanation: 'System.out.println("Total;"); uses the first semicolon as printed text and the second to end the statement.' }
    ]
  },
  {
    id: "launch-name",
    title: "A report that compiles but never starts",
    description: "A Java 17 program has one class named Report in Report.java. Its only method is public static void report(String[] args). Compilation succeeds. Launching Report says the main method is missing. Which single change fixes the cause after recompiling?",
    hint: "The launcher has already found Report. What does it look for inside that class?",
    correctOptionId: "entry",
    options: [
      { id: "entry", text: "Rename the method from report to main.", explanation: "The class name selects Report. The launcher then needs the entry method named main with the required form." },
      { id: "class", text: "Rename the class and file to Main and Main.java.", explanation: "Even if you launch Main, the method is still called report. The class itself can keep its original name." },
      { id: "args", text: "Rename the collection of startup words from args to main.", explanation: "That changes a name inside the parentheses. Look immediately before the opening parenthesis for the method name." }
    ]
  }
]
