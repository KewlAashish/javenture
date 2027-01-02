import { print } from "./scoreboard.ts"

export const edits = [
  ["Original", "Launch succeeds. The message appears once."],
  ["Rename the class", "Compilation fails. With javac, public class Welcome belongs in Welcome.java. Our file is still Main.java."],
  ["Rename class and file", "Both names match. Launch Welcome and the same message appears."],
  ["Rename main to start", "Compilation succeeds. The Java 17 launcher looks for main. It cannot start this class through start."],
  ["Remove static", "Compilation succeeds. This main needs an object to call it on. The Java 17 launcher expects a static entry point."],
  ["Remove semicolon", "Compilation fails at the print statement. A line break cannot finish this statement."],
  ["Remove indentation", "The braces still group the code. The same message appears."],
  ["Change the message", "Only the printed words change. The program starts in the same place."]
]

export function experiment(i: number) {
  const name = i === 1 || i === 2 ? "Welcome" : "Main"
  const file = i === 2 ? "Welcome.java" : "Main.java"
  const message = i === 7 ? "See you soon!" : "Hello, World!"
  const statement = print(message)
  const code = [
    "public class " + name + " {",
    "    public " + (i === 4 ? "" : "static ") + "void " + (i === 3 ? "start" : "main") + "(String[] args) {",
    "        " + (i === 5 ? statement.slice(0, -1) : statement),
    "    }", "}"
  ].map(row => i === 6 ? row.trim() : row).join("\n")
  const result = i === 1 || i === 5 ? "Compile fails" : i === 3 || i === 4 ? "Launch fails" : "Prints a message"
  return { file, name, message, code, result }
}
